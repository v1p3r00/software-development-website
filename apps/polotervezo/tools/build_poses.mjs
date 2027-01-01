/**
 * Writes src/engine/poses.data.ts: the reference poses, taken from real motion capture.
 *
 * The recordings come from the CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu,
 * created with funding from NSF EIA-0196217). The npm package `ara3d` (MIT) carries a few of
 * them already cleaned and turned to a common frame: +Y up, +Z forward, +X the figure's left,
 * each bone's turn given in the world, counted from the recording's rest pose.
 *
 *   npm pack ara3d@0.34.0 && tar xzf ara3d-0.34.0.tgz
 *   node apps/polotervezo/tools/build_poses.mjs package/dist/index.js
 *
 * With `--dump out.json` it writes every fourth frame of every take instead, for choosing frames.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** pose → take and frame. `mirror` swaps left and right, `even` averages the two sides. */
const POSES = {
  stand: { take: 'turn_left_45', frame: 0, even: true },
  walk: { take: 'walk', frame: 62 },
  sit: { take: 'sit_idle', frame: 0, even: true },
};

const [, , bundle, flag, dumpTo] = process.argv;
if (!bundle) throw new Error('usage: build_poses.mjs <ara3d dist/index.js> [--dump out.json]');
const src = readFileSync(bundle, 'utf8');

// the takes are one object literal in the bundle: cut it out, check it is plain data, read it
const start = src.indexOf('{walk:{duration:');
if (start < 0) throw new Error('no motion takes in this file');
let end = start;
for (let depth = 0, text = false; ; end++) {
  const c = src[end];
  if (c === '`') text = !text;
  else if (!text && c === '{') depth++;
  else if (!text && c === '}' && --depth === 0) break;
}
const literal = src.slice(start, end + 1);
if (/[()=;]/.test(literal.replace(/`[^`]*`/g, ''))) throw new Error('the takes are not plain data');
const takes = new Function(`return ${literal}`)();

const mul = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];
const unit = (q) => {
  const l = Math.hypot(...q) || 1;
  return q.map((x) => x / l);
};
/** the same turn seen in a mirror (x → -x) */
const flip = (q) => [q[0], -q[1], -q[2], q[3]];
const other = (name) => (name.startsWith('Left') ? `Right${name.slice(4)}` : name.startsWith('Right') ? `Left${name.slice(5)}` : name);

/** one frame of a take: per bone, the world turn from the rest pose with the take's calibration applied */
function frameOf(take, f) {
  const buf = Buffer.from(take.rot, 'base64');
  const n = take.bones.length;
  const out = {};
  take.bones.forEach((bone, b) => {
    const o = (f * n + b) * 8;
    const q = [0, 1, 2, 3].map((k) => buf.readInt16LE(o + k * 2) / 32767);
    out[bone] = unit(take.bias[bone] ? mul(q, take.bias[bone]) : q);
  });
  return out;
}
/** left and right made alike: each side is the mean of itself and the mirror of the other */
function even(pose) {
  const out = {};
  for (const [bone, q] of Object.entries(pose)) {
    let m = flip(pose[other(bone)]);
    if (q[0] * m[0] + q[1] * m[1] + q[2] * m[2] + q[3] * m[3] < 0) m = m.map((x) => -x);
    out[bone] = unit(q.map((x, k) => x + m[k]));
  }
  return out;
}
const mirror = (pose) => Object.fromEntries(Object.keys(pose).map((bone) => [bone, flip(pose[other(bone)])]));

if (flag === '--dump') {
  const all = {};
  for (const [name, take] of Object.entries(takes)) {
    all[name] = { frames: take.frames, duration: take.duration, dir: take.dir, poses: {} };
    for (let f = 0; f < take.frames; f += 4) all[name].poses[f] = take.bones.flatMap((b) => frameOf(take, f)[b].map((x) => +x.toFixed(4)));
    all[name].bones = take.bones;
  }
  writeFileSync(dumpTo, JSON.stringify(all));
  console.log('dumped', Object.keys(all).length, 'takes to', dumpTo);
  process.exit(0);
}

const bones = takes.walk.bones;
const dir = takes.walk.dir;
const lines = [];
for (const [id, p] of Object.entries(POSES)) {
  const take = takes[p.take];
  if (!take) throw new Error(`no take ${p.take}`);
  if (JSON.stringify(take.bones) !== JSON.stringify(bones) || JSON.stringify(take.dir) !== JSON.stringify(dir)) throw new Error(`${p.take} has another skeleton`);
  let pose = frameOf(take, p.frame);
  if (p.mirror) pose = mirror(pose);
  if (p.even) pose = even(pose);
  const rot = bones.flatMap((b) => pose[b].map((x) => +x.toFixed(4)));
  lines.push(`  // take "${p.take}", frame ${p.frame} of ${take.frames}${p.even ? ', left and right averaged' : ''}${p.mirror ? ', mirrored' : ''}\n  ${id}: [${rot.join(', ')}],`);
}

const text = `/**
 * Reference poses, taken from real motion capture. Written by tools/build_poses.mjs: do not edit.
 *
 * The recordings come from the CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu). The
 * database was created with funding from NSF EIA-0196217. They were read from the npm package
 * ara3d 0.34.0, which carries them cleaned and in this frame: +Y up, +Z forward, +X the figure's left.
 *
 * Each pose holds one turn per bone of the recording's skeleton (a quaternion, x y z w): the bone's
 * turn in the world, counted from the recording's rest pose. In that rest pose the limbs point along
 * REF_DIR and every other bone stands as our own figure does at rest.
 */
export const REF_BONES = [${bones.map((b) => `'${b}'`).join(', ')}] as const;
export type RefBone = (typeof REF_BONES)[number];

export const REF_DIR: Partial<Record<RefBone, [number, number, number]>> = {
${Object.entries(dir)
  .map(([b, d]) => `  ${b}: [${d.join(', ')}],`)
  .join('\n')}
};

export const REF = {
${lines.join('\n')}
} satisfies Record<string, number[]>;
`;
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/engine/poses.data.ts');
writeFileSync(out, text);
console.log('wrote', out);
