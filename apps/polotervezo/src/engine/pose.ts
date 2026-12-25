/** Poses: the body's skeleton turned joint by joint, and linear blend skinning for everything it carries. */
import { cross, norm, sub, type V3 } from './geom';
import type { Human } from './human';

export const POSES = ['stand', 'apose', 'armsUp', 'reach', 'bend', 'squat', 'sit', 'walk'] as const;
export type PoseId = (typeof POSES)[number];

/** What a pose does to clothes: how far arms are raised (0 – 1) and how far spine, hips and knees bend (degrees). */
export interface PoseInfo {
  armRaise: number;
  spine: number;
  hip: number;
  knee: number;
  /** how much of the pose sits on something: 1 on the stool, 0 standing, between the two on the way */
  seated: number;
  /** seat height in metres when the pose sits on something, else 0 */
  seat: number;
  seatAt: [number, number];
}

/** A pose as data: one turn per bone (a quaternion, x y z w) and what the pose does to clothes. */
export interface PoseState {
  q: Float32Array;
  info: PoseInfo;
}

type M3 = number[]; // row-major 3 × 3

const I3: M3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function axisAngle(a: V3, deg: number): M3 {
  const [x, y, z] = norm(a);
  const t = (deg * Math.PI) / 180;
  const c = Math.cos(t);
  const s = Math.sin(t);
  const k = 1 - c;
  return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k];
}
function mul3(a: M3, b: M3): M3 {
  const o = new Array<number>(9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
  return o;
}

function toQuat(m: M3, out: Float32Array, o: number) {
  const tr = m[0] + m[4] + m[8];
  let x: number;
  let y: number;
  let z: number;
  let w: number;
  if (tr > 0) {
    const s = Math.sqrt(tr + 1) * 2;
    w = s / 4;
    x = (m[7] - m[5]) / s;
    y = (m[2] - m[6]) / s;
    z = (m[3] - m[1]) / s;
  } else if (m[0] > m[4] && m[0] > m[8]) {
    const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2;
    w = (m[7] - m[5]) / s;
    x = s / 4;
    y = (m[1] + m[3]) / s;
    z = (m[2] + m[6]) / s;
  } else if (m[4] > m[8]) {
    const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2;
    w = (m[2] - m[6]) / s;
    x = (m[1] + m[3]) / s;
    y = s / 4;
    z = (m[5] + m[7]) / s;
  } else {
    const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2;
    w = (m[3] - m[1]) / s;
    x = (m[2] + m[6]) / s;
    y = (m[5] + m[7]) / s;
    z = s / 4;
  }
  out[o] = x;
  out[o + 1] = y;
  out[o + 2] = z;
  out[o + 3] = w;
}
/** the turn a share `t` of the way from one quaternion to another, the short way round */
function slerp(a: Float32Array, b: Float32Array, o: number, t: number, out: Float32Array) {
  let bx = b[o];
  let by = b[o + 1];
  let bz = b[o + 2];
  let bw = b[o + 3];
  let d = a[o] * bx + a[o + 1] * by + a[o + 2] * bz + a[o + 3] * bw;
  if (d < 0) {
    d = -d;
    bx = -bx;
    by = -by;
    bz = -bz;
    bw = -bw;
  }
  let ka = 1 - t;
  let kb = t;
  if (d < 0.9995) {
    const th = Math.acos(d);
    const sn = Math.sin(th);
    ka = Math.sin((1 - t) * th) / sn;
    kb = Math.sin(t * th) / sn;
  }
  const x = a[o] * ka + bx * kb;
  const y = a[o + 1] * ka + by * kb;
  const z = a[o + 2] * ka + bz * kb;
  const w = a[o + 3] * ka + bw * kb;
  const l = Math.hypot(x, y, z, w) || 1;
  out[o] = x / l;
  out[o + 1] = y / l;
  out[o + 2] = z / l;
  out[o + 3] = w / l;
}

const X: V3 = [1, 0, 0];
const Y: V3 = [0, 1, 0];
const Z: V3 = [0, 0, 1];

export class Skeleton {
  private order: number[] = [];
  /** 3 × 4 world matrix of each bone, row-major */
  mats: Float32Array;
  info: PoseInfo = { armRaise: 0, spine: 0, hip: 0, knee: 0, seated: 0, seat: 0, seatAt: [0, 0] };
  private tmp: Float32Array;
  /** the pose that is set now */
  private now: PoseState;

  private h: Human;

  constructor(h: Human) {
    this.h = h;
    const n = h.bones.length;
    this.mats = new Float32Array(n * 12);
    const done = new Uint8Array(n);
    const visit = (i: number) => {
      if (done[i]) return;
      const p = h.bones[i].p;
      if (p >= 0) visit(p);
      done[i] = 1;
      this.order.push(i);
    };
    for (let i = 0; i < n; i++) visit(i);
    this.tmp = new Float32Array(h.bodyN * 3);
    const q = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) q[i * 4 + 3] = 1;
    this.now = { q, info: this.info };
  }

  /** Sets the pose for the body as it is shaped now, feet on the floor. */
  pose(id: PoseId) {
    this.set(this.local(id));
  }
  /** a copy of the pose that is set now, to start a move from */
  state(): PoseState {
    return { q: this.now.q.slice(), info: { ...this.now.info } };
  }
  /** Sets the pose a share `t` of the way from one pose to another: every joint turns the short way. */
  mix(a: PoseState, b: PoseState, t: number) {
    const q = new Float32Array(a.q.length);
    for (let o = 0; o < q.length; o += 4) slerp(a.q, b.q, o, t, q);
    const k = (x: number, y: number) => x + (y - x) * t;
    this.set({
      q,
      info: { armRaise: k(a.info.armRaise, b.info.armRaise), spine: k(a.info.spine, b.info.spine), hip: k(a.info.hip, b.info.hip), knee: k(a.info.knee, b.info.knee), seated: k(a.info.seated, b.info.seated), seat: 0, seatAt: [0, 0] },
    });
  }

  /** the turn of every joint in a pose, for the body as it is shaped now */
  private local(id: PoseId): PoseState {
    const h = this.h;
    const L = h.lm;
    const R = new Map<number, M3>();
    const rot = (bone: string, axis: V3, deg: number) => {
      const i = h.boneId.get(bone);
      if (i === undefined) return;
      R.set(i, mul3(axisAngle(axis, deg), R.get(i) ?? I3));
    };
    const both = (stem: string, axis: V3, deg: number) => {
      rot(`${stem}.L`, axis, deg);
      rot(`${stem}.R`, [axis[0], -axis[1], -axis[2]], deg);
    };
    const up = norm(sub(L.elbow, L.shoulderJ));
    const fore = norm(sub(L.wristJ, L.elbow));
    const elbowAxis = norm(cross(up, fore));
    const restElbow = (Math.acos(Math.min(1, up[0] * fore[0] + up[1] * fore[1] + up[2] * fore[2])) * 180) / Math.PI;
    /** angle of the upper arm from straight down, at rest */
    const restArm = (Math.atan2(up[0], -up[1]) * 180) / Math.PI;
    const armLen = Math.hypot(L.elbow[0] - L.shoulderJ[0], L.elbow[1] - L.shoulderJ[1]) + Math.hypot(L.wristJ[0] - L.elbow[0], L.wristJ[1] - L.elbow[1]);
    // arms hang beside the body, clear of the hips
    const hipHalf = Math.max(h.girth(L.hipY), h.girth(L.waistY), h.girth(L.bellyY)) / Math.PI / 2 + 0.035;
    const hang = Math.max(9, (Math.asin(Math.min(0.8, Math.max(0, (hipHalf + 0.07 - L.shoulderJ[0]) / armLen))) * 180) / Math.PI);
    const armsDown = (angle: number, elbow: number) => {
      both('upperarm01', Z, -(restArm - angle));
      both('lowerarm01', elbowAxis, elbow - restElbow);
    };
    const TWIST = -25;
    const info: PoseInfo = { armRaise: 0, spine: 0, hip: 0, knee: 0, seated: 0, seat: 0, seatAt: [0, 0] };
    const stance = (deg: number) => {
      both('upperleg01', Z, -deg);
      both('foot', Z, deg);
    };
    switch (id) {
      case 'apose':
        break;
      case 'stand':
        armsDown(hang, 16);
        stance(3.5);
        break;
      case 'armsUp':
        // a stretch, not a salute: the arms turn outward as they go up, the elbows stay soft and
        // point out, the hands end above the head, one a little higher than the other
        both('upperarm01', up, TWIST);
        both('clavicle', Z, 22);
        rot('upperarm01.L', Z, 118);
        rot('upperarm01.R', Z, -112);
        both('upperarm01', X, -10);
        rot('lowerarm01.L', elbowAxis, 34 - restElbow);
        rot('lowerarm01.R', [elbowAxis[0], -elbowAxis[1], -elbowAxis[2]], 46 - restElbow);
        rot('spine03', X, -4);
        rot('neck01', X, -6);
        stance(3.5);
        info.armRaise = 1;
        break;
      case 'reach':
        both('upperarm01', Z, -(restArm - 12));
        both('upperarm01', X, -82);
        both('lowerarm01', elbowAxis, 14 - restElbow);
        stance(3.5);
        info.armRaise = 0.42;
        break;
      case 'bend':
        rot('spine05', X, 26);
        rot('spine04', X, 8);
        rot('spine03', X, 14);
        rot('spine02', X, 14);
        rot('spine01', X, 6);
        rot('neck01', X, -14);
        both('upperarm01', Z, -(restArm - 10));
        both('upperarm01', X, -62);
        both('lowerarm01', elbowAxis, 10 - restElbow);
        stance(3.5);
        info.spine = 68;
        info.armRaise = 0.12;
        break;
      case 'squat':
        rot('root', X, 30);
        both('upperleg01', X, -116);
        both('upperleg01', Z, 7);
        both('lowerleg01', X, 126);
        both('foot', X, -40);
        rot('spine03', X, -6);
        rot('neck01', X, -12);
        both('upperarm01', Z, -(restArm - 14));
        both('upperarm01', X, -78);
        both('lowerarm01', elbowAxis, 18 - restElbow);
        info.hip = 116;
        info.knee = 126;
        info.spine = 22;
        info.armRaise = 0.3;
        break;
      case 'sit':
        rot('root', X, 4);
        both('upperleg01', X, -88);
        both('upperleg01', Z, 3);
        both('lowerleg01', X, 86);
        both('foot', X, -2);
        both('upperarm01', Z, -(restArm - 14));
        both('upperarm01', X, -26);
        both('lowerarm01', elbowAxis, 62 - restElbow);
        info.hip = 88;
        info.knee = 86;
        info.seated = 1;
        break;
      case 'walk':
        stance(4.5);
        rot('upperleg01.L', X, -26);
        rot('lowerleg01.L', X, 10);
        rot('foot.L', X, 16);
        rot('upperleg01.R', X, 14);
        rot('lowerleg01.R', X, 22);
        rot('foot.R', X, -14);
        armsDown(hang, 22);
        rot('upperarm01.L', X, 20);
        rot('upperarm01.R', X, -24);
        rot('spine02', Y, 6);
        info.hip = 20;
        info.knee = 12;
        break;
    }

    const q = new Float32Array(h.bones.length * 4);
    for (let i = 0; i < h.bones.length; i++) toQuat(R.get(i) ?? I3, q, i * 4);
    return { q, info };
  }

  private set(s: PoseState) {
    const h = this.h;
    const info: PoseInfo = { ...s.info, seat: 0, seatAt: [0, 0] };
    this.now = { q: s.q, info: { ...info } };
    // world matrices: parent ∘ (rotation about the bone's own head)
    const m = this.mats;
    const r = new Array<number>(9);
    for (const i of this.order) {
      const b = h.bones[i];
      const qx = s.q[i * 4];
      const qy = s.q[i * 4 + 1];
      const qz = s.q[i * 4 + 2];
      const qw = s.q[i * 4 + 3];
      r[0] = 1 - 2 * (qy * qy + qz * qz);
      r[1] = 2 * (qx * qy - qz * qw);
      r[2] = 2 * (qx * qz + qy * qw);
      r[3] = 2 * (qx * qy + qz * qw);
      r[4] = 1 - 2 * (qx * qx + qz * qz);
      r[5] = 2 * (qy * qz - qx * qw);
      r[6] = 2 * (qx * qz - qy * qw);
      r[7] = 2 * (qy * qz + qx * qw);
      r[8] = 1 - 2 * (qx * qx + qy * qy);
      const hd = h.joint(b.n);
      const t: V3 = [hd[0] - (r[0] * hd[0] + r[1] * hd[1] + r[2] * hd[2]), hd[1] - (r[3] * hd[0] + r[4] * hd[1] + r[5] * hd[2]), hd[2] - (r[6] * hd[0] + r[7] * hd[1] + r[8] * hd[2])];
      const o = i * 12;
      if (b.p < 0) {
        for (let k = 0; k < 3; k++) {
          m[o + k * 4] = r[k * 3];
          m[o + k * 4 + 1] = r[k * 3 + 1];
          m[o + k * 4 + 2] = r[k * 3 + 2];
          m[o + k * 4 + 3] = t[k];
        }
      } else {
        const p = b.p * 12;
        for (let k = 0; k < 3; k++) {
          const a = m[p + k * 4];
          const bb = m[p + k * 4 + 1];
          const c = m[p + k * 4 + 2];
          m[o + k * 4] = a * r[0] + bb * r[3] + c * r[6];
          m[o + k * 4 + 1] = a * r[1] + bb * r[4] + c * r[7];
          m[o + k * 4 + 2] = a * r[2] + bb * r[5] + c * r[8];
          m[o + k * 4 + 3] = a * t[0] + bb * t[1] + c * t[2] + m[p + k * 4 + 3];
        }
      }
    }

    // stand it on the floor, over where the feet were
    this.skinBody(h.P, this.tmp);
    let lo = Infinity;
    for (let v = 0, n = h.bodyN * 3; v < n; v += 3) if (this.tmp[v + 1] < lo) lo = this.tmp[v + 1];
    let dx = 0;
    let dz = 0;
    for (const side of ['L', 'R']) {
      const i = h.boneId.get(`foot.${side}`)!;
      const rest = h.joint(`foot.${side}`);
      const now = this.point(i, rest);
      dx += (rest[0] - now[0]) / 2;
      dz += (rest[2] - now[2]) / 2;
    }
    for (let i = 0; i < h.bones.length; i++) {
      m[i * 12 + 3] += dx;
      m[i * 12 + 7] -= lo;
      m[i * 12 + 11] += dz;
    }
    if (info.seated > 0.999) {
      // the seat sits under the thighs, behind the knees
      const root = this.point(h.boneId.get('root')!, h.joint('root'));
      const knee = this.point(h.boneId.get('lowerleg01.L')!, h.joint('lowerleg01.L'));
      const thigh = h.m.thigh / 100 / Math.PI / 2;
      info.seat = Math.max(0.2, knee[1] - thigh * 0.95);
      info.seatAt = [0, (root[2] + knee[2]) / 2 - 0.06];
    }
    this.info = info;
  }

  /** a rest-space point carried by one bone */
  point(bone: number, p: V3): V3 {
    const m = this.mats;
    const o = bone * 12;
    return [m[o] * p[0] + m[o + 1] * p[1] + m[o + 2] * p[2] + m[o + 3], m[o + 4] * p[0] + m[o + 5] * p[1] + m[o + 6] * p[2] + m[o + 7], m[o + 8] * p[0] + m[o + 9] * p[1] + m[o + 10] * p[2] + m[o + 11]];
  }

  /** Skins the first bodyN vertices of `src` (3 floats each, body order). */
  skinBody(src: Float32Array, out: Float32Array) {
    const n = this.h.bodyN;
    for (let v = 0; v < n; v++) this.skinOne(src, v * 3, v, out, v * 3);
  }

  /** Skins vertices that each follow a body vertex: src[i] moves with body vertex follow[i]. */
  skinLike(src: Float32Array, follow: Uint32Array, out: Float32Array) {
    for (let i = 0; i < follow.length; i++) this.skinOne(src, i * 3, follow[i], out, i * 3);
  }

  private skinOne(src: Float32Array, s: number, bodyVert: number, out: Float32Array, o: number) {
    const m = this.mats;
    const sb = this.h.skinBones;
    const sw = this.h.skinWeights;
    const x = src[s];
    const y = src[s + 1];
    const z = src[s + 2];
    let ox = 0;
    let oy = 0;
    let oz = 0;
    for (let j = 0; j < 4; j++) {
      const w = sw[bodyVert * 4 + j];
      if (!w) continue;
      const b = sb[bodyVert * 4 + j] * 12;
      const k = w / 255;
      ox += (m[b] * x + m[b + 1] * y + m[b + 2] * z + m[b + 3]) * k;
      oy += (m[b + 4] * x + m[b + 5] * y + m[b + 6] * z + m[b + 7]) * k;
      oz += (m[b + 8] * x + m[b + 9] * y + m[b + 10] * z + m[b + 11]) * k;
    }
    out[o] = ox;
    out[o + 1] = oy;
    out[o + 2] = oz;
  }

  /** Moves a whole mesh with one bone (hair with the head, a shoe with its foot). */
  rigid(bone: string, src: Float32Array, out: Float32Array, from = 0, to = src.length / 3) {
    const m = this.mats;
    const b = this.h.boneId.get(bone)! * 12;
    for (let i = from; i < to; i++) {
      const o = i * 3;
      const x = src[o];
      const y = src[o + 1];
      const z = src[o + 2];
      out[o] = m[b] * x + m[b + 1] * y + m[b + 2] * z + m[b + 3];
      out[o + 1] = m[b + 4] * x + m[b + 5] * y + m[b + 6] * z + m[b + 7];
      out[o + 2] = m[b + 8] * x + m[b + 9] * y + m[b + 10] * z + m[b + 11];
    }
  }
}

/** Smooth vertex normals for an indexed triangle list. */
export function normals(pos: Float32Array, tris: ArrayLike<number>, out: Float32Array) {
  out.fill(0);
  for (let i = 0; i < tris.length; i += 3) {
    const a = tris[i] * 3;
    const b = tris[i + 1] * 3;
    const c = tris[i + 2] * 3;
    const ux = pos[b] - pos[a];
    const uy = pos[b + 1] - pos[a + 1];
    const uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a];
    const vy = pos[c + 1] - pos[a + 1];
    const vz = pos[c + 2] - pos[a + 2];
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    out[a] += nx;
    out[a + 1] += ny;
    out[a + 2] += nz;
    out[b] += nx;
    out[b + 1] += ny;
    out[b + 2] += nz;
    out[c] += nx;
    out[c + 1] += ny;
    out[c + 2] += nz;
  }
  for (let i = 0; i < out.length; i += 3) {
    const l = Math.hypot(out[i], out[i + 1], out[i + 2]) || 1;
    out[i] /= l;
    out[i + 1] /= l;
    out[i + 2] /= l;
  }
}
