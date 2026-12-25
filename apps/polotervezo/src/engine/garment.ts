/**
 * Clothes cut to measurements. A garment is the part of the body's own surface that it covers, pushed out
 * to the garment's girth at every height: where the body is wider than the cloth the cloth lies on the skin
 * (and is flagged as tight), where it is narrower the cloth stands off and hangs in folds. Hems, sleeve ends
 * and necklines are cut in the shader from rest-pose coordinates, so any length works without new geometry.
 */
import { clamp, cross, dot, hull, len, lerp, norm, perimeter, RING_N, ringOf, ringR, slice, sliceY, smooth, sub, type Ring, type V3 } from './geom';
import type { Human, Measures } from './human';
import { normals, type PoseInfo } from './pose';
import type { PantsSpec, TopSpec } from './sizes';

const STEP = 0.015;
const LEG_STEP = 0.02;
const ARM_STEP = 0.015;
const TAU = Math.PI * 2;
export const SKIRT_ROWS = 40;
/** rows of the tube that carries each trouser leg from the ankle down to its hem */
export const CUFF_ROWS = 8;
/** half width and height of the hood where it lies on the back, m */
export const HOOD_W = 0.15;
export const HOOD_H = 0.25;

/** 0 fine … 3 does not fit */
export type Severity = 0 | 1 | 2 | 3;
export type FitTone = 'small' | 'tight' | 'good' | 'loose' | 'big' | 'short' | 'long';
export interface FitItem {
  zone: string;
  tone: FitTone;
  sev: Severity;
  /** garment and body measurement, cm (lengths: where the edge falls and where it should) */
  garment: number;
  body: number;
  /** garment minus body, cm */
  ease: number;
  /** message key and number for the note under the row */
  note?: string;
  n?: number;
}
export interface FitReport {
  top: FitItem[];
  pants: FitItem[];
  topTone: FitTone;
  pantsTone: FitTone;
  topSev: Severity;
  pantsSev: Severity;
}

/** What the materials need to cut and decorate the garments (metres, rest pose). */
export interface Cuts {
  hemF: number;
  hemB: number;
  /** the main top mesh stops here; the skirt tube takes over below */
  split: number;
  zc: number;
  sleeveEnd: number;
  neckHW: number;
  neckY: number;
  neckZ: number;
  neckDropF: number;
  neckDropB: number;
  waistF: number;
  waistB: number;
  legHem: number;
  crotchY: number;
  armpitY: number;
  chestY: number;
  /** print anchors: collar front, nape */
  collarY: number;
  /** width of the collar rib */
  rib: number;
  /** pocket and stripe anchors */
  waistY: number;
  wristS: number;
}

/** The clothes as they are cut for one pose, kept so the cloth can glide to the next pose. */
export interface Cloth {
  top: Float32Array;
  pants: Float32Array;
  skirt: Float32Array;
  cuff: Float32Array;
  skirtOn: boolean;
  cuffOn: boolean;
  cuts: Cuts;
}

interface Level {
  ring: Ring;
}
/**
 * Horizontal slices at lo, lo + step, … up to hi, in one pass over the edges: each edge drops its crossing
 * point into the levels it spans. Returns [height, flat (x, z) points] per level.
 */
function slices(P: Float32Array, edges: Uint32Array, lo: number, hi: number, step: number, bins: number[][]): [number, number[]][] {
  const count = Math.floor((hi - lo) / step + 1e-9) + 1;
  while (bins.length < count) bins.push([]);
  for (let k = 0; k < count; k++) bins[k].length = 0;
  for (let e = 0; e < edges.length; e += 2) {
    const a = edges[e] * 3;
    const b = edges[e + 1] * 3;
    const ya = P[a + 1];
    const yb = P[b + 1];
    const y0 = ya < yb ? ya : yb;
    const y1 = ya < yb ? yb : ya;
    let k = Math.ceil((y0 - lo) / step);
    if (k < 0) k = 0;
    for (; k < count; k++) {
      const y = lo + k * step;
      if (y >= y1) break;
      if (y <= y0) continue;
      const t = (y - ya) / (yb - ya);
      bins[k].push(P[a] + (P[b] - P[a]) * t, P[a + 2] + (P[b + 2] - P[a + 2]) * t);
    }
  }
  const out: [number, number[]][] = [];
  for (let k = 0; k < count; k++) out.push([lo + k * step, bins[k]]);
  return out;
}
interface Adjacency {
  start: Uint32Array;
  list: Uint32Array;
}
function adjacency(count: number, tris: Uint32Array): Adjacency {
  const sets: Set<number>[] = Array.from({ length: count }, () => new Set<number>());
  for (let i = 0; i < tris.length; i += 3) {
    const a = tris[i];
    const b = tris[i + 1];
    const c = tris[i + 2];
    sets[a].add(b).add(c);
    sets[b].add(a).add(c);
    sets[c].add(a).add(b);
  }
  const start = new Uint32Array(count + 1);
  for (let i = 0; i < count; i++) start[i + 1] = start[i] + sets[i].size;
  const list = new Uint32Array(start[count]);
  for (let i = 0; i < count; i++) {
    let k = start[i];
    for (const j of sets[i]) list[k++] = j;
  }
  return { start, list };
}

export class Outfit {
  topVerts: Uint32Array;
  topTris: Uint32Array;
  topRest: Float32Array;
  topNz: Float32Array;
  topArm: Float32Array;
  topEase: Float32Array;
  private topFold: Float32Array;
  private topDeep: Float32Array;
  pantsVerts: Uint32Array;
  pantsTris: Uint32Array;
  pantsRest: Float32Array;
  pantsEase: Float32Array;
  /** the part of a long top that hangs below the crotch: a plain tube */
  skirtRest: Float32Array;
  skirtTris: Uint32Array;
  skirtEase: Float32Array;
  /** the body vertex each skirt vertex moves with */
  skirtFollow: Uint32Array;
  /** false when the top ends above the crotch and the tube is not needed */
  skirtOn = false;
  /** the trouser legs below the ankle: two plain tubes down to the hem */
  cuffRest: Float32Array;
  cuffTris: Uint32Array;
  cuffEase: Float32Array;
  cuffFollow: Uint32Array;
  cuffOn = false;
  /** the height where the leg's own surface ends and the tube takes over */
  cuffY = 0.1;
  /** body vertex → its trouser vertex, or -1 */
  private pantsAt: Int32Array;
  private pantsReach = new Float32Array(0);
  private chestTip = -1;
  cuts!: Cuts;
  fit!: FitReport;

  private yLo = 0;
  private torso: Level[] = [];
  private legLo = 0;
  private leg: Ring[] = [];
  private armLo = -0.045;
  private armPer: number[] = [];
  /** half the width of the neck where a collar sits, metres */
  neckHalf = 0.06;
  /** per body vertex: distance along the arm from the shoulder point (metres), and how much of it is arm */
  armS: Float32Array;
  private buf: number[] = [];
  private bins: number[][] = [];
  private nrm: Float32Array;
  /** outward normals of the body at rest */
  private bodyN3: Float32Array;
  private topAdj: Adjacency;
  private pantsAdj: Adjacency;
  /** radius of the top around the torso at a height and angle (set by build) */
  topRadius: (y: number, th: number) => [number, number, number] = () => [0, 0, 0];

  private h: Human;

  constructor(h: Human) {
    this.h = h;
    const n = h.bodyN;
    const base = h.base;
    const { reg } = h;
    let crotch = Infinity;
    let armpit = 0;
    for (let v = 0; v < n; v++) {
      if (Math.abs(base[v * 3]) < 1e-3) crotch = Math.min(crotch, base[v * 3 + 1]);
      if (reg.armL[v] > 0.35 && reg.armL[v] < 0.65) armpit = armpit ? Math.min(armpit, base[v * 3 + 1]) : base[v * 3 + 1];
    }
    const pick = (keep: (v: number) => boolean): [Uint32Array, Uint32Array] => {
      const map = new Int32Array(n).fill(-1);
      const verts: number[] = [];
      for (let v = 0; v < n; v++)
        if (keep(v)) {
          map[v] = verts.length;
          verts.push(v);
        }
      const tris: number[] = [];
      const t = h.btris;
      for (let i = 0; i < t.length; i += 3) {
        const a = map[t[i]];
        const b = map[t[i + 1]];
        const c = map[t[i + 2]];
        if (a >= 0 && b >= 0 && c >= 0) tris.push(a, b, c);
      }
      return [new Uint32Array(verts), new Uint32Array(tris)];
    };
    // sleeves may reach over the back of the hand, so the top's surface runs as far as the knuckles
    [this.topVerts, this.topTris] = pick((v) => reg.head[v] < 0.5 && reg.finger[v] < 0.25 && reg.foot[v] < 0.01 && base[v * 3 + 1] > crotch - 0.15);
    [this.pantsVerts, this.pantsTris] = pick((v) => reg.armL[v] + reg.armR[v] < 0.5 && reg.head[v] < 0.01 && reg.foot[v] < 0.5 && base[v * 3 + 1] < crotch + 0.8 * (armpit - crotch));
    this.topRest = new Float32Array(this.topVerts.length * 3);
    this.topNz = new Float32Array(this.topVerts.length);
    this.topArm = new Float32Array(this.topVerts.length * 2);
    this.topEase = new Float32Array(this.topVerts.length);
    this.topFold = new Float32Array(this.topVerts.length);
    this.topDeep = new Float32Array(this.topVerts.length);
    this.pantsRest = new Float32Array(this.pantsVerts.length * 3);
    this.pantsEase = new Float32Array(this.pantsVerts.length);
    this.nrm = new Float32Array(Math.max(this.topVerts.length, this.pantsVerts.length) * 3);
    this.skirtRest = new Float32Array((SKIRT_ROWS + 1) * RING_N * 3);
    this.skirtEase = new Float32Array((SKIRT_ROWS + 1) * RING_N);
    const st: number[] = [];
    for (let r = 0; r < SKIRT_ROWS; r++)
      for (let a = 0; a < RING_N; a++) {
        const p = r * RING_N + a;
        const q = r * RING_N + ((a + 1) % RING_N);
        st.push(p, q, p + RING_N, q, q + RING_N, p + RING_N);
      }
    this.skirtTris = new Uint32Array(st);
    this.armS = new Float32Array(n);
    this.bodyN3 = new Float32Array(n * 3);
    this.topAdj = adjacency(this.topVerts.length, this.topTris);
    this.pantsAdj = adjacency(this.pantsVerts.length, this.pantsTris);

    // the tip of the chest is where the mesh is finest: found once, the same vertex on every body
    {
      let best = Infinity;
      for (let i = 0; i < this.topVerts.length; i++) {
        const v = this.topVerts[i];
        const x = base[v * 3];
        const y = base[v * 3 + 1];
        if (x < 0.3 || base[v * 3 + 2] < 0.4 || y > armpit + 0.3 || y < armpit - 1.6 || reg.armL[v] > 0.02) continue;
        const a = this.topAdj.start[i];
        const b = this.topAdj.start[i + 1];
        if (b - a < 5) continue;
        let sum = 0;
        for (let q = a; q < b; q++) {
          const w = this.topVerts[this.topAdj.list[q]];
          sum += Math.hypot(base[w * 3] - x, base[w * 3 + 1] - y, base[w * 3 + 2] - base[v * 3 + 2]);
        }
        if (sum / (b - a) < best) {
          best = sum / (b - a);
          this.chestTip = v;
        }
      }
    }
    this.skirtFollow = new Uint32Array((SKIRT_ROWS + 1) * RING_N);
    this.pantsAt = new Int32Array(n).fill(-1);
    for (let i = 0; i < this.pantsVerts.length; i++) this.pantsAt[this.pantsVerts[i]] = i;
    const cn = 2 * (CUFF_ROWS + 1) * RING_N;
    this.cuffRest = new Float32Array(cn * 3);
    this.cuffEase = new Float32Array(cn);
    this.cuffFollow = new Uint32Array(cn);
    const ct: number[] = [];
    for (let side = 0; side < 2; side++)
      for (let r = 0; r < CUFF_ROWS; r++)
        for (let a = 0; a < RING_N; a++) {
          const o = side * (CUFF_ROWS + 1) * RING_N;
          const p = o + r * RING_N + a;
          const q = o + r * RING_N + ((a + 1) % RING_N);
          // the right leg is a mirror image, so its triangles wind the other way
          if (side === 0) ct.push(p, q, p + RING_N, q, q + RING_N, p + RING_N);
          else ct.push(p, p + RING_N, q, q, p + RING_N, q + RING_N);
        }
    this.cuffTris = new Uint32Array(ct);
  }

  /** Slices the body into rings. Call after the body changed shape. */
  measureBody() {
    const h = this.h;
    const L = h.lm;
    const P = h.P;
    normals(P, h.btris, this.bodyN3);
    this.yLo = Math.max(0.04, L.crotchY - 0.66);
    const top = L.shL[1] + 0.06;
    this.torso = [];
    let last: Ring | null = null;
    const rows: (Ring | null)[] = [];
    for (const [y, pts] of slices(P, h.edges.torso, this.yLo, top, STEP, this.bins)) rows.push(pts.length >= 6 ? ringOf(hull(pts, pts.length >> 1), y) : null);
    for (let i = rows.length - 1; i >= 0; i--) if (rows[i]) last = rows[i];
    for (const r of rows) {
      if (r) last = r;
      this.torso.push({ ring: last! });
    }
    this.legLo = 0.03;
    this.leg = [];
    let lastLeg: Ring | null = null;
    const legRows: (Ring | null)[] = [];
    for (const [y, pts] of slices(P, h.edges.legL, this.legLo, L.crotchY + 0.12, LEG_STEP, this.bins)) legRows.push(pts.length >= 6 ? ringOf(hull(pts, pts.length >> 1), y) : null);
    for (let i = legRows.length - 1; i >= 0; i--) if (legRows[i]) lastLeg = legRows[i];
    for (const r of legRows) {
      if (r) lastLeg = r;
      this.leg.push(lastLeg!);
    }
    {
      const n = sliceY(P, h.edges.all, L.neckY, this.buf);
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = 0; i < n; i++) {
        lo = Math.min(lo, this.buf[i * 2]);
        hi = Math.max(hi, this.buf[i * 2]);
      }
      if (n) this.neckHalf = (hi - lo) / 2;
    }
    this.armPer = [];
    const A = this.armFrame();
    for (let s = this.armLo; s <= L.wristS + 0.09; s += ARM_STEP) {
      const [o, axis] = A.at(s);
      const u = norm(cross(axis, [0, 0, 1]));
      const v = cross(axis, u);
      const n = slice(P, h.edges.armL, o, axis, u, v, this.buf);
      this.armPer.push(n >= 3 ? perimeter(hull(this.buf, n)) : 0);
    }
    for (let i = 1; i < this.armPer.length; i++) if (!this.armPer[i]) this.armPer[i] = this.armPer[i - 1];
    for (let i = this.armPer.length - 2; i >= 0; i--) if (!this.armPer[i]) this.armPer[i] = this.armPer[i + 1];
    // the leg's surface is the trousers' down to where the foot begins
    let footTop = 0;
    for (let v = 0; v < h.bodyN; v++) if (h.reg.legL[v] > 0.5 && h.reg.foot[v] >= 0.5 && P[v * 3 + 1] > footTop) footTop = P[v * 3 + 1];
    this.cuffY = footTop + 0.02;
    for (let v = 0; v < h.bodyN; v++) {
      const mp: V3 = [Math.abs(P[v * 3]), P[v * 3 + 1], P[v * 3 + 2]];
      const t1 = dot(sub(mp, L.shoulderJ), A.up);
      const t2 = dot(sub(mp, L.elbow), A.fore);
      this.armS[v] = Math.min(t1, A.upLen) + Math.max(0, t2) - A.s0;
    }
  }

  /**
   * Cloth does not follow every dip of the body: it spans them. A few rounds of lifting each vertex
   * towards the average of its neighbours, along the direction it was offset in.
   */
  private relax(pos: Float32Array, verts: Uint32Array, adj: Adjacency, rounds: number, free?: Float32Array) {
    const P = this.h.P;
    const tmp = this.nrm;
    const n = verts.length;
    if (this.dir.length < n * 3) this.dir = new Float32Array(n * 3);
    const dir = this.dir;
    // the way out of the body at each vertex: the direction the cloth was first offset in
    for (let i = 0; i < n; i++) {
      const v = verts[i] * 3;
      const k = i * 3;
      const arm = free ? free[i * 2 + 1] > 0.5 : false;
      let dx = pos[k] - P[v];
      let dy = arm ? pos[k + 1] - P[v + 1] : 0;
      let dz = pos[k + 2] - P[v + 2];
      let l = Math.hypot(dx, dy, dz);
      if (l < 1e-5) {
        dx = this.bodyN3[v];
        dy = arm ? this.bodyN3[v + 1] : 0;
        dz = this.bodyN3[v + 2];
        l = Math.hypot(dx, dy, dz) || 1;
      }
      dir[k] = dx / l;
      dir[k + 1] = dy / l;
      dir[k + 2] = dz / l;
    }
    for (let r = 0; r < rounds; r++) {
      for (let i = 0; i < n; i++) {
        const a = adj.start[i];
        const b = adj.start[i + 1];
        const k = i * 3;
        if (b - a < 3) {
          tmp[k] = pos[k];
          tmp[k + 1] = pos[k + 1];
          tmp[k + 2] = pos[k + 2];
          continue;
        }
        let x = 0;
        let y = 0;
        let z = 0;
        for (let q = a; q < b; q++) {
          const j = adj.list[q] * 3;
          x += pos[j];
          y += pos[j + 1];
          z += pos[j + 2];
        }
        const c = b - a;
        tmp[k] = pos[k] * 0.3 + (x / c) * 0.7;
        tmp[k + 1] = pos[k + 1] * 0.3 + (y / c) * 0.7;
        tmp[k + 2] = pos[k + 2] * 0.3 + (z / c) * 0.7;
      }
      // a vertex only ever moves outwards, towards the plane its neighbours span: dips fill in,
      // nothing sinks towards the skin, and bumps become gentle tents
      for (let i = 0; i < n; i++) {
        const k = i * 3;
        const d = (tmp[k] - pos[k]) * dir[k] + (tmp[k + 1] - pos[k + 1]) * dir[k + 1] + (tmp[k + 2] - pos[k + 2]) * dir[k + 2];
        if (d > 0) {
          pos[k] += dir[k] * d;
          pos[k + 1] += dir[k + 1] * d;
          pos[k + 2] += dir[k + 2] * d;
        }
      }
    }
  }
  private dir = new Float32Array(0);

  /** the left arm as a bent axis; s runs from the shoulder point down to the wrist */
  private armFrame() {
    const L = this.h.lm;
    const up = norm(sub(L.elbow, L.shoulderJ));
    const fore = norm(sub(L.wristJ, L.elbow));
    const upLen = len(sub(L.elbow, L.shoulderJ));
    const s0 = dot(sub(L.shL, L.shoulderJ), up);
    const down: V3 = [0, -1, 0];
    const perp = (axis: V3): V3 => {
      const k = dot(down, axis);
      return norm([down[0] - axis[0] * k, down[1] - axis[1] * k, down[2] - axis[2] * k]);
    };
    const gUp = perp(up);
    const gFore = perp(fore);
    return {
      up,
      fore,
      upLen,
      s0,
      gUp,
      gFore,
      at: (s: number): [V3, V3] => {
        const t = s + s0;
        if (t <= upLen) return [[L.shoulderJ[0] + up[0] * t, L.shoulderJ[1] + up[1] * t, L.shoulderJ[2] + up[2] * t], up];
        const f = t - upLen;
        return [[L.elbow[0] + fore[0] * f, L.elbow[1] + fore[1] * f, L.elbow[2] + fore[2] * f], fore];
      },
    };
  }

  private level(y: number): [Ring, Ring, number, number] {
    const f = clamp((y - this.yLo) / STEP, 0, this.torso.length - 1.001);
    const k = Math.floor(f);
    return [this.torso[k].ring, this.torso[k + 1].ring, f - k, k];
  }
  /** tape around the torso at height y, metres (from the rings) */
  per(y: number) {
    const [a, b, t] = this.level(y);
    return lerp(a.per, b.per, t);
  }
  private legRing(y: number): [Ring, Ring, number] {
    const f = clamp((y - this.legLo) / LEG_STEP, 0, this.leg.length - 1.001);
    const k = Math.floor(f);
    return [this.leg[k], this.leg[k + 1], f - k];
  }
  legPer(y: number) {
    const [a, b, t] = this.legRing(y);
    return lerp(a.per, b.per, t);
  }
  armGirth(s: number) {
    const f = clamp((s - this.armLo) / ARM_STEP, 0, this.armPer.length - 1.001);
    const k = Math.floor(f);
    return lerp(this.armPer[k], this.armPer[k + 1], f - k);
  }
  /** Cuts both garments for the body and pose, and judges the fit. */
  build(top: TopSpec, pants: PantsSpec, pose: PoseInfo): FitReport {
    const h = this.h;
    const L = h.lm;
    const P = h.P;
    const m = h.m;
    const cm = 0.01;

    /* ------------------------------------------------ trousers */
    const shorts = pants.cut === 'shorts';
    const waistG = pants.waist * cm;
    const hipG = pants.hip * cm;
    let wbY = L.crotchY + pants.rise * cm * 0.92;
    // a waistband wider than the body there slides down to where the body fills it
    let slide = 0;
    while (slide < 0.07 && wbY - slide > L.hipY + 0.02 && this.per(wbY - slide) < waistG - 0.035) slide += 0.005;
    wbY -= slide;
    const thighY = L.crotchY - 0.03;
    const kneeY = L.knee[1];
    const hemY0 = L.crotchY - pants.inseam * cm;
    const legG = (y: number) => {
      if (y >= thighY) return pants.thigh * cm;
      if (hemY0 >= kneeY - 0.02) return lerp(pants.legOpen * cm, pants.thigh * cm, clamp((y - hemY0) / Math.max(0.01, thighY - hemY0), 0, 1));
      if (y >= kneeY) return lerp(pants.knee * cm, pants.thigh * cm, (y - kneeY) / (thighY - kneeY));
      return lerp(pants.legOpen * cm, pants.knee * cm, clamp((y - hemY0) / Math.max(0.01, kneeY - hemY0), 0, 1));
    };
    const legD = (y: number) => Math.max(0, (legG(y) - this.legPer(y)) / TAU);
    const dW = Math.max(0, (waistG - this.per(wbY)) / TAU);
    const dH = Math.max(0, (hipG - this.per(L.hipY)) / TAU);
    const dT = legD(thighY);
    /** how far the trousers stand off the hull of the torso at height y */
    const pantsD = (y: number) => {
      if (y > wbY + 0.03) return 0;
      if (y >= L.hipY) return wbY > L.hipY + 0.01 ? lerp(dH, dW, clamp((y - L.hipY) / (wbY - L.hipY), 0, 1)) : dH;
      if (y >= L.crotchY) return lerp(dT, dH, (y - L.crotchY) / Math.max(0.01, L.hipY - L.crotchY));
      return legD(y);
    };
    const PC = 0.0028;
    const kneeLift = clamp(pose.knee / 90, 0, 1.5) * 0.07 * (shorts ? 0.5 : 1) + (pose.hip / 90) * 0.012;
    const tooLong = !shorts && hemY0 < 0.022 ? 0.022 - hemY0 : 0;
    const legHem = Math.max(hemY0, 0.022) + kneeLift;
    const backDrop = clamp((pose.hip / 100) * 0.05 + (pose.spine / 70) * 0.028 - Math.max(0, pants.rise - 27) * 0.004, 0, 0.09);
    {
      const verts = this.pantsVerts;
      const out = this.pantsRest;
      for (let i = 0; i < verts.length; i++) {
        const v = verts[i];
        const x = P[v * 3];
        const y = P[v * 3 + 1];
        const z = P[v * 3 + 2];
        // pelvis: round the torso
        const [a, b, t] = this.level(y);
        const cx = lerp(a.cx, b.cx, t);
        const cz = lerp(a.cz, b.cz, t);
        const th = Math.atan2(z - cz, x - cx);
        const rv = Math.hypot(x - cx, z - cz);
        const hr = lerp(ringR(a, th), ringR(b, th), t);
        const pd = pantsD(y);
        const R = Math.max(rv + PC, hr + pd + PC);
        let px = cx + Math.cos(th) * R;
        let pz = cz + Math.sin(th) * R;
        const blend = smooth(L.crotchY + 0.08, L.crotchY - 0.015, y);
        let ease = (hr + pd - rv) / Math.max(0.02, rv) - 0.04;
        if (blend > 0) {
          // legs: round each leg
          const side = x < 0 ? -1 : 1;
          const mx = x * side;
          const [la, lb, lt] = this.legRing(y);
          const lcx = lerp(la.cx, lb.cx, lt);
          const lcz = lerp(la.cz, lb.cz, lt);
          const lth = Math.atan2(z - lcz, mx - lcx);
          const lrv = Math.hypot(mx - lcx, z - lcz);
          const lhr = lerp(ringR(la, lth), ringR(lb, lth), lt);
          const d = legD(y);
          let LR = Math.max(lrv + PC, lhr + d + PC);
          // loose legs hang in folds; too long ones stack on the shoe
          const loose = Math.min(d * 0.5, 0.012) * smooth(L.crotchY - 0.05, L.crotchY - 0.3, y);
          LR += loose * (0.5 + 0.5 * Math.sin(lth * 5 + y * 14 + side));
          if (tooLong > 0) LR += Math.min(0.008, tooLong * 0.25) * smooth(legHem + tooLong * 1.6 + 0.05, legHem, y) * (0.5 + 0.5 * Math.sin(y * 260));
          const lx = Math.max(0.004, lcx + Math.cos(lth) * LR) * side;
          const lz = lcz + Math.sin(lth) * LR;
          px = lerp(px, lx, blend);
          pz = lerp(pz, lz, blend);
          ease = lerp(ease, (legG(y) - this.legPer(y)) / this.legPer(y), blend);
        } else ease = (pd * TAU) / this.per(y) - (y > L.hipY ? Math.max(0, this.per(y) - lerp(hipG, waistG, clamp((y - L.hipY) / Math.max(0.01, wbY - L.hipY), 0, 1))) / this.per(y) : Math.max(0, this.per(L.hipY) - hipG) / this.per(L.hipY));
        out[i * 3] = px;
        out[i * 3 + 1] = y;
        out[i * 3 + 2] = pz;
        this.pantsEase[i] = ease;
      }
      this.relax(out, this.pantsVerts, this.pantsAdj, 3);
    }
    // how far out the trousers reach at each height and direction, for whatever is worn over them
    const PR_STEP = 0.01;
    const prRows = Math.ceil((wbY + 0.03 - this.yLo) / PR_STEP) + 1;
    if (this.pantsReach.length < prRows * RING_N) this.pantsReach = new Float32Array(prRows * RING_N);
    const reach = this.pantsReach;
    reach.fill(0, 0, prRows * RING_N);
    {
      const pr = this.pantsRest;
      for (let i = 0; i < this.pantsVerts.length; i++) {
        const y = pr[i * 3 + 1];
        const row = Math.round((y - this.yLo) / PR_STEP);
        if (row < 0 || row >= prRows) continue;
        const [a, b, t] = this.level(y);
        const x = pr[i * 3] - lerp(a.cx, b.cx, t);
        const z = pr[i * 3 + 2] - lerp(a.cz, b.cz, t);
        const k = ((Math.round((Math.atan2(z, x) / TAU) * RING_N) % RING_N) + RING_N) % RING_N;
        const r = Math.hypot(x, z);
        if (r > reach[row * RING_N + k]) reach[row * RING_N + k] = r;
      }
    }
    const pantsReach = (y: number, a: number) => {
      const row = Math.round((y - this.yLo) / PR_STEP);
      let best = 0;
      for (let dr = -1; dr <= 1; dr++) {
        const rr = row + dr;
        if (rr < 0 || rr >= prRows) continue;
        for (let da = -1; da <= 1; da++) best = Math.max(best, reach[rr * RING_N + ((a + da + RING_N) % RING_N)]);
      }
      return best;
    };
    // below the ankle there is no leg to follow: each trouser leg goes on as a tube to its hem
    const yc = this.cuffY;
    const cuffLow = Math.max(hemY0, 0.022) - 0.004;
    this.cuffOn = cuffLow < yc - 0.004;
    if (this.cuffOn) {
      const [la, lb, lt] = this.legRing(yc);
      const lcx = lerp(la.cx, lb.cx, lt);
      const lcz = lerp(la.cz, lb.cz, lt);
      const perC = lerp(la.per, lb.per, lt);
      // the leg vertices just above the join, to carry the tube with the shin
      const ring: number[] = [];
      for (let v = 0; v < h.bodyN; v++) if (h.reg.legL[v] > 0.5 && h.reg.foot[v] < 0.5 && Math.abs(P[v * 3 + 1] - (yc + 0.012)) < 0.014) ring.push(v);
      const mirror = new Map<number, number>();
      const nearest = (x: number, z: number, yy: number) => {
        let best = Infinity;
        let at = 0;
        for (let v = 0; v < h.bodyN; v++) {
          if (h.reg.legR[v] < 0.5) continue;
          const d = (P[v * 3] - x) ** 2 + (P[v * 3 + 1] - yy) ** 2 + (P[v * 3 + 2] - z) ** 2;
          if (d < best) {
            best = d;
            at = v;
          }
        }
        return at;
      };
      const out = this.cuffRest;
      for (let a = 0; a < RING_N; a++) {
        const th = (a / RING_N) * TAU;
        const rr = lerp(ringR(la, th), ringR(lb, th), lt);
        // the leg vertex nearest this direction
        let best = Infinity;
        let fol = ring[0] ?? 0;
        for (const v of ring) {
          const d = Math.abs(Math.atan2(Math.sin(Math.atan2(P[v * 3 + 2] - lcz, P[v * 3] - lcx) - th), Math.cos(Math.atan2(P[v * 3 + 2] - lcz, P[v * 3] - lcx) - th)));
          if (d < best) {
            best = d;
            fol = v;
          }
        }
        let folR = mirror.get(fol);
        if (folR === undefined) mirror.set(fol, (folR = nearest(-P[fol * 3], P[fol * 3 + 2], P[fol * 3 + 1])));
        for (let r = 0; r <= CUFF_ROWS; r++) {
          const y = lerp(yc + 0.016, cuffLow, r / CUFF_ROWS);
          const g = legG(Math.max(y, hemY0));
          const d = Math.max(0, (g - perC) / TAU);
          const loose = Math.min(d * 0.5, 0.012);
          let R = rr + d + PC + lerp(0.0008, -0.0012, smooth(yc - 0.004, yc + 0.016, y));
          if (tooLong > 0) R += Math.min(0.008, tooLong * 0.25) * smooth(legHem + tooLong * 1.6 + 0.05, legHem, y) * (0.5 + 0.5 * Math.sin(y * 260));
          for (let side = 0; side < 2; side++) {
            const i = side * (CUFF_ROWS + 1) * RING_N + r * RING_N + a;
            const Rs = R + loose * (0.5 + 0.5 * Math.sin(th * 5 + y * 14 + (side ? -1 : 1)));
            out[i * 3] = (lcx + Math.cos(th) * Rs) * (side ? -1 : 1);
            out[i * 3 + 1] = y;
            out[i * 3 + 2] = lcz + Math.sin(th) * Rs;
            this.cuffEase[i] = (g - perC) / perC;
            this.cuffFollow[i] = side ? folR : fol;
          }
        }
      }
    }

    /* ------------------------------------------------ top */
    const hoodie = top.kind === 'hoodie';
    const TC = hoodie ? 0.009 : 0.0045;
    const chestG = 2 * top.chest * cm;
    const hemG = 2 * top.hem * cm;
    // the neck opening: the collar seam less its rib, never narrower than the neck itself
    const neckHalf = this.neckHalf;
    const rib = hoodie ? 0.022 : 0.019;
    const neckHW = Math.max(top.neckW * cm * 0.5 - rib, neckHalf + 0.003);
    let neckY = 0;
    let neckZ = 0;
    for (let v = 0; v < h.bodyN; v++) {
      if (h.reg.head[v] > 0.4) continue;
      const y = P[v * 3 + 1];
      if (Math.abs(P[v * 3] - neckHW) < 0.012 && y > neckY) {
        neckY = y;
        neckZ = P[v * 3 + 2];
      }
    }
    const topG = (y: number, hemAt: number) => {
      const t = clamp((L.armpitY - 0.02 - y) / Math.max(0.05, L.armpitY - 0.02 - hemAt), 0, 1);
      let g = lerp(chestG, hemG, t);
      // a women's cut is taken in at the waist
      if (top.cut === 'women') g -= 0.06 * Math.max(0, 1 - Math.abs(y - L.waistY) / 0.16);
      return g;
    };
    // where the hem falls: the cloth runs from the shoulder over chest and belly, so a full front hangs shorter
    const naiveHem = neckY - top.length * cm;
    const under = (y: number) => (pantsD(Math.min(y, wbY)) + PC) * smooth(wbY + 0.012, wbY - 0.02, y);
    const offAt = (y: number, hemAt: number) => {
      const p = this.per(y) + TAU * under(y);
      return under(y) + Math.max(0, (topG(y, hemAt) - p) / TAU) * (1 - smooth(L.armpitY - 0.01, L.armpitY + 0.08, y));
    };
    const fall = (front: boolean) => {
      let y = neckY;
      let z = neckZ;
      let left = top.length * cm;
      for (let i = 0; i < 200 && left > 0; i++) {
        const ny = y - STEP;
        if (ny < this.yLo + STEP) return ny - left;
        const [a, b, t] = this.level(ny);
        const o = offAt(ny, naiveHem) + TC;
        // cloth lies on the body down to its fullest point, then hangs straight
        const on = front ? lerp(a.cz + ringR(a, Math.PI / 2), b.cz + ringR(b, Math.PI / 2), t) + o : lerp(a.cz - ringR(a, -Math.PI / 2), b.cz - ringR(b, -Math.PI / 2), t) - o;
        const nz = front ? Math.max(z, on) : Math.min(z, on);
        const seg = Math.hypot(STEP, nz - z);
        if (seg >= left) return y - (STEP * left) / seg;
        left -= seg;
        y = ny;
        z = nz;
      }
      return y;
    };
    // front and back are sewn together at the sides, so the hem can only tilt a little
    const fallF = fall(true);
    const fallB = fall(false);
    const tilt = clamp((fallF - fallB) / 2, -0.004, 0.004);
    const hemF0 = (fallF + fallB) / 2 + tilt;
    const hemB0 = (fallF + fallB) / 2 - tilt;
    const hemLow = Math.min(hemF0, hemB0);
    const chestEase = chestG - this.per(L.chestY);
    const armLift = pose.armRaise * (0.105 + clamp(-chestEase, 0, 0.1) * 0.4);
    const hemF = hemF0 + armLift + (pose.hip / 90) * 0.02;
    const hemB = hemB0 + armLift + (pose.spine / 70) * 0.085 + (pose.hip / 100) * 0.035;
    const A = this.armFrame();
    const sleeveEnd0 = top.sleeve * cm + (top.shoulder * cm * 0.5 - L.shL[0]);
    const sleeveEnd = Math.min(sleeveEnd0 - pose.armRaise * 0.02, L.wristS + 0.05);
    const sleeveG0 = 2 * (0.385 * top.chest + 1.5) * cm;
    const sleeveG1 = 2 * top.sleeveOpen * cm;
    const sleeveG = (s: number) => lerp(sleeveG0, sleeveG1, clamp(s / Math.max(0.03, sleeveEnd0), 0, 1));
    const sleeveD = (s: number) => Math.max(0, (sleeveG(s) - this.armGirth(s)) / TAU) * smooth(-0.03, 0.06, s);
    const nB = hoodie ? 0.006 : 0.014;
    const nF = Math.max(0.02, top.neckDrop * cm - rib);
    const vNeck = top.neck === 'v' && !hoodie;
    /** distance outside the neck opening (the same curve the shader cuts) */
    const neckDist = (x: number, y: number, z: number) => {
      const front = smooth(-0.015, 0.015, z - neckZ);
      const a = neckHW;
      const b = Math.max(0.004, lerp(nB, nF, front));
      const ax = Math.abs(x);
      const dy = Math.max(neckY - y, 0);
      const dE = ((ax * ax) / (a * a) + (dy * dy) / (b * b) - 1) / Math.max(1e-3, 2 * Math.hypot(ax / (a * a), dy / (b * b)));
      const dV = (ax / a + dy / b - 1) / Math.hypot(1 / a, 1 / b);
      return vNeck ? lerp(dE, dV, front) : dE;
    };
    // broad folds that run down the cloth: a hand's width or more apart, never a sharp ridge
    const fold = (th: number, y: number) => 0.5 + 0.32 * Math.sin(th * 4 + 0.9 * Math.sin(th * 2 + 0.7) + y * 5) + 0.18 * Math.sin(th * 7 + 2.1 - y * 3);
    /**
     * Where the top sits round the torso: centre, radius, ease, and how far the fold at this spot swings
     * in or out. A little spare girth stands off the body evenly; more than that hangs in folds.
     */
    const torsoR = (y: number, th: number, rv: number): [number, number, number, number, number, number] => {
      const [a, b, t] = this.level(y);
      const cx = lerp(a.cx, b.cx, t);
      const cz = lerp(a.cz, b.cz, t);
      const hr = lerp(ringR(a, th), ringR(b, th), t);
      const u = under(y);
      const d = offAt(y, hemLow) - u;
      const even = d <= 0.02 ? d : 0.02 + (d - 0.02) * 0.45;
      const amp = Math.min(0.035, even * 0.75, Math.min(d * 0.45, 0.012) + (d - even) * 0.45) * smooth(L.armpitY, L.armpitY - 0.2, y);
      const R = Math.max(rv + u + TC, hr + u + even + TC);
      return [cx, cz, R, (topG(y, hemLow) - this.per(y) - TAU * u) / this.per(y), amp * (fold(th, y) - 0.5) * 2, hr - rv];
    };
    {
      const verts = this.topVerts;
      const out = this.topRest;
      const pockets: number[] = [];
      const domes: number[] = [];
      for (let i = 0; i < verts.length; i++) {
        const v = verts[i];
        const x = P[v * 3];
        const y = P[v * 3 + 1];
        const z = P[v * 3 + 2];
        const [a, b, t] = this.level(y);
        const cx0 = lerp(a.cx, b.cx, t);
        const cz0 = lerp(a.cz, b.cz, t);
        const th = Math.atan2(z - cz0, x - cx0);
        const rv = Math.hypot(x - cx0, z - cz0);
        const [cx, cz, R0, ease0, swing, deep] = torsoR(y, th, rv);
        // on the slope up to the neck the cloth simply lies on the skin
        let R = lerp(R0, rv + TC, smooth(neckY - 0.035, neckY - 0.004, y));
        if (hoodie && !top.hoodUp) {
          // the hood lies folded on the upper back: a flat pouch below the nape, fullest low down
          const back = smooth(0.1, -0.5, Math.sin(th));
          const dy = neckY + 0.03 - y;
          const f = (x / HOOD_W) ** 2 + (dy / HOOD_H) ** 2;
          if (dy > 0 && f < 1.2 && back > 0) R += back * (0.016 + 0.03 * smooth(0.04, 0.2, dy)) * smooth(1.15, 0.72, f) * smooth(0, 0.035, dy);
        }
        let px = cx + Math.cos(th) * R;
        let py = y;
        let pz = cz + Math.sin(th) * R;
        let ease = ease0;
        const arm = h.reg.armL[v] + h.reg.armR[v];
        const side = x < 0 ? -1 : 1;
        const mp: V3 = [x * side, y, z];
        const rel = sub(mp, L.shoulderJ);
        const t1 = dot(rel, A.up);
        const t2 = dot(sub(mp, L.elbow), A.fore);
        const s = this.armS[v];
        if (arm > 0.02) {
          const onFore = t1 > A.upLen && t2 > 0;
          const o: V3 = onFore ? [L.elbow[0] + A.fore[0] * t2, L.elbow[1] + A.fore[1] * t2, L.elbow[2] + A.fore[2] * t2] : [L.shoulderJ[0] + A.up[0] * t1, L.shoulderJ[1] + A.up[1] * t1, L.shoulderJ[2] + A.up[2] * t1];
          const rad = sub(mp, o);
          const r = len(rad) || 1e-4;
          // a loose sleeve hangs under the arm: flat on top, full below
          const d = sleeveD(s);
          const g = onFore ? A.gFore : A.gUp;
          const c = dot(rad, g) / r;
          const k = (r + TC + d * (0.62 + 0.28 * c)) / r;
          const ax = (o[0] + rad[0] * k + g[0] * d * 0.85) * side;
          const ay = o[1] + rad[1] * k + g[1] * d * 0.85;
          const az = o[2] + rad[2] * k + g[2] * d * 0.85;
          const w = smooth(0.3, 0.8, arm);
          px = lerp(px, ax, w);
          py = lerp(py, ay, w);
          pz = lerp(pz, az, w);
          ease = lerp(ease, (sleeveG(s) - this.armGirth(s)) / this.armGirth(s), w);
        }
        if (hoodie && arm < 0.5) {
          // the hood's edge stands up around the neck as a soft roll
          const nd = neckDist(px, py, pz);
          if (nd > -0.01 && nd < 0.06) {
            const roll = 0.012 * (1 - ((nd - 0.012) / 0.048) ** 2) * (0.35 + 0.65 * smooth(0.035, -0.02, pz - neckZ));
            if (roll > 0) {
              const nx = this.bodyN3[v * 3];
              const nz = this.bodyN3[v * 3 + 2];
              const nl = Math.hypot(nx, nz) || 1;
              px += (nx / nl) * roll;
              pz += (nz / nl) * roll;
            }
          }
        }
        out[i * 3] = px;
        out[i * 3 + 1] = py;
        out[i * 3 + 2] = pz;
        this.topArm[i * 2] = s;
        this.topArm[i * 2 + 1] = arm;
        this.topEase[i] = ease;
        this.topFold[i] = swing * (1 - smooth(0.3, 0.8, arm)) * (1 - smooth(neckY - 0.06, neckY - 0.02, y));
        this.topDeep[i] = deep;
        if (deep > 0.005 && arm < 0.02 && y < L.armpitY - 0.02 && y > L.crotchY + 0.06) pockets.push(i);
      }
      // over the fullest point of each side of the chest the cloth is a smooth dome, like over underwear
      {
        const apex = this.chestTip;
        // only where the cloth lies on the skin: a loose top hangs clear of it and is smooth already
        const ai = apex >= 0 ? verts.indexOf(apex) : -1;
        const clear = ai >= 0 ? Math.hypot(out[ai * 3] - P[apex * 3], out[ai * 3 + 1] - P[apex * 3 + 1], out[ai * 3 + 2] - P[apex * 3 + 2]) : 1;
        if (clear < 0.014)
          for (let i = 0; i < verts.length; i++) {
            const v = verts[i];
            const d = Math.hypot(Math.abs(P[v * 3]) - P[apex * 3], P[v * 3 + 1] - P[apex * 3 + 1], P[v * 3 + 2] - P[apex * 3 + 2]);
            if (d < 0.042) domes.push(i);
          }
      }
      this.relax(out, this.topVerts, this.topAdj, 4, this.topArm);
      // smoothing must not sink a close sleeve into the arm: the skin would show through at the sleeve's end
      for (let i = 0; i < verts.length; i++) {
        const w = smooth(0.3, 0.8, this.topArm[i * 2 + 1]);
        if (w <= 0) continue;
        const v = verts[i] * 3;
        const k = i * 3;
        const nx = this.bodyN3[v];
        const ny = this.bodyN3[v + 1];
        const nz = this.bodyN3[v + 2];
        const lack = (TC - ((out[k] - P[v]) * nx + (out[k + 1] - P[v + 1]) * ny + (out[k + 2] - P[v + 2]) * nz)) * w;
        if (lack > 0) {
          out[k] += nx * lack;
          out[k + 1] += ny * lack;
          out[k + 2] += nz * lack;
        }
      }
      // the navel and other pockets of the body land folded on the cloth: spread them into a flat patch
      for (let r = 0; r < 48; r++) {
        for (const i of r < 8 ? pockets : domes) {
          const a = this.topAdj.start[i];
          const b = this.topAdj.start[i + 1];
          if (b - a < 3) continue;
          let sx = 0;
          let sy = 0;
          let sz = 0;
          for (let q = a; q < b; q++) {
            const j = this.topAdj.list[q] * 3;
            sx += out[j];
            sy += out[j + 1];
            sz += out[j + 2];
          }
          out[i * 3] = sx / (b - a);
          out[i * 3 + 1] = sy / (b - a);
          out[i * 3 + 2] = sz / (b - a);
        }
      }
      // the folds go on after the cloth has settled, so smoothing does not iron them out
      for (let i = 0; i < verts.length; i++) {
        const f = this.topFold[i];
        if (!f) continue;
        out[i * 3] += this.dir[i * 3] * f;
        out[i * 3 + 2] += this.dir[i * 3 + 2] * f;
      }
      // the top is worn over the trousers: wherever both cover the same bit of body, the top stays outside
      {
        const pr = this.pantsRest;
        const at = this.pantsAt;
        for (let i = 0; i < verts.length; i++) {
          const j = at[verts[i]];
          if (j < 0) continue;
          const y = out[i * 3 + 1];
          if (y > wbY + 0.012) continue;
          const [a, b, t] = this.level(y);
          const cx = lerp(a.cx, b.cx, t);
          const cz = lerp(a.cz, b.cz, t);
          const px = pr[j * 3] - cx;
          const pz = pr[j * 3 + 2] - cz;
          const need = Math.hypot(px, pz) + 0.0035;
          const tx = out[i * 3] - cx;
          const tz = out[i * 3 + 2] - cz;
          const r = Math.hypot(tx, tz);
          if (r < need && r > 1e-4) {
            out[i * 3] = cx + (tx / r) * need;
            out[i * 3 + 2] = cz + (tz / r) * need;
          }
        }
      }
      normals(out, this.topTris, this.nrm);
      for (let i = 0; i < verts.length; i++) this.topNz[i] = this.nrm[i * 3 + 2];
    }
    this.topRadius = (y, th) => {
      const [cx, cz, R, , swing] = torsoR(y, th, 0);
      return [cx, cz, R + Math.max(0, swing)];
    };
    // the tube below the crotch
    const split = L.crotchY + 0.02;
    this.skirtOn = Math.min(hemF, hemB) < split + 0.005;
    if (this.skirtOn) {
      const out = this.skirtRest;
      const y1 = split + 0.03;
      const y0 = Math.min(hemLow, y1 - 0.01) - 0.02;
      // where the tube meets the cloth above, it takes that cloth's shape, and lets go of it further down
      const join = new Float32Array(RING_N);
      const seen = new Float32Array(RING_N);
      const tr = this.topRest;
      for (let i = 0; i < this.topVerts.length; i++) {
        const y = tr[i * 3 + 1];
        if (y > split + 0.04 || y < split - 0.015 || this.topArm[i * 2 + 1] > 0.02) continue;
        const [a, b, t] = this.level(y);
        const x = tr[i * 3] - lerp(a.cx, b.cx, t);
        const z = tr[i * 3 + 2] - lerp(a.cz, b.cz, t);
        const th = Math.atan2(z, x);
        const [, , R0, , swing] = torsoR(y, th, 0);
        const k = ((Math.round((th / TAU) * RING_N) % RING_N) + RING_N) % RING_N;
        join[k] += Math.hypot(x, z) - R0 - swing;
        seen[k]++;
      }
      for (let a = 0; a < RING_N; a++) if (seen[a]) join[a] /= seen[a];
      for (let pass = 0; pass < 3; pass++) {
        const was = join.slice();
        const had = seen.slice();
        for (let a = 0; a < RING_N; a++) {
          const l = (a + RING_N - 1) % RING_N;
          const r = (a + 1) % RING_N;
          const w = (had[l] ? 1 : 0) + (had[a] ? 2 : 0) + (had[r] ? 1 : 0);
          if (!w) continue;
          join[a] = ((had[l] ? was[l] : 0) + (had[a] ? 2 * was[a] : 0) + (had[r] ? was[r] : 0)) / w;
          seen[a] = 1;
        }
      }
      // where the trousers are wider than the top, the whole column of the tube moves out past them
      const lift = new Float32Array(RING_N);
      for (let r = 0; r <= SKIRT_ROWS; r++) {
        const y = lerp(y1, y0, r / SKIRT_ROWS);
        const hold = smooth(split - 0.07, split, y);
        for (let a = 0; a < RING_N; a++) {
          const [, , R0, , swing] = torsoR(y, (a / RING_N) * TAU, 0);
          lift[a] = Math.max(lift[a], pantsReach(y, a) + 0.005 - (R0 + swing + join[a] * hold - 0.004));
        }
      }
      for (let pass = 0; pass < 2; pass++) {
        const was = lift.slice();
        for (let a = 0; a < RING_N; a++) lift[a] = Math.max(was[a], (was[(a + RING_N - 1) % RING_N] + was[a] + was[(a + 1) % RING_N]) / 3);
      }
      for (let r = 0; r <= SKIRT_ROWS; r++) {
        const y = lerp(y1, y0, r / SKIRT_ROWS);
        const hold = smooth(split - 0.07, split, y);
        for (let a = 0; a < RING_N; a++) {
          const th = (a / RING_N) * TAU;
          const [cx, cz, R0, ease, swing] = torsoR(y, th, 0);
          const R = R0 + swing + join[a] * hold - 0.004 * smooth(split - 0.004, split + 0.02, y) + lift[a];
          const o = (r * RING_N + a) * 3;
          out[o] = cx + Math.cos(th) * R;
          out[o + 1] = y;
          out[o + 2] = cz + Math.sin(th) * R;
          this.skirtEase[r * RING_N + a] = ease;
        }
      }
      // each tube vertex moves with the nearest bit of the cloth that lies on the hips and thighs, so
      // the tube and the cloth above it go the same way where they meet
      const cand: number[] = [];
      for (let i = 0; i < this.topVerts.length; i++) {
        const y = tr[i * 3 + 1];
        // not the inner thighs: between the legs the tube goes with the front or back of the nearer leg
        if (y < y1 + 0.04 && y > y0 - 0.04 && this.topArm[i * 2 + 1] < 0.3 && this.topDeep[i] < 0.02) cand.push(i);
      }
      for (let i = 0; i < this.skirtFollow.length; i++) {
        const x = out[i * 3];
        const y = out[i * 3 + 1];
        const z = out[i * 3 + 2];
        let best = Infinity;
        let at = cand[0] ?? 0;
        for (const c of cand) {
          const dx = tr[c * 3] - x;
          const dy = tr[c * 3 + 1] - y;
          const dz = tr[c * 3 + 2] - z;
          const d = dx * dx + dy * dy * 4 + dz * dz;
          if (d < best) {
            best = d;
            at = c;
          }
        }
        this.skirtFollow[i] = this.topVerts[at];
      }
    }

    const [wa] = this.level(L.waistY);
    this.cuts = {
      hemF,
      hemB,
      split,
      zc: wa.cz,
      sleeveEnd,
      neckHW,
      neckY,
      neckZ,
      neckDropF: nF,
      neckDropB: nB,
      waistF: wbY,
      waistB: wbY - backDrop,
      legHem,
      crotchY: L.crotchY,
      armpitY: L.armpitY,
      chestY: L.chestY,
      collarY: neckY - top.neckDrop * cm,
      rib,
      waistY: L.waistY,
      wristS: L.wristS,
    };

    this.fit = judge(this, top, pants, pose, m, { hemF0, hemB0, hemF, hemB, wbY, slide, backDrop, hemY0, legHem, kneeLift, sleeveEnd0, neckHalf, armLift });
    return this.fit;
  }

  /** a copy of the clothes as they are cut now */
  capture(): Cloth {
    return { top: this.topRest.slice(), pants: this.pantsRest.slice(), skirt: this.skirtRest.slice(), cuff: this.cuffRest.slice(), skirtOn: this.skirtOn, cuffOn: this.cuffOn, cuts: { ...this.cuts } };
  }
  /**
   * Sets the clothes a share `t` of the way between two cuts of the same clothes, so hems and
   * waistbands slide while the body moves from one pose to the next. The fit verdict is not touched.
   */
  blend(a: Cloth, b: Cloth, t: number) {
    const mix = (out: Float32Array, x: Float32Array, y: Float32Array) => {
      for (let i = 0; i < out.length; i++) out[i] = x[i] + (y[i] - x[i]) * t;
    };
    mix(this.topRest, a.top, b.top);
    mix(this.pantsRest, a.pants, b.pants);
    // a tube that only one of the two poses needs keeps that pose's shape; the moving hem cuts it away
    const tube = (out: Float32Array, x: Float32Array, y: Float32Array, onX: boolean, onY: boolean) => {
      if (onX && onY) mix(out, x, y);
      else if (onX) out.set(x);
      else if (onY) out.set(y);
    };
    tube(this.skirtRest, a.skirt, b.skirt, a.skirtOn, b.skirtOn);
    tube(this.cuffRest, a.cuff, b.cuff, a.cuffOn, b.cuffOn);
    this.skirtOn = a.skirtOn || b.skirtOn;
    this.cuffOn = a.cuffOn || b.cuffOn;
    const c = { ...b.cuts };
    for (const k of Object.keys(c) as (keyof Cuts)[]) c[k] = a.cuts[k] + (b.cuts[k] - a.cuts[k]) * t;
    this.cuts = c;
  }
}

interface Facts {
  hemF0: number;
  hemB0: number;
  hemF: number;
  hemB: number;
  wbY: number;
  slide: number;
  backDrop: number;
  hemY0: number;
  legHem: number;
  kneeLift: number;
  sleeveEnd0: number;
  neckHalf: number;
  armLift: number;
}

const worst = (items: FitItem[]): [FitTone, Severity] => {
  let sev: Severity = 0;
  let tone: FitTone = 'good';
  for (const it of items)
    if (it.sev > sev) {
      sev = it.sev;
      tone = it.tone;
    }
  return [tone, sev];
};

/** girth verdict for knit tops: ease in cm, and how much of the body's girth it is */
interface GirthRule {
  looseFrom?: number;
  bigFrom?: number;
  /** a cut meant to lie on the body (a women's cut): a little negative ease is still a good fit */
  fitted?: boolean;
  /** cm a rib gives when it stretches (hoodie hems, cuffs) */
  stretch?: number;
}
function girthTop(zone: string, garment: number, body: number, rule: GirthRule = {}): FitItem {
  const { looseFrom = 16, bigFrom = 28, fitted = false, stretch = 0 } = rule;
  const ease = garment - body;
  const e = ease + stretch;
  const rel = e / body;
  let tone: FitTone = 'good';
  let sev: Severity = 0;
  if (rel < (fitted ? -0.09 : -0.07)) [tone, sev] = ['small', 3];
  else if (fitted ? rel < -0.045 : e < -0.5) [tone, sev] = ['tight', 2];
  else if (e < (fitted ? -1.5 : 3)) [tone, sev] = ['tight', 1];
  else if (ease > bigFrom) [tone, sev] = ['big', 2];
  else if (ease > looseFrom) [tone, sev] = ['loose', 1];
  return { zone, tone, sev, garment, body, ease };
}

function judge(o: Outfit, top: TopSpec, pants: PantsSpec, pose: PoseInfo, m: Measures, f: Facts): FitReport {
  const L = (o as unknown as { h: Human }).h.lm;
  const cm = 100;
  const t: FitItem[] = [];
  /* ---- top */
  const fitted = top.cut === 'women';
  const hoodie = top.kind === 'hoodie';
  t.push(girthTop('chest', 2 * top.chest, m.chest, { fitted, looseFrom: hoodie ? 22 : 16, bigFrom: hoodie ? 34 : 28 }));
  const hemAt = Math.min(f.hemF0, f.hemB0);
  const gAt = (y: number) => {
    const k = clamp((L.armpitY - 0.02 - y) / Math.max(0.05, L.armpitY - 0.02 - hemAt), 0, 1);
    return (2 * top.chest + (2 * top.hem - 2 * top.chest) * k - (top.cut === 'women' ? 6 * Math.max(0, 1 - Math.abs(y - L.waistY) / 0.16) : 0));
  };
  if (hemAt < L.waistY) {
    // the fullest part of the belly that the top covers
    let body = 0;
    let at = L.waistY;
    // (a hoodie's last centimetres are rib, judged with the hem)
    for (let y = Math.max(hemAt + (hoodie ? 0.08 : 0), L.bellyY - 0.04); y <= L.waistY + 0.02; y += 0.015) {
      const p = o.per(y) * cm;
      if (p - gAt(y) > body - gAt(at) || !body) {
        body = p;
        at = y;
      }
    }
    if (body) t.push(girthTop('belly', gAt(at), body, { fitted, looseFrom: hoodie ? 24 : 18, bigFrom: hoodie ? 36 : 30 }));
  }
  if (hemAt < L.hipY + 0.05) {
    const y = Math.max(hemAt, L.hipY);
    // a hoodie's rib hem is made to stretch and hold
    t.push(girthTop('hipsTop', 2 * top.hem, o.per(y) * cm, { fitted, stretch: hoodie ? 0.24 * top.hem : 0, looseFrom: 18, bigFrom: 30 }));
  }
  {
    // hoodies are cut with dropped shoulders
    const ease = top.shoulder - m.shoulder;
    let tone: FitTone = 'good';
    let sev: Severity = 0;
    if (ease < -5.5) [tone, sev] = ['small', 3];
    else if (ease < -2.5) [tone, sev] = ['tight', 2];
    else if (ease > (hoodie ? 19 : 16)) [tone, sev] = ['big', 2];
    else if (ease > (hoodie ? 13 : 10)) [tone, sev] = ['loose', 1];
    t.push({ zone: 'shoulder', tone, sev, garment: top.shoulder, body: m.shoulder, ease });
  }
  {
    const s = clamp(f.sleeveEnd0, 0.02, L.wristS);
    const body = o.armGirth(s - 0.01) * cm;
    const it = girthTop('sleeveOpen', 2 * top.sleeveOpen, body, top.kind === 'tee' ? { looseFrom: 16, bigFrom: 24 } : { looseFrom: 9, bigFrom: 15 });
    // a rib cuff is meant to hold the wrist
    if (top.kind !== 'tee' && it.tone === 'tight' && it.ease > -2.5) {
      it.tone = 'good';
      it.sev = 0;
    }
    t.push(it);
    const upper = girthTop('sleeveUpper', 2 * (0.385 * top.chest + 1.5), m.bicep, top.kind === 'tee' ? { looseFrom: 21, bigFrom: 31 } : hoodie ? { looseFrom: 24, bigFrom: 33 } : { looseFrom: 18, bigFrom: 27 });
    if (upper.sev) t.push(upper);
  }
  if (top.kind !== 'tee') {
    // a sleeve needs a little more than the straight arm: the elbow bends
    const ease = (f.sleeveEnd0 - L.wristS) * cm - 2.5;
    let tone: FitTone = 'good';
    let sev: Severity = 0;
    if (ease < -6) [tone, sev] = ['short', 2];
    else if (ease < -2.5) [tone, sev] = ['short', 1];
    else if (ease > 8) [tone, sev] = ['long', 2];
    else if (ease > 4.5) [tone, sev] = ['long', 1];
    t.push({ zone: 'sleeveLen', tone, sev, garment: f.sleeveEnd0 * cm, body: L.wristS * cm, ease });
  }
  {
    const open = top.neckW - 2 * (top.kind === 'hoodie' ? 2.2 : 1.9);
    const body = f.neckHalf * 2 * cm;
    // a rib collar stretches: only a clearly narrower opening pulls on the neck
    if (open < body - 1.5) t.push({ zone: 'neck', tone: 'tight', sev: open < body - 3.5 ? 2 : 1, garment: open, body, ease: open - body });
  }
  {
    // length: against the waistband and the crotch
    const cover = (f.wbY - f.hemF0) * cm;
    const belowCrotch = (L.crotchY - f.hemF0) * cm;
    let tone: FitTone = 'good';
    let sev: Severity = 0;
    let note: string | undefined;
    if (f.hemF0 > L.waistY - 0.01) [tone, sev, note] = ['short', 3, 'lenBelly'];
    else if (cover < 0.5) [tone, sev, note] = ['short', 3, 'lenGap'];
    else if (cover < 2) [tone, sev, note] = ['short', 2, 'lenMove'];
    else if (cover < 5) [tone, sev, note] = ['short', 1, 'lenMove'];
    else if (belowCrotch > 14) [tone, sev, note] = ['long', 2, 'lenLong'];
    else if (belowCrotch > 5) [tone, sev, note] = ['long', 1, 'lenLong'];
    t.push({ zone: 'length', tone, sev, garment: top.length, body: (o.cuts.neckY - f.hemF0) * cm, ease: cover, note, n: Math.abs(note === 'lenLong' ? belowCrotch : cover) });
  }
  // what this pose does
  const gapF = (f.hemF - f.wbY) * cm;
  const gapB = (f.hemB - (f.wbY - f.backDrop)) * cm;
  if (pose.armRaise > 0.2 || pose.spine > 20 || pose.hip > 40) {
    if (gapF > 0.5) t.push({ zone: 'poseFront', tone: 'short', sev: 2, garment: 0, body: 0, ease: -gapF, note: 'poseFront', n: gapF });
    if (gapB > 0.5) t.push({ zone: 'poseBack', tone: 'short', sev: 2, garment: 0, body: 0, ease: -gapB, note: 'poseBack', n: gapB });
    if (gapF <= 0.5 && gapB <= 0.5 && f.armLift > 0.03) t.push({ zone: 'poseFront', tone: 'good', sev: 0, garment: 0, body: 0, ease: -gapF, note: 'poseRide', n: f.armLift * cm });
  }

  /* ---- trousers */
  const p: FitItem[] = [];
  {
    const body = o.per(f.wbY + f.slide) * cm;
    const ease = pants.waist - body;
    let tone: FitTone = 'good';
    let sev: Severity = 0;
    let note: string | undefined;
    if (ease < -6) [tone, sev] = ['small', 3];
    else if (ease < -2) [tone, sev] = ['tight', 2];
    else if (ease > 7) [tone, sev, note] = ['big', 2, 'waistSlide'];
    else if (ease > 4.5) [tone, sev, note] = ['loose', 1, 'waistBelt'];
    p.push({ zone: 'waistP', tone, sev, garment: pants.waist, body, ease, note, n: f.slide * cm });
  }
  // a slim cut is meant to sit close and has some give
  const give = pants.cut === 'slim' ? 2 : 0;
  const girthP = (zone: string, garment: number, body: number, tight: number, loose: number, big: number): FitItem => {
    const ease = garment - body;
    const e = ease + give;
    let tone: FitTone = 'good';
    let sev: Severity = 0;
    if (e < -0.05 * body) [tone, sev] = ['small', 3];
    else if (e < tight) [tone, sev] = ['tight', e < 0 ? 2 : 1];
    else if (ease > big) [tone, sev] = ['big', 2];
    else if (ease > loose) [tone, sev] = ['loose', 1];
    return { zone, tone, sev, garment, body, ease };
  };
  const wide = pants.cut === 'loose' ? 10 : pants.cut === 'shorts' ? 6 : 0;
  p.push(girthP('hipsP', pants.hip, m.hips, 1.5, 12 + wide, 20 + wide));
  p.push(girthP('thigh', pants.thigh, m.thigh, 1.5, 11 + wide, 18 + wide));
  if (pants.cut !== 'shorts') {
    p.push(girthP('kneeP', pants.knee, m.knee, 1, 14 + wide, 24 + wide));
    const calf = girthP('calf', pants.legOpen + (pants.knee - pants.legOpen) * 0.68, m.calf, 0.5, 40, 60);
    if (calf.sev) p.push(calf);
    const hem = f.hemY0 * cm;
    let tone: FitTone = 'good';
    let sev: Severity = 0;
    let note: string | undefined;
    const ankle = L.ankle[1] * cm;
    if (hem > ankle + 9) [tone, sev, note] = ['short', 3, 'legShort'];
    else if (hem > ankle + 3.5) [tone, sev, note] = ['short', 2, 'legShort'];
    else if (hem > ankle + 0.5) [tone, sev, note] = ['short', 1, 'legAnkle'];
    else if (hem < -8) [tone, sev, note] = ['long', 3, 'legLong'];
    else if (hem < -4) [tone, sev, note] = ['long', 2, 'legLong'];
    else if (hem < -1.5) [tone, sev, note] = ['long', 1, 'legBreak'];
    p.push({ zone: 'inseam', tone, sev, garment: pants.inseam, body: m.inseam, ease: pants.inseam - m.inseam, note, n: Math.abs(note === 'legLong' || note === 'legBreak' ? 2.2 - hem : hem - (ankle - 2)) });
  }
  if (pose.knee > 30 && pants.cut !== 'shorts' && f.kneeLift > 0.02) p.push({ zone: 'poseLeg', tone: f.legHem > L.ankle[1] + 0.05 ? 'short' : 'good', sev: f.legHem > L.ankle[1] + 0.05 ? 2 : 0, garment: 0, body: 0, ease: 0, note: 'poseLeg', n: f.kneeLift * cm });
  if (f.backDrop > 0.015) p.push({ zone: 'poseWaist', tone: f.backDrop > 0.045 ? 'short' : 'good', sev: f.backDrop > 0.045 ? 2 : 1, garment: 0, body: 0, ease: 0, note: 'poseWaist', n: f.backDrop * cm });

  const [topTone, topSev] = worst(t);
  const [pantsTone, pantsSev] = worst(p);
  return { top: t, pants: p, topTone, pantsTone, topSev, pantsSev };
}
