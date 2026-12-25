/**
 * The parametric body: a MakeHuman base mesh shaped by morph targets (CC0 data, see tools/build_data.py).
 * A body is described the way a tailor would: sex, age, height, weight, muscle, then every girth and
 * length in centimetres. Measurements are taken on the mesh itself (tape = convex hull of a slice), and a
 * measurement the person has typed in is reached by solving for the morph that produces it.
 */
import { loadPack, type Pack } from './pack';
import { clamp, cross, dot, girthY, hull, len, norm, perimeter, slice, sliceY, sub, type V3 } from './geom';

export interface Bone {
  n: string;
  p: number;
  h: number[];
  t: number[];
}
export interface ProxyMeta {
  scale: ([number, number, number] | null)[];
  count: number;
}
export interface Proxy extends ProxyMeta {
  refs: Uint16Array;
  weights: Float32Array;
  offsets: Float32Array;
  rv: Uint16Array;
  uv: Float32Array;
  tris: Uint16Array;
  hide?: Uint16Array;
}
interface CoreMeta {
  nv: number;
  body: number;
  bones: Bone[];
  extras: Record<string, ProxyMeta>;
}
interface ShapesMeta {
  names: string[];
  counts: number[];
  step: number;
}

/** Measurements a person can pin to an exact value, with the morph pair that moves each. */
export const LOCKABLE = {
  chest: 'measure-bust-circ',
  waist: 'measure-waist-circ',
  hips: 'measure-hips-circ',
  shoulder: 'measure-shoulder-dist',
  neck: 'measure-neck-circ',
  bicep: 'measure-upperarm-circ',
  wrist: 'measure-wrist-circ',
  upperArm: 'measure-upperarm-length',
  lowerArm: 'measure-lowerarm-length',
  thigh: 'measure-thigh-circ',
  knee: 'measure-knee-circ',
  calf: 'measure-calf-circ',
  ankle: 'measure-ankle-circ',
  upperLeg: 'measure-upperleg-height',
  lowerLeg: 'measure-lowerleg-height',
  torso: 'measure-napetowaist-dist',
  waistToHip: 'measure-waisttohip-dist',
} as const;
export type MeasureKey = keyof typeof LOCKABLE;
export const MEASURE_KEYS = Object.keys(LOCKABLE) as MeasureKey[];

export interface BodyParams {
  /** 0 female … 1 male */
  gender: number;
  /** years, 18 – 90 */
  age: number;
  /** 0 – 1 */
  muscle: number;
  /** 0 – 1 body mass (used when `kg` is null) */
  weight: number;
  /** body weight in kg; the mass slider is solved to reach it */
  kg: number | null;
  /** cm */
  height: number;
  african: number;
  asian: number;
  caucasian: number;
  cup: number;
  firmness: number;
  /** shape sliders, -1 … 1 (head shapes 0 … 1) */
  mods: Record<string, number>;
  /** pinned measurements, cm */
  locks: Partial<Record<MeasureKey, number>>;
}

export interface Landmarks {
  top: number;
  crotchY: number;
  armpitY: number;
  chestY: number;
  waistY: number;
  bellyY: number;
  hipY: number;
  neckY: number;
  /** the shoulder points (tips), left and right */
  shL: V3;
  shR: V3;
  shoulderJ: V3;
  elbow: V3;
  wristJ: V3;
  /** distance from the shoulder point to the wrist crease along the arm */
  wristS: number;
  hipJ: V3;
  knee: V3;
  ankle: V3;
  neckBase: V3;
  headBase: V3;
  /** front and back of the torso on the centre line, at chest height */
  chestFrontZ: number;
  chestBackZ: number;
}

export type Measures = Record<MeasureKey, number> & {
  height: number;
  kg: number;
  bmi: number;
  belly: number;
  inseam: number;
  arm: number;
  /** nape to floor etc. are derived where needed; these are the levels in cm above the floor */
  waistHeight: number;
  hipHeight: number;
  crotchHeight: number;
};

const ARM = ['upperarm', 'lowerarm', 'wrist', 'metacarpal', 'finger'];
const HAND = ['wrist', 'metacarpal', 'finger'];
const LEG = ['upperleg', 'lowerleg', 'foot', 'toe'];
const FOOT = ['foot', 'toe'];
const HEAD = ['head', 'jaw', 'eye', 'levator', 'oculi', 'orbicularis', 'oris', 'risorius', 'special', 'temporalis', 'tongue'];
const starts = (n: string, list: string[]) => list.some((p) => n.startsWith(p));

/** kg per litre of body volume, set so an average adult lands on a usual weight */
const DENSITY = 1.0;
/** how breadths follow stature: 1 would scale the whole body alike */
const BREADTH = 0.55;
/** the span below the base of the neck over which the height stretch eases into the neck's own, model units (dm) */
const NECK_EASE = 0.8;
/** the height the figure starts with, cm: women, men */
export const USUAL_HEIGHT: [number, number] = [166, 178];
/** the mass blend runs past the model's own thinnest (0) and heaviest (1) body, so that real weights can be reached */
const MASS_MIN = -1.6;
const MASS_MAX = 2.1;

export class Human {
  nv: number;
  bodyN: number;
  base: Float32Array;
  used: Uint16Array;
  bones: Bone[];
  boneId = new Map<string, number>();
  rv: Uint16Array;
  uv: Float32Array;
  tris: Uint16Array;
  /** triangles in base-vertex ids */
  btris: Uint32Array;
  skinBones: Uint8Array;
  skinWeights: Uint8Array;
  extras: Record<string, Proxy> = {};

  reg: Record<'armL' | 'armR' | 'legL' | 'legR' | 'head' | 'neck' | 'hand' | 'finger' | 'foot', Float32Array>;
  edges: { torso: Uint32Array; armL: Uint32Array; legL: Uint32Array; all: Uint32Array };
  private center: Uint32Array;
  private armpitV: number;
  private wristRing: Uint32Array;

  private tNames = new Map<string, number>();
  private tOff: Uint32Array;
  private tCnt: Uint32Array;
  private tIdx: Uint32Array;
  private tx: Int16Array;
  private ty: Int16Array;
  private tz: Int16Array;
  private step: number;

  private macroKey = '';
  private macro: Float32Array;
  private raw: Float32Array;
  /** the shaped body in metres, feet on y = 0 (every vertex in `used`) */
  P: Float32Array;
  /** metres per MakeHuman unit, after the height scale */
  k = 0.1;
  lm!: Landmarks;
  m!: Measures;
  /** solved morph values of the pinned measurements */
  sol: Partial<Record<MeasureKey, number>> = {};
  /** the mass slider in effect (solved when a weight in kg is given) */
  mass = 0.5;
  private buf: number[] = [];

  static async load(base: string, onBytes?: (n: number) => void): Promise<Human> {
    const [core, shapes] = await Promise.all([loadPack<CoreMeta>(`${base}data/core.bin`, onBytes), loadPack<ShapesMeta>(`${base}data/shapes.bin`, onBytes)]);
    return new Human(core, shapes);
  }

  constructor(core: Pack<CoreMeta>, shapes: Pack<ShapesMeta>) {
    const m = core.meta;
    const a = core.a;
    this.nv = m.nv;
    this.bodyN = m.body;
    this.base = a.positions as Float32Array;
    this.used = a.used as Uint16Array;
    this.bones = m.bones;
    m.bones.forEach((b, i) => this.boneId.set(b.n, i));
    this.rv = a.rv as Uint16Array;
    this.uv = a.uv as Float32Array;
    this.tris = a.tris as Uint16Array;
    this.skinBones = a.skinBones as Uint8Array;
    this.skinWeights = a.skinWeights as Uint8Array;
    for (const [key, meta] of Object.entries(m.extras)) this.extras[key] = proxyOf(meta, a, `${key}.`);

    this.btris = new Uint32Array(this.tris.length);
    for (let i = 0; i < this.tris.length; i++) this.btris[i] = this.rv[this.tris[i]];

    // how much of each vertex belongs to an arm, a leg, the head…
    const n = this.bodyN;
    const reg = { armL: new Float32Array(n), armR: new Float32Array(n), legL: new Float32Array(n), legR: new Float32Array(n), head: new Float32Array(n), neck: new Float32Array(n), hand: new Float32Array(n), finger: new Float32Array(n), foot: new Float32Array(n) };
    const kinds = m.bones.map((b) => {
      const side = b.n.endsWith('.L') ? 'L' : b.n.endsWith('.R') ? 'R' : '';
      const stem = b.n.split('.')[0];
      return { arm: starts(stem, ARM) ? side : '', hand: starts(stem, HAND), finger: stem.startsWith('finger'), leg: starts(stem, LEG) ? side : '', foot: starts(stem, FOOT), head: starts(stem, HEAD), neck: stem.startsWith('neck') };
    });
    for (let v = 0; v < n; v++)
      for (let j = 0; j < 4; j++) {
        const w = this.skinWeights[v * 4 + j] / 255;
        if (!w) continue;
        const k = kinds[this.skinBones[v * 4 + j]];
        if (k.arm === 'L') reg.armL[v] += w;
        if (k.arm === 'R') reg.armR[v] += w;
        if (k.leg === 'L') reg.legL[v] += w;
        if (k.leg === 'R') reg.legR[v] += w;
        if (k.hand) reg.hand[v] += w;
        if (k.finger) reg.finger[v] += w;
        if (k.foot) reg.foot[v] += w;
        if (k.head) reg.head[v] += w;
        if (k.neck) reg.neck[v] += w;
      }
    this.reg = reg;

    // unique edges, grouped by body part
    const seen = new Set<number>();
    const all: number[] = [];
    const torso: number[] = [];
    const armL: number[] = [];
    const legL: number[] = [];
    const bt = this.btris;
    for (let i = 0; i < bt.length; i += 3)
      for (let e = 0; e < 3; e++) {
        let p = bt[i + e];
        let q = bt[i + ((e + 1) % 3)];
        if (p > q) [p, q] = [q, p];
        const key = p * 65536 + q;
        if (seen.has(key)) continue;
        seen.add(key);
        all.push(p, q);
        const arm = (v: number) => reg.armL[v] + reg.armR[v];
        if (arm(p) < 0.5 && arm(q) < 0.5 && reg.head[p] < 0.5 && reg.head[q] < 0.5) torso.push(p, q);
        if (reg.armL[p] >= 0.5 && reg.armL[q] >= 0.5) armL.push(p, q);
        if (reg.legL[p] >= 0.5 && reg.legL[q] >= 0.5) legL.push(p, q);
      }
    this.edges = { torso: new Uint32Array(torso), armL: new Uint32Array(armL), legL: new Uint32Array(legL), all: new Uint32Array(all) };

    const center: number[] = [];
    let armpit = -1;
    const wrist: number[] = [];
    for (let v = 0; v < n; v++) {
      if (Math.abs(this.base[v * 3]) < 1e-3) center.push(v);
      if (reg.armL[v] > 0.35 && reg.armL[v] < 0.65 && (armpit < 0 || this.base[v * 3 + 1] < this.base[armpit * 3 + 1])) armpit = v;
      if (reg.armL[v] > 0.5 && reg.hand[v] > 0.3 && reg.hand[v] < 0.7) wrist.push(v);
    }
    this.center = new Uint32Array(center);
    this.armpitV = armpit;
    this.wristRing = new Uint32Array(wrist);

    // morph targets
    const sm = shapes.meta;
    const sa = shapes.a;
    this.step = sm.step;
    const total = sm.counts.reduce((s, c) => s + c, 0);
    this.tOff = new Uint32Array(sm.names.length);
    this.tCnt = new Uint32Array(sm.counts);
    this.tIdx = new Uint32Array(total);
    this.tx = new Int16Array(total);
    this.ty = new Int16Array(total);
    this.tz = new Int16Array(total);
    const idx = sa.idx as Uint16Array;
    const planes = [sa.xlo, sa.xhi, sa.ylo, sa.yhi, sa.zlo, sa.zhi] as Uint8Array[];
    const outs = [this.tx, this.ty, this.tz];
    let o = 0;
    sm.names.forEach((name, t) => {
      this.tNames.set(name, t);
      this.tOff[t] = o;
      let slot = 0;
      const acc = [0, 0, 0];
      for (let i = 0; i < sm.counts[t]; i++, o++) {
        slot += idx[o];
        this.tIdx[o] = this.used[slot] * 3;
        for (let k = 0; k < 3; k++) {
          acc[k] = (acc[k] + (planes[k * 2][o] | (planes[k * 2 + 1][o] << 8))) & 0xffff;
          outs[k][o] = acc[k];
        }
      }
    });

    this.macro = new Float32Array(this.nv * 3);
    this.raw = new Float32Array(this.nv * 3);
    this.P = new Float32Array(this.nv * 3);
  }

  hasTarget(name: string) {
    return this.tNames.has(name);
  }

  private addTarget(dst: Float32Array, name: string, w: number) {
    if (Math.abs(w) < 1e-4) return;
    const t = this.tNames.get(name);
    if (t === undefined) return;
    const k = w * this.step;
    const { tIdx, tx, ty, tz } = this;
    for (let i = this.tOff[t], e = i + this.tCnt[t]; i < e; i++) {
      const v = tIdx[i];
      dst[v] += tx[i] * k;
      dst[v + 1] += ty[i] * k;
      dst[v + 2] += tz[i] * k;
    }
  }

  private addPair(dst: Float32Array, name: string, v: number) {
    if (v > 0) this.addTarget(dst, `${name}-incr`, v);
    else if (v < 0) this.addTarget(dst, `${name}-decr`, -v);
  }

  /** sex, age, muscle, mass, heritage and breast shape: the big blends, cached */
  private buildMacro(p: BodyParams, mass: number) {
    const key = [p.gender, p.age, p.muscle, mass, p.african, p.asian, p.caucasian, p.cup, p.firmness].join('|');
    if (key === this.macroKey) return;
    this.macroKey = key;
    const d = this.macro;
    d.set(this.base);
    const three = (x: number): [string, number][] => {
      const hi = Math.max(0, x * 2 - 1);
      const lo = Math.max(0, 1 - x * 2);
      return [
        ['min', lo],
        ['average', 1 - hi - lo],
        ['max', hi],
      ];
    };
    const old = clamp((p.age - 25) / 65, 0, 1);
    const sexes: [string, number][] = [
      ['female', 1 - p.gender],
      ['male', p.gender],
    ];
    const ages: [string, number][] = [
      ['young', 1 - old],
      ['old', old],
    ];
    const eth = Math.max(1e-6, p.african + p.asian + p.caucasian);
    for (const [g, gw] of sexes)
      for (const [a, aw] of ages) {
        if (gw * aw < 1e-4) continue;
        for (const [mu, mw] of three(p.muscle)) for (const [we, ww] of three(mass)) this.addTarget(d, `universal-${g}-${a}-${mu}muscle-${we}weight`, gw * aw * mw * ww);
        this.addTarget(d, `african-${g}-${a}`, (gw * aw * p.african) / eth);
        this.addTarget(d, `asian-${g}-${a}`, (gw * aw * p.asian) / eth);
        this.addTarget(d, `caucasian-${g}-${a}`, (gw * aw * p.caucasian) / eth);
      }
    const fem = 1 - p.gender;
    if (fem > 1e-3)
      for (const [a, aw] of ages)
        for (const [we, ww] of three(mass))
          for (const [c, cw] of three(p.cup))
            for (const [f, fw] of three(p.firmness)) {
              if (c === 'average' && f === 'average') continue;
              this.addTarget(d, `breast-${a}-${we}weight-${c}cup-${f}firmness`, fem * aw * ww * cw * fw);
            }
  }

  /** shape → this.P (metres) */
  private shape(p: BodyParams, mass: number) {
    this.buildMacro(p, mass);
    const d = this.raw;
    d.set(this.macro);
    for (const [name, v] of Object.entries(p.mods)) {
      if (!v) continue;
      if (this.tNames.has(name)) this.addTarget(d, name, v);
      else this.addPair(d, name, v);
    }
    // the base mesh has short arms and, for men, long legs: start from usual proportions instead
    const g = p.gender;
    const usual: Partial<Record<MeasureKey, number>> = { upperArm: 0.72 - 0.475 * g, lowerArm: 0.5 - 0.31 * g, upperLeg: -0.52 * g, lowerLeg: -0.67 * g };
    for (const key of MEASURE_KEYS) {
      const v = (this.sol[key] ?? 0) + (usual[key] ?? 0);
      if (v) this.addPair(d, LOCKABLE[key], v);
    }
    let lo = Infinity;
    let hi = -Infinity;
    for (let v = 0, n = this.bodyN * 3; v < n; v += 3) {
      const y = d[v + 1];
      if (y < lo) lo = y;
      if (y > hi) hi = y;
    }
    // A taller person is not wider in the same measure: breadths follow stature to the power
    // BREADTH, so weight goes up with about the square of height, as it does in people.
    // At the usual height of each sex the body keeps the model's own proportions.
    // Head and neck keep their own shape and are sized like the breadths: all the extra length
    // goes into trunk and legs.
    const own = (hi - lo) / 10; // the stature this sex and age comes with, m
    const norm = (USUAL_HEIGHT[0] + (USUAL_HEIGHT[1] - USUAL_HEIGHT[0]) * p.gender) / 100;
    const kw = 0.1 * (norm / own) * (p.height / 100 / norm) ** BREADTH;
    // the base of the neck: where the neck bones hand the skin over to the trunk
    const head = this.reg.head;
    const nk = this.reg.neck;
    let nb = 0;
    let n = 0;
    for (let v = 0; v < this.bodyN; v++)
      if (nk[v] > 0.3 && nk[v] < 0.7 && head[v] < 0.05) {
        nb += d[v * 3 + 1];
        n++;
      }
    nb = n ? nb / n : lo + (hi - lo) * 0.844;
    // One height map for every vertex, skin and helpers alike, so eyes, lashes, hair and joints
    // stay where the skin goes: heights stretch by ky up to the shoulders, by kw from the base of
    // the neck, and the stretch eases from one to the other over the shoulder girdle.
    const y0 = nb - NECK_EASE;
    const half = (nb - y0) / 2;
    const ky = (p.height / 100 - kw * (hi - nb + half)) / (y0 - lo + half);
    const atY0 = (y0 - lo) * ky;
    const atNb = atY0 + half * (ky + kw);
    this.k = kw;
    const P = this.P;
    const used = this.used;
    for (let i = 0; i < used.length; i++) {
      const v = used[i] * 3;
      const y = d[v + 1];
      P[v] = d[v] * kw;
      P[v + 1] = y <= y0 ? (y - lo) * ky : y >= nb ? atNb + (y - nb) * kw : atY0 + (y - y0) * ky + ((kw - ky) * (y - y0) * (y - y0)) / (4 * half);
      P[v + 2] = d[v + 2] * kw;
    }
  }

  /** mean of a bone's head (or tail) joint vertices, in metres */
  joint(bone: string, tail = false): V3 {
    const b = this.bones[this.boneId.get(bone)!];
    const list = tail ? b.t : b.h;
    let x = 0;
    let y = 0;
    let z = 0;
    for (const v of list) {
      x += this.P[v * 3];
      y += this.P[v * 3 + 1];
      z += this.P[v * 3 + 2];
    }
    return [x / list.length, y / list.length, z / list.length];
  }

  private at(v: number): V3 {
    return [this.P[v * 3], this.P[v * 3 + 1], this.P[v * 3 + 2]];
  }

  /** tape around the torso (arms left out) at height y, metres */
  girth(y: number) {
    return girthY(this.P, this.edges.torso, y, this.buf);
  }

  /** tape around a limb: the slice of `edges` by the plane through o, across the axis */
  private limbGirth(edges: Uint32Array, o: V3, axis: V3) {
    const n = norm(axis);
    const u = norm(cross(n, Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]));
    const v = cross(n, u);
    const count = slice(this.P, edges, o, n, u, v, this.buf);
    return count < 3 ? 0 : perimeter(hull(this.buf, count));
  }

  /** where the scanned levels sat between crotch and armpit (and above the neck's base) at the last full look */
  private levels: { chest: number; waist: number; hip: number; belly: number; neck: number } | null = null;

  /** `quick` reuses the levels of the last full pass instead of scanning for them (the solver's inner loop). */
  private landmarks(quick = false): Landmarks {
    const P = this.P;
    let crotchY = Infinity;
    for (const v of this.center) if (P[v * 3 + 1] < crotchY) crotchY = P[v * 3 + 1];
    let top = 0;
    for (let v = 0; v < this.bodyN; v++) if (P[v * 3 + 1] > top) top = P[v * 3 + 1];
    const armpitY = P[this.armpitV * 3 + 1];
    const T = armpitY - crotchY;
    const lv = quick ? this.levels : null;
    const scan = (lo: number, hi: number, steps: number, max: boolean): [number, number] => {
      let best = max ? -Infinity : Infinity;
      let at = lo;
      for (let i = 0; i <= steps; i++) {
        const y = lo + ((hi - lo) * i) / steps;
        const g = this.girth(y);
        if (g > 0 && (max ? g > best : g < best)) {
          best = g;
          at = y;
        }
      }
      return [at, best];
    };
    const chestY = lv ? crotchY + lv.chest * T : scan(armpitY - 0.15 * T, armpitY - 0.012 * T, 8, true)[0];
    const waistY = lv ? crotchY + lv.waist * T : scan(crotchY + 0.5 * T, crotchY + 0.74 * T, 10, false)[0];
    // hips: the level where the seat stands out most
    let hipY = crotchY + (lv ? lv.hip : 0.16) * T;
    if (!lv) {
      let back = Infinity;
      for (let i = 0; i <= 10; i++) {
        const y = crotchY + (0.04 + 0.026 * i) * T;
        const n = sliceY(P, this.edges.torso, y, this.buf);
        let z = Infinity;
        for (let k = 0; k < n; k++) z = Math.min(z, this.buf[k * 2 + 1]);
        if (z < back) {
          back = z;
          hipY = y;
        }
      }
    }
    const bellyY = lv ? crotchY + lv.belly * T : scan(crotchY + 0.3 * T, waistY, 6, true)[0];
    const shoulderJ = this.joint('upperarm01.L');
    const elbow = this.joint('lowerarm01.L');
    const wristJ = this.joint('wrist.L');
    const neckBase = this.joint('neck01');
    const headBase = this.joint('head');
    // the neck: the narrowest tape just above the shoulders, below the chin
    let neckY = neckBase[1] + (lv ? lv.neck : 0.01);
    if (!lv) {
      let best = Infinity;
      for (let i = 0; i <= 6; i++) {
        const y = neckBase[1] + 0.004 + i * 0.005;
        const g = girthY(P, this.edges.all, y, this.buf);
        if (g > 0 && g < best) {
          best = g;
          neckY = y;
        }
      }
    }
    // the shoulder point: on top of the shoulder, a little outside the joint
    const sx = shoulderJ[0] + 0.1 * len(sub(elbow, shoulderJ));
    let sy = shoulderJ[1];
    let sz = shoulderJ[2];
    for (let v = 0; v < this.bodyN; v++) {
      const x = P[v * 3];
      if (Math.abs(x - sx) < 0.012 && P[v * 3 + 1] > sy && this.reg.head[v] < 0.5) {
        sy = P[v * 3 + 1];
        sz = P[v * 3 + 2];
      }
    }
    const shL: V3 = [sx, sy, sz];
    const shR: V3 = [-sx, sy, sz];
    // where the hand begins, measured along the arm from the shoulder point
    const up = norm(sub(elbow, shoulderJ));
    const fore = norm(sub(wristJ, elbow));
    const upLen = len(sub(elbow, shoulderJ));
    const s0 = dot(sub(shL, shoulderJ), up);
    let ws = 0;
    for (const v of this.wristRing) ws += dot(sub(this.at(v), elbow), fore);
    const wristS = upLen - s0 + ws / Math.max(1, this.wristRing.length);
    // chest depth on the centre line
    let chestFrontZ = -Infinity;
    let chestBackZ = Infinity;
    for (const v of this.center) {
      const y = P[v * 3 + 1];
      if (Math.abs(y - chestY) > 0.05) continue;
      chestFrontZ = Math.max(chestFrontZ, P[v * 3 + 2]);
      chestBackZ = Math.min(chestBackZ, P[v * 3 + 2]);
    }
    if (!quick) this.levels = { chest: (chestY - crotchY) / T, waist: (waistY - crotchY) / T, hip: (hipY - crotchY) / T, belly: (bellyY - crotchY) / T, neck: neckY - neckBase[1] };
    return {
      top,
      crotchY,
      armpitY,
      chestY,
      waistY,
      bellyY,
      hipY,
      neckY,
      shL,
      shR,
      shoulderJ,
      elbow,
      wristJ,
      wristS,
      hipJ: this.joint('upperleg01.L'),
      knee: this.joint('lowerleg01.L'),
      ankle: this.joint('foot.L'),
      neckBase,
      headBase,
      chestFrontZ,
      chestBackZ,
    };
  }

  /** one measurement in cm, on the current shape */
  private measure(key: MeasureKey, L: Landmarks): number {
    const cm = 100;
    switch (key) {
      case 'chest':
        return this.girth(L.chestY) * cm;
      case 'waist':
        return this.girth(L.waistY) * cm;
      case 'hips':
        return this.girth(L.hipY) * cm;
      case 'shoulder':
        return 2 * L.shL[0] * cm;
      case 'neck':
        return girthY(this.P, this.edges.all, L.neckY, this.buf) * cm;
      case 'bicep': {
        const ax = sub(L.elbow, L.shoulderJ);
        return this.limbGirth(this.edges.armL, [L.shoulderJ[0] + ax[0] * 0.55, L.shoulderJ[1] + ax[1] * 0.55, L.shoulderJ[2] + ax[2] * 0.55], ax) * cm;
      }
      case 'wrist': {
        const ax = sub(L.wristJ, L.elbow);
        return this.limbGirth(this.edges.armL, [L.elbow[0] + ax[0] * 0.93, L.elbow[1] + ax[1] * 0.93, L.elbow[2] + ax[2] * 0.93], ax) * cm;
      }
      case 'upperArm':
        return len(sub(L.elbow, L.shL)) * cm;
      case 'lowerArm':
        return (L.wristS - dot(sub(L.elbow, L.shL), norm(sub(L.elbow, L.shoulderJ)))) * cm;
      case 'thigh':
        return girthY(this.P, this.edges.legL, L.crotchY - 0.03, this.buf) * cm;
      case 'knee':
        return girthY(this.P, this.edges.legL, L.knee[1], this.buf) * cm;
      case 'calf': {
        let best = 0;
        for (let i = 0; i <= 6; i++) best = Math.max(best, girthY(this.P, this.edges.legL, L.ankle[1] + (L.knee[1] - L.ankle[1]) * (0.5 + 0.06 * i), this.buf));
        return best * cm;
      }
      case 'ankle': {
        let best = Infinity;
        for (let i = 0; i <= 4; i++) {
          const g = girthY(this.P, this.edges.legL, L.ankle[1] + 0.015 + 0.012 * i, this.buf);
          if (g > 0) best = Math.min(best, g);
        }
        return best * cm;
      }
      case 'upperLeg':
        return (L.hipJ[1] - L.knee[1]) * cm;
      case 'lowerLeg':
        return L.knee[1] * cm;
      case 'torso':
        return (L.neckBase[1] - L.waistY) * cm;
      case 'waistToHip':
        return (L.waistY - L.hipY) * cm;
    }
  }

  /** body volume in litres */
  private volume(): number {
    const P = this.P;
    const t = this.btris;
    let s = 0;
    for (let i = 0; i < t.length; i += 3) {
      const a = t[i] * 3;
      const b = t[i + 1] * 3;
      const c = t[i + 2] * 3;
      s += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) + P[a + 1] * (P[b + 2] * P[c] - P[b] * P[c + 2]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]);
    }
    return (Math.abs(s) / 6) * 1000;
  }

  /** Shapes the body for these settings and measures it. */
  update(p: BodyParams): Measures {
    // drop solved values of measurements that are no longer pinned
    for (const key of MEASURE_KEYS) if (p.locks[key] === undefined) delete this.sol[key];
    let mass = p.weight;
    const solveLocks = (sweeps: number) => {
      const keys = MEASURE_KEYS.filter((k) => p.locks[k] !== undefined);
      if (!keys.length) return;
      for (let s = 0; s < sweeps; s++) {
        let worst = 0;
        // find the levels once per sweep; the probes below reuse them
        this.shape(p, mass);
        this.landmarks();
        for (const key of keys) {
          const goal = p.locks[key]!;
          this.shape(p, mass);
          const cur = this.measure(key, this.landmarks(true));
          const err = goal - cur;
          worst = Math.max(worst, Math.abs(err));
          if (Math.abs(err) < 0.05) continue;
          const x0 = this.sol[key] ?? 0;
          const h = x0 > 1.5 ? -0.3 : 0.3;
          this.sol[key] = x0 + h;
          this.shape(p, mass);
          const slope = (this.measure(key, this.landmarks(true)) - cur) / h;
          this.sol[key] = Math.abs(slope) < 1e-3 ? x0 : clamp(x0 + err / slope, -3, 3);
        }
        if (worst < 0.1) break;
      }
    };
    if (p.kg !== null) {
      // the mass slider that gives this weight (volume grows with it)
      for (let pass = 0; pass < 2; pass++) {
        let lo = MASS_MIN;
        let hi = MASS_MAX;
        for (let i = 0; i < 11; i++) {
          mass = (lo + hi) / 2;
          this.shape(p, mass);
          if (this.volume() * DENSITY < p.kg) lo = mass;
          else hi = mass;
        }
        mass = (lo + hi) / 2;
        solveLocks(pass ? 3 : 2);
        if (!Object.keys(p.locks).length) break;
      }
    } else solveLocks(3);
    this.mass = mass;
    this.shape(p, mass);
    const L = (this.lm = this.landmarks());
    const m = {} as Measures;
    for (const key of MEASURE_KEYS) m[key] = this.measure(key, L);
    m.height = p.height;
    m.kg = this.volume() * DENSITY;
    m.bmi = m.kg / (p.height / 100) ** 2;
    m.belly = this.girth(L.bellyY) * 100;
    m.inseam = L.crotchY * 100;
    m.arm = L.wristS * 100;
    m.waistHeight = L.waistY * 100;
    m.hipHeight = L.hipY * 100;
    m.crotchHeight = L.crotchY * 100;
    this.m = m;
    return m;
  }

  /** the weights in kg the mass slider can reach at these settings */
  kgRange(p: BodyParams): [number, number] {
    this.shape(p, MASS_MIN);
    // nobody healthy is lighter than this for their height, whatever the blend can draw
    const lo = Math.max(this.volume() * DENSITY, 14.5 * (p.height / 100) ** 2);
    this.shape(p, MASS_MAX);
    const hi = this.volume() * DENSITY;
    this.shape(p, this.mass);
    return [lo, hi];
  }

  /** Fits a proxy mesh (hair, eyes, shoes…) to the current body: out = 3 floats per proxy vertex, metres. */
  fit(px: Proxy, out: Float32Array) {
    const P = this.P;
    const s: number[] = [1, 1, 1];
    for (let k = 0; k < 3; k++) {
      const ref = px.scale[k];
      s[k] = ref ? Math.abs(P[ref[0] * 3 + k] - P[ref[1] * 3 + k]) / ref[2] : this.k;
    }
    for (let i = 0; i < px.count; i++) {
      const o = i * 3;
      const a = px.refs[o] * 3;
      const b = px.refs[o + 1] * 3;
      const c = px.refs[o + 2] * 3;
      const wa = px.weights[o];
      const wb = px.weights[o + 1];
      const wc = px.weights[o + 2];
      out[o] = P[a] * wa + P[b] * wb + P[c] * wc + px.offsets[o] * s[0];
      out[o + 1] = P[a + 1] * wa + P[b + 1] * wb + P[c + 1] * wc + px.offsets[o + 1] * s[1];
      out[o + 2] = P[a + 2] * wa + P[b + 2] * wb + P[c + 2] * wc + px.offsets[o + 2] * s[2];
    }
  }
}

export function proxyOf(meta: ProxyMeta, a: Pack['a'], prefix = ''): Proxy {
  return {
    ...meta,
    refs: a[`${prefix}refs`] as Uint16Array,
    weights: a[`${prefix}weights`] as Float32Array,
    offsets: a[`${prefix}offsets`] as Float32Array,
    rv: a[`${prefix}rv`] as Uint16Array,
    uv: a[`${prefix}uv`] as Float32Array,
    tris: a[`${prefix}tris`] as Uint16Array,
    hide: a[`${prefix}hide`] as Uint16Array | undefined,
  };
}

export async function loadProxy(url: string): Promise<Proxy> {
  const p = await loadPack<ProxyMeta>(url);
  return proxyOf(p.meta, p.a);
}

export const DEFAULT_BODY: BodyParams = {
  gender: 1,
  age: 30,
  muscle: 0.5,
  weight: 0.5,
  kg: null,
  height: 178,
  african: 0,
  asian: 0,
  caucasian: 1,
  cup: 0.5,
  firmness: 0.5,
  mods: {},
  locks: {},
};
