/** Small geometry helpers: plane slices of an edge set, convex hulls, radial ring profiles. */

export type V3 = [number, number, number];

export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Points where the edges cross the plane through `o` with normal `n`, as 2D coordinates in the plane (u, v). */
export function slice(P: Float32Array, edges: Uint32Array, o: V3, n: V3, u: V3, v: V3, out: number[]): number {
  let k = 0;
  const d = dot(o, n);
  for (let e = 0; e < edges.length; e += 2) {
    const a = edges[e] * 3;
    const b = edges[e + 1] * 3;
    const da = P[a] * n[0] + P[a + 1] * n[1] + P[a + 2] * n[2] - d;
    const db = P[b] * n[0] + P[b + 1] * n[1] + P[b + 2] * n[2] - d;
    if (da * db >= 0) continue;
    const t = da / (da - db);
    const x = P[a] + (P[b] - P[a]) * t - o[0];
    const y = P[a + 1] + (P[b + 1] - P[a + 1]) * t - o[1];
    const z = P[a + 2] + (P[b + 2] - P[a + 2]) * t - o[2];
    out[k++] = x * u[0] + y * u[1] + z * u[2];
    out[k++] = x * v[0] + y * v[1] + z * v[2];
  }
  return k >> 1;
}

/** Horizontal slice at height y: (x, z) of the crossing points. */
export function sliceY(P: Float32Array, edges: Uint32Array, y: number, out: number[]): number {
  let k = 0;
  for (let e = 0; e < edges.length; e += 2) {
    const a = edges[e] * 3;
    const b = edges[e + 1] * 3;
    const da = P[a + 1] - y;
    const db = P[b + 1] - y;
    if (da * db >= 0) continue;
    const t = da / (da - db);
    out[k++] = P[a] + (P[b] - P[a]) * t;
    out[k++] = P[a + 2] + (P[b + 2] - P[a + 2]) * t;
  }
  return k >> 1;
}

/** Convex hull (monotone chain) of n 2D points in `pts`; returns the hull as a flat array, counter-clockwise. */
export function hull(pts: number[], n: number): number[] {
  if (n < 3) return pts.slice(0, n * 2);
  const idx = new Array<number>(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  idx.sort((a, b) => pts[a * 2] - pts[b * 2] || pts[a * 2 + 1] - pts[b * 2 + 1]);
  const h: number[] = [];
  const turn = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  for (let pass = 0; pass < 2; pass++) {
    const start = h.length;
    for (let i = 0; i < n; i++) {
      const j = pass ? idx[n - 1 - i] : idx[i];
      const x = pts[j * 2];
      const y = pts[j * 2 + 1];
      while (h.length - start >= 4 && turn(h[h.length - 4], h[h.length - 3], h[h.length - 2], h[h.length - 1], x, y) <= 0) h.length -= 2;
      h.push(x, y);
    }
    h.length -= 2;
  }
  return h;
}

export function perimeter(h: number[]): number {
  let s = 0;
  const n = h.length >> 1;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    s += Math.hypot(h[j * 2] - h[i * 2], h[j * 2 + 1] - h[i * 2 + 1]);
  }
  return s;
}

/** Hull perimeter of a horizontal slice, in the units of P. */
export function girthY(P: Float32Array, edges: Uint32Array, y: number, buf: number[]): number {
  const n = sliceY(P, edges, y, buf);
  return n < 3 ? 0 : perimeter(hull(buf, n));
}

export const RING_N = 72;

/**
 * A convex section as a radial profile around its own centre: r[i] is the distance from (cx, cz)
 * to the hull in direction angle i * 2π / RING_N, measured from +x towards +z.
 */
export interface Ring {
  y: number;
  cx: number;
  cz: number;
  r: Float32Array;
  per: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export function ringOf(h: number[], y: number): Ring | null {
  const n = h.length >> 1;
  if (n < 3) return null;
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < n; i++) {
    minX = Math.min(minX, h[i * 2]);
    maxX = Math.max(maxX, h[i * 2]);
    minZ = Math.min(minZ, h[i * 2 + 1]);
    maxZ = Math.max(maxZ, h[i * 2 + 1]);
  }
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const r = new Float32Array(RING_N);
  for (let a = 0; a < RING_N; a++) {
    const th = (a / RING_N) * Math.PI * 2;
    const dx = Math.cos(th);
    const dz = Math.sin(th);
    let best = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const ax = h[i * 2] - cx;
      const az = h[i * 2 + 1] - cz;
      const ex = h[j * 2] - h[i * 2];
      const ez = h[j * 2 + 1] - h[i * 2 + 1];
      const den = dx * ez - dz * ex;
      if (Math.abs(den) < 1e-12) continue;
      const t = (ax * ez - az * ex) / den;
      const s = (ax * dz - az * dx) / den;
      if (t > 0 && s >= -1e-6 && s <= 1 + 1e-6 && t > best) best = t;
    }
    r[a] = best;
  }
  return { y, cx, cz, r, per: perimeter(h), minX, maxX, minZ, maxZ };
}

/** Radius of a ring in direction `th` (radians), linear between samples. */
export function ringR(ring: Ring, th: number): number {
  let f = (th / (Math.PI * 2)) * RING_N;
  f = ((f % RING_N) + RING_N) % RING_N;
  const i = Math.floor(f);
  const t = f - i;
  return ring.r[i] * (1 - t) + ring.r[(i + 1) % RING_N] * t;
}
