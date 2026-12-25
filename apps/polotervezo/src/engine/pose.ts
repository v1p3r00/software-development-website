/** Poses: the body's skeleton turned joint by joint, and linear blend skinning for everything it carries. */
import { add, clamp, cross, dot, norm, sub, type V3 } from './geom';
import type { Human } from './human';
import { REF, REF_BONES, REF_DIR, type RefBone } from './poses.data';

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

type Q = [number, number, number, number]; // x y z w

const X: V3 = [1, 0, 0];
const Y: V3 = [0, 1, 0];
const Z: V3 = [0, 0, 1];
const DOWN: V3 = [0, -1, 0];
const ONE: Q = [0, 0, 0, 1];

const qmul = (a: Q, b: Q): Q => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];
const qinv = (q: Q): Q => [-q[0], -q[1], -q[2], q[3]];
const qaxis = (a: V3, deg: number): Q => {
  const [x, y, z] = norm(a);
  const t = (deg * Math.PI) / 360;
  const sn = Math.sin(t);
  return [x * sn, y * sn, z * sn, Math.cos(t)];
};
const qrot = (q: Q, v: V3): V3 => {
  const [x, y, z, w] = q;
  const tx = 2 * (y * v[2] - z * v[1]);
  const ty = 2 * (z * v[0] - x * v[2]);
  const tz = 2 * (x * v[1] - y * v[0]);
  return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx];
};
/** the shortest turn that takes direction `a` to direction `b` */
const qarc = (a: V3, b: V3): Q => {
  const d = dot(a, b);
  if (d < -0.999999) return qaxis(Math.abs(a[0]) < 0.9 ? cross(a, X) : cross(a, Y), 180);
  const c = cross(a, b);
  const l = Math.hypot(c[0], c[1], c[2], 1 + d);
  return [c[0] / l, c[1] / l, c[2] / l, (1 + d) / l];
};
const qmix = (a: Q, b: Q, t: number): Q => {
  const o = new Float32Array(4);
  slerp(Float32Array.from(a), Float32Array.from(b), 0, t, o);
  return [o[0], o[1], o[2], o[3]];
};
/** the same turn seen in a mirror (x → -x) */
const qflip = (q: Q): Q => [q[0], -q[1], -q[2], q[3]];
const deg = (rad: number) => (rad * 180) / Math.PI;
const between = (a: V3, b: V3) => deg(Math.acos(clamp(dot(a, b), -1, 1)));

/* --------------------------------------------------------------------------------- the reference figure
 * A pose is first written for the skeleton of the recordings (REF_BONES): one turn per bone, in the
 * world, counted from a rest pose with the arms straight out and the palms down. The standing,
 * walking and sitting poses are frames of real recordings. The others start from the recorded
 * standing posture and turn joints by the angles people reach in those moves.
 */
type Fig = Record<RefBone, Q>;
type Side = 'Left' | 'Right';
const SIDES: Side[] = ['Left', 'Right'];
const KIDS: Partial<Record<RefBone, RefBone[]>> = {
  Hips: ['Spine', 'LeftUpLeg', 'RightUpLeg'],
  Spine: ['Spine1'],
  Spine1: ['Spine2'],
  Spine2: ['Neck', 'LeftShoulder', 'RightShoulder'],
  Neck: ['Head'],
  LeftShoulder: ['LeftArm'],
  LeftArm: ['LeftForeArm'],
  LeftForeArm: ['LeftHand'],
  RightShoulder: ['RightArm'],
  RightArm: ['RightForeArm'],
  RightForeArm: ['RightHand'],
  LeftUpLeg: ['LeftLeg'],
  LeftLeg: ['LeftFoot'],
  RightUpLeg: ['RightLeg'],
  RightLeg: ['RightFoot'],
};
const figOf = (rot: number[]): Fig => {
  const f = {} as Fig;
  REF_BONES.forEach((b, i) => (f[b] = [rot[i * 4], rot[i * 4 + 1], rot[i * 4 + 2], rot[i * 4 + 3]]));
  return f;
};
/** turns bones in the world, each about its own joint */
const turn = (f: Fig, bones: RefBone[], axis: V3, d: number) => {
  const q = qaxis(axis, d);
  for (const b of bones) f[b] = qmul(q, f[b]);
};
/** turns a bone and everything that hangs on it */
const swing = (f: Fig, bone: RefBone, axis: V3, d: number) => {
  turn(f, [bone], axis, d);
  for (const k of KIDS[bone] ?? []) swing(f, k, axis, d);
};
/** the arm bones of one side */
const armOf = (s: Side): RefBone[] => [`${s}Arm`, `${s}ForeArm`, `${s}Hand`];

interface ArmPose {
  /** how far the upper arm is lifted from hanging, degrees */
  lift: number;
  /** the plane it is lifted in: 0 out to the side, 90 straight forward */
  plane: number;
  /** turn about its own length: + turns the thumb outward */
  twist: number;
  elbow: number;
  /** the shoulder girdle: shrug up and reach forward, degrees */
  shrug?: number;
  forward?: number;
  /** hand bent back (+) or to the palm (-) */
  wrist?: number;
}
/**
 * Sets one arm from joint angles. `frame` is the turn of what the angles are counted from: the chest
 * for a reach, the world for arms held level whatever the trunk does.
 */
function setArm(f: Fig, s: Side, a: ArmPose, frame: Q, chest: Q) {
  const m = (q: Q) => (s === 'Left' ? q : qflip(q));
  const girdle = qmul(qaxis(Y, -(a.forward ?? 0)), qaxis(Z, a.shrug ?? 0));
  const ph = (a.plane * Math.PI) / 180;
  // hanging with the palm to the thigh, turned about its length, then lifted in its plane
  const upper = qmul(qaxis([-Math.sin(ph), 0, Math.cos(ph)], a.lift), qmul(qaxis(Y, a.twist), qaxis(Z, -90)));
  const fore = qmul(upper, qaxis(Y, -a.elbow));
  const hand = qmul(fore, qaxis(Z, a.wrist ?? 0));
  f[`${s}Shoulder`] = qmul(chest, m(girdle));
  f[`${s}Arm`] = qmul(frame, m(upper));
  f[`${s}ForeArm`] = qmul(frame, m(fore));
  f[`${s}Hand`] = qmul(frame, m(hand));
}

/** The pose as turns of the reference skeleton. `hang` is how far the arms must stay out to clear the hips, degrees. */
function figure(id: Exclude<PoseId, 'apose'>, hang: number): Fig {
  const f = figOf(id === 'walk' ? REF.walk : id === 'sit' ? REF.sit : REF.stand);
  if (id !== 'walk' && id !== 'sit') plumb(f);
  const chest = () => f.Spine2;
  switch (id) {
    case 'armsUp':
      // a stretch: the arms go up and a little out and forward, in the plane the shoulder blades
      // lie in, and the blades turn up with them. The back arches a little, the elbows stay soft
      // and one hand ends higher than the other
      swing(f, 'Spine1', X, -3);
      swing(f, 'Spine2', X, -4);
      turn(f, ['Neck', 'Head'], X, -4);
      setArm(f, 'Left', { lift: 154, plane: 40, twist: 20, elbow: 30, shrug: 20, wrist: 8 }, chest(), chest());
      setArm(f, 'Right', { lift: 148, plane: 36, twist: 16, elbow: 40, shrug: 18, wrist: 8 }, chest(), chest());
      break;
    case 'reach':
      // both hands to something at shoulder height: the shoulders come forward with the arms
      swing(f, 'Spine', X, 3);
      swing(f, 'Spine2', X, 3);
      turn(f, ['Neck', 'Head'], X, -4);
      for (const s of SIDES) setArm(f, s, { lift: 80, plane: 80, twist: 26, elbow: 22, forward: 14, shrug: 4 }, chest(), chest());
      break;
    case 'bend': {
      // a hip hinge: the pelvis tips forward and goes back over the heels, the knees stay soft,
      // the back rounds a little and the arms hang to the floor
      const arms = SIDES.flatMap(armOf).map((b) => [b, f[b]] as const);
      const legs: RefBone[] = ['LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot'];
      const kept = legs.map((b) => [b, f[b]] as const);
      swing(f, 'Hips', X, 52);
      swing(f, 'Spine', X, 9);
      swing(f, 'Spine1', X, 9);
      swing(f, 'Spine2', X, 8);
      turn(f, ['Neck'], X, -10);
      turn(f, ['Head'], X, -22);
      for (const [b, q] of kept) f[b] = q;
      turn(f, ['LeftUpLeg', 'RightUpLeg'], X, -15);
      turn(f, ['LeftLeg', 'RightLeg'], X, -3);
      // the arms hang from the shoulders, a little in front of the knees and closer together than at the hips
      for (const [b, q] of arms) f[b] = qmul(qaxis(Z, b.startsWith('Left') ? -5 : 5), qmul(qaxis(X, -6), q));
      for (const s of SIDES) f[`${s}Shoulder`] = qmul(chest(), s === 'Left' ? qaxis(Y, -10) : qaxis(Y, 10));
      break;
    }
    case 'squat': {
      // a deep squat with the heels down: knees out over the toes, shins well forward, the trunk
      // leaning to keep the weight over the feet, arms held out level for balance
      const out = 17;
      const stood = { ...f };
      swing(f, 'Hips', X, 34);
      swing(f, 'Spine1', X, 4);
      turn(f, ['Neck'], X, -12);
      turn(f, ['Head'], X, -26);
      for (const s of SIDES) {
        const k = s === 'Left' ? 1 : -1;
        f[`${s}UpLeg`] = qmul(qaxis(Y, k * out), qmul(qaxis(X, -97), stood[`${s}UpLeg`]));
        f[`${s}Leg`] = qmul(qaxis(Y, k * out), qmul(qaxis(X, 33), stood[`${s}Leg`]));
        f[`${s}Foot`] = qmul(qaxis(Y, k * out), stood[`${s}Foot`]);
        setArm(f, s, { lift: 80, plane: 84, twist: 30, elbow: 16, forward: 10 }, ONE, chest());
      }
      break;
    }
    default:
      break;
  }
  // hanging arms stay clear of the hips, however wide those are
  for (const s of id === 'bend' ? [] : SIDES) {
    const k = s === 'Left' ? 1 : -1;
    const out = (b: RefBone) => {
      const d = qrot(f[b], REF_DIR[b]!);
      return d[1] < -0.5 ? deg(Math.atan2(k * d[0], -d[1])) : 90;
    };
    const up = out(`${s}Arm`);
    if (up < hang) turn(f, armOf(s), Z, k * (hang - up));
    const low = out(`${s}ForeArm`);
    if (low < hang * 0.7) turn(f, [`${s}ForeArm`, `${s}Hand`], Z, k * (hang * 0.7 - low));
  }
  return f;
}
/**
 * The recorded standing frame keeps the knees bent and the trunk tipped forward more than a person
 * at ease does: the capture's own rest pose is not a true upright. These degrees bring it to the
 * plumb line of a relaxed stance, seen from the side: ear over shoulder joint over hip joint, the
 * knee just behind that line and the ankle a little behind the knee.
 */
const STANCE = { shin: 11, back: 7, chest: 2, neck: 2, head: 3, fore: 12 };
function plumb(f: Fig) {
  // the shins come up under the knees (the feet stay flat: every bone's turn is given in the world)
  turn(f, ['LeftLeg', 'RightLeg'], X, -STANCE.shin);
  // the trunk straightens from the waist up, the head ends level
  swing(f, 'Spine', X, -STANCE.back);
  swing(f, 'Spine2', X, -STANCE.chest);
  swing(f, 'Neck', X, -STANCE.neck);
  turn(f, ['Head'], X, -STANCE.head);
  // the elbows keep a soft bend only: the hands hang beside the thighs, not in front of them
  turn(f, ['LeftForeArm', 'LeftHand', 'RightForeArm', 'RightHand'], X, STANCE.fore);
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
    const n = h.bones.length;
    const q = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) q[i * 4 + 3] = 1;
    const info: PoseInfo = { armRaise: 0, spine: 0, hip: 0, knee: 0, seated: 0, seat: 0, seatAt: [0, 0] };
    if (id === 'apose') return { q, info };

    // arms hang beside the body, clear of the hips
    const armLen = Math.hypot(L.elbow[0] - L.shoulderJ[0], L.elbow[1] - L.shoulderJ[1]) + Math.hypot(L.wristJ[0] - L.elbow[0], L.wristJ[1] - L.elbow[1]);
    const hipHalf = Math.max(h.girth(L.hipY), h.girth(L.waistY), h.girth(L.bellyY)) / Math.PI / 2 + 0.035;
    const hang = Math.max(7, deg(Math.asin(Math.min(0.8, Math.max(0, (hipHalf + 0.06 - L.shoulderJ[0]) / armLen)))));
    const fig = figure(id, hang);

    // our own bones at rest: where each limb points, to line it up with the recording's rest pose
    const J = (bone: string) => h.joint(bone);
    const from = (a: string, b: string) => norm(sub(J(b), J(a)));
    const lined = {} as Record<RefBone, Q>;
    const rest = {} as Record<RefBone, V3>;
    for (const s of SIDES) {
      const e = s === 'Left' ? 'L' : 'R';
      // each bone is first carried by the one above it, then turned the rest of the way: no twist is added
      const chain = (bones: RefBone[], joints: string[]) => {
        let carry: Q = ONE;
        bones.forEach((b, i) => {
          rest[b] = from(joints[i], joints[i + 1]);
          carry = qmul(qarc(qrot(carry, rest[b]), REF_DIR[b]!), carry);
          lined[b] = carry;
        });
      };
      chain([`${s}Arm`, `${s}ForeArm`, `${s}Hand`], [`upperarm01.${e}`, `lowerarm01.${e}`, `wrist.${e}`, `finger3-1.${e}`]);
      chain([`${s}UpLeg`, `${s}Leg`], [`upperleg01.${e}`, `lowerleg01.${e}`, `foot.${e}`]);
    }
    const W = (b: RefBone): Q => (lined[b] ? qmul(fig[b], lined[b]) : fig[b]);
    /** the world turn of one of our bones, or null when it just follows its parent */
    const want = (name: string): Q | null => {
      const dotAt = name.lastIndexOf('.');
      const stem = dotAt < 0 ? name : name.slice(0, dotAt);
      const s: Side = name.endsWith('.R') ? 'Right' : 'Left';
      switch (stem) {
        case 'root':
          return W('Hips');
        // the recording has three joints in the back and one in the neck: ours share their bends
        case 'spine05':
          return qmix(W('Hips'), W('Spine'), 0.5);
        case 'spine04':
          return W('Spine');
        case 'spine03':
          return W('Spine1');
        case 'spine02':
          return qmix(W('Spine1'), W('Spine2'), 0.5);
        case 'spine01':
          return W('Spine2');
        case 'neck01':
          return qmix(W('Spine2'), W('Neck'), 0.5);
        case 'neck02':
          return W('Neck');
        case 'neck03':
          return qmix(W('Neck'), W('Head'), 0.5);
        case 'head':
          return W('Head');
        case 'clavicle':
          return W(`${s}Shoulder`);
        case 'upperarm01':
          return W(`${s}Arm`);
        case 'lowerarm01':
          return W(`${s}ForeArm`);
        case 'wrist':
          return W(`${s}Hand`);
        case 'upperleg01':
          return W(`${s}UpLeg`);
        case 'lowerleg01':
          return W(`${s}Leg`);
        case 'foot':
          return W(`${s}Foot`);
        default:
          return null;
      }
    };
    // both feet reach the floor. Our legs are not the recorded person's, so in a stride one foot
    // can end above it: that leg swings down from the hip
    const under: Record<Side, V3[]> = { Left: [], Right: [] };
    const soleY = J('foot.L')[1] * 0.4;
    for (let v = 0, P = h.P; v < h.bodyN; v++) if (P[v * 3 + 1] < soleY) under[P[v * 3] > 0 ? 'Left' : 'Right'].push([P[v * 3], P[v * 3 + 1], P[v * 3 + 2]]);
    const sole = (s: Side) => {
      const e = s === 'Left' ? 'L' : 'R';
      const a = J(`foot.${e}`);
      const hip = qrot(W('Hips'), sub(J(`upperleg01.${e}`), J('root')));
      const knee = add(hip, qrot(W(`${s}UpLeg`), sub(J(`lowerleg01.${e}`), J(`upperleg01.${e}`))));
      const ankle = add(knee, qrot(W(`${s}Leg`), sub(a, J(`lowerleg01.${e}`))));
      const foot = W(`${s}Foot`);
      let low = Infinity;
      for (const p of under[s]) low = Math.min(low, ankle[1] + qrot(foot, sub(p, a))[1]);
      return { low, reach: ankle[2] - hip[2] };
    };
    for (let pass = 0; pass < 2 && id !== 'sit'; pass++) {
      const feet = { Left: sole('Left'), Right: sole('Right') };
      const high: Side = feet.Left.low > feet.Right.low ? 'Left' : 'Right';
      const gap = Math.abs(feet.Left.low - feet.Right.low);
      const reach = feet[high].reach;
      if (gap > 0.003 && Math.abs(reach) > 0.15) swing(fig, `${high}UpLeg`, X, clamp(deg(gap / reach), -8, 8));
    }

    const world: Q[] = new Array(n);
    for (const i of this.order) {
      const b = h.bones[i];
      const up: Q = b.p < 0 ? ONE : world[b.p];
      world[i] = want(b.n) ?? up;
      const r = qmul(qinv(up), world[i]);
      q.set(r, i * 4);
    }

    // a hand at ease: the fingers curl towards the palm, more at the middle joint
    for (const e of ['L', 'R']) {
      const w = J(`wrist.${e}`);
      let palm = norm(cross(sub(J(`finger2-1.${e}`), w), sub(J(`finger5-1.${e}`), w)));
      if (palm[1] > 0) palm = [-palm[0], -palm[1], -palm[2]];
      for (let fi = 1; fi <= 5; fi++) {
        const along = from(`finger${fi}-1.${e}`, `finger${fi}-3.${e}`);
        const axis = norm(cross(along, palm));
        const curl = fi === 1 ? [0, 6, 8] : [2 + fi * 2, 6 + fi * 3, 8];
        curl.forEach((c, k) => {
          const i = h.boneId.get(`finger${fi}-${k + 1}.${e}`);
          if (i !== undefined && c) q.set(qaxis(axis, c), i * 4);
        });
      }
    }

    // what the pose does to clothes, read off the figure itself
    const trunkDown = qrot(fig.Spine2, DOWN);
    const pelvisDown = qrot(fig.Hips, DOWN);
    for (const s of SIDES) {
      const arm = qrot(W(`${s}Arm`), rest[`${s}Arm`]);
      const thigh = qrot(W(`${s}UpLeg`), rest[`${s}UpLeg`]);
      const shin = qrot(W(`${s}Leg`), rest[`${s}Leg`]);
      info.armRaise = Math.max(info.armRaise, clamp((between(arm, trunkDown) - 28) / 125, 0, 1));
      info.hip = Math.max(info.hip, between(thigh, pelvisDown) - 8);
      info.knee = Math.max(info.knee, between(thigh, shin) - 6);
    }
    info.hip = Math.max(0, info.hip);
    info.knee = Math.max(0, info.knee);
    // the back of a top is drawn up by the back rounding forward and, half as much, by the pelvis tipping
    const up = qrot(fig.Spine2, Y);
    const seat = qrot(fig.Hips, Y);
    const tip = deg(Math.atan2(seat[2], seat[1]));
    info.spine = Math.max(0, deg(Math.atan2(up[2], up[1])) - tip + Math.max(0, tip) * 0.5 - 6);
    if (id === 'sit') info.seated = 1;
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
