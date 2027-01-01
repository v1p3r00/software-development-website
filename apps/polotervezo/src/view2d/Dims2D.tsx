/** The 2D view's centimetre grid and the tailor's dimension lines over the figure. */
import './dims.css';
import type { CSSProperties } from 'react';
import { Vector2 } from 'three';
import type { FitItem, FitReport } from '../engine/garment';
import { girthY, sliceY } from '../engine/geom';
import type { PantsSpec, TopSpec } from '../engine/sizes';
import type { Studio } from '../engine/viewer';
import { DIMS_T, type DimKey } from '../i18n.extra';
import type { Lang } from '../state';

type P2 = [number, number];

const stageSize = (studio: Studio): P2 => {
  const v = studio.renderer.getSize(new Vector2());
  return [v.x, v.y];
};
const crisp = (v: number) => Math.round(v) + 0.5;

/** The centimetre grid behind the figure in the flat views. Sits under the (transparent) canvas. */
export function Grid2D({ studio }: { studio: Studio; tick: number }) {
  if (studio.view === '3d') return null;
  const [W, H] = stageSize(studio);
  const [x0, y0] = studio.project(0, 0, 0);
  const step = studio.scale2d / 10;
  if (!(step > 2)) return null;
  let thin = '';
  let strong = '';
  const heights: { y: number; cm: number }[] = [];
  for (let i = Math.ceil(-x0 / step); x0 + i * step <= W; i++) {
    const d = `M${crisp(x0 + i * step)} 0V${H}`;
    if (i % 5) thin += d;
    else strong += d;
  }
  for (let i = Math.ceil((y0 - H) / step); y0 - i * step >= 0; i++) {
    const y = crisp(y0 - i * step);
    const d = `M0 ${y}H${W}`;
    if (i % 5) thin += d;
    else {
      strong += d;
      if (i >= 0 && y > 14) heights.push({ y, cm: i * 10 });
    }
  }
  return (
    <svg className="d2" aria-hidden="true">
      <path className="d2-grid" d={thin} />
      <path className="d2-grid--strong" d={strong} />
      {heights.map((h) => (
        <text key={h.cm} className="d2-height" x={6} y={h.y - 4}>
          {h.cm === 0 ? '0 cm' : h.cm}
        </text>
      ))}
    </svg>
  );
}

const TAU = Math.PI * 2;
const CHAR = 6.6; // advance of the 11 px mono font
const PAD = 6;
const MARGIN = 4;

/** good, off, wrong: the same colours as the fit pills */
function toneOf(it: FitItem | undefined): string {
  if (!it) return 'var(--ink-2)';
  if (it.sev === 3 || it.tone === 'small') return 'var(--bad)';
  if (it.tone === 'good') return 'var(--good)';
  if (it.tone === 'loose' || it.tone === 'big') return 'var(--loose)';
  return 'var(--tight)';
}

/** where a label may go: a point, and which part of the plate sits on it (-1 left edge, 0 middle, 1 right edge) */
interface Spot {
  at: P2;
  ax: -1 | 0 | 1;
}
interface Dim {
  key: DimKey;
  item?: FitItem;
  value: string;
  body?: number;
  /** the measured line, in stage pixels */
  line: P2[];
  /** thin helper lines from the garment to the measured line */
  ext?: [P2, P2][];
  spots: Spot[];
  /** always put the body's value on a second row */
  stack?: boolean;
  /** left out when its label would cover another one */
  optional?: boolean;
}
interface Row {
  text: string;
  lead?: string;
  quiet?: string;
}
interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
const overlap = (a: Box, b: Box) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) + 3 - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) + 3 - Math.max(a.y, b.y));

const pathOf = (pts: P2[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
/** a short stroke across each end of a line */
function ticks(pts: P2[]): string {
  const end = (p: P2, q: P2) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const nx = (-(q[1] - p[1]) / l) * 4.5;
    const ny = ((q[0] - p[0]) / l) * 4.5;
    return pathOf([
      [p[0] - nx, p[1] - ny],
      [p[0] + nx, p[1] + ny],
    ]);
  };
  return end(pts[0], pts[1]) + end(pts[pts.length - 1], pts[pts.length - 2]);
}

/** Dimension lines over the figure in the flat views. */
export function Dims2D({ studio, top, pants, fit, side, lang, tick: _tick }: { studio: Studio; top: TopSpec; pants: PantsSpec; fit: FitReport; side: 'front' | 'back'; lang: Lang; tick: number }) {
  if (studio.view === '3d' || !studio.fit) return null;
  const t = DIMS_T[lang];
  const [W, H] = stageSize(studio);
  const compact = W < 620;
  const { lm: L, P, edges } = studio.human;
  const { cuts: c, topRadius } = studio.outfit;
  const at = (x: number, y: number): P2 => studio.project(x, y, 0);
  const num = (v: number) => v.toLocaleString(lang, { maximumFractionDigits: 1, useGrouping: false });
  /** a flat width and the girth it makes */
  const twice = (v: number) => `${compact ? '2×' : '2 × '}${num(v)} = ${num(2 * v)}`;
  const ofTop = (zone: string) => fit.top.find((i) => i.zone === zone);
  const ofPants = (zone: string) => fit.pants.find((i) => i.zone === zone);
  const buf: number[] = [];

  /** left and right edge of a girth of cloth `garment` cm long around the body part at height y */
  const span = (e: Uint32Array, y: number, garment: number): P2 => {
    const n = sliceY(P, e, y, buf);
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i < n; i++) {
      lo = Math.min(lo, buf[i * 2]);
      hi = Math.max(hi, buf[i * 2]);
    }
    const off = Math.max(0, (garment / 100 - girthY(P, e, y, buf)) / TAU);
    return [lo - off, hi + off];
  };
  const topSpan = (y: number): P2 => {
    const [ax, , ar] = topRadius(y, 0);
    const [bx, , br] = topRadius(y, Math.PI);
    return [bx - br, ax + ar];
  };
  const across = ([a, b]: P2, y: number): P2[] => [at(a, y), at(b, y)];
  const mid = (pts: P2[], ax: Spot['ax'] = 0, k = 0.5, dy = 0): Spot => ({ at: [pts[0][0] + (pts[1][0] - pts[0][0]) * k, pts[0][1] + (pts[1][1] - pts[0][1]) * k + dy], ax });
  /** beside the point, away from the figure's centre line */
  const cx = at(0, 0)[0];
  const outside = (p: P2, gap = 8): Spot => (p[0] >= cx ? { at: [p[0] + gap, p[1]], ax: -1 } : { at: [p[0] - gap, p[1]], ax: 1 });

  const dims: Dim[] = [];

  /* ---- the top, most important first */
  {
    // the label sits on the sleeve: in the middle it would hide the print
    const line = across(topSpan(c.chestY), c.chestY);
    dims.push({ key: 'chest', item: ofTop('chest'), value: twice(top.chest), body: ofTop('chest')?.body, line, spots: [outside(line[0], 6), mid(line)], stack: true });
  }
  {
    const half = top.shoulder / 200;
    const y = c.neckY + 0.018;
    const line = across([-half, half], y);
    const seam = L.shL[1];
    dims.push({
      key: 'shoulder',
      item: ofTop('shoulder'),
      value: num(top.shoulder),
      body: ofTop('shoulder')?.body,
      line,
      ext: [
        [at(-half, seam), line[0]],
        [at(half, seam), line[1]],
      ],
      spots: [outside(line[1]), outside(line[0]), mid(line)],
    });
  }
  {
    const hem = side === 'front' ? c.hemF : c.hemB;
    // outside the arm, or as far out as the stage allows
    const want = at(-(L.wristJ[0] + 0.13), 0)[0];
    const x = Math.min(W - 26, Math.max(38, want));
    const y1 = at(0, c.neckY)[1];
    const y2 = at(0, hem)[1];
    const line: P2[] = [
      [x, y1],
      [x, y2],
    ];
    const hemX = at(topSpan(hem)[0], hem);
    dims.push({
      key: 'length',
      item: ofTop('length'),
      value: num(top.length),
      line,
      ext: [
        [at(-c.neckHW, c.neckY), line[0]],
        [hemX, line[1]],
      ],
      spots: [mid(line, 0, 0.4), mid(line, 0, 0.25), mid(line, 0, 0.6)],
    });
  }
  {
    // along the left arm, on its outer side
    const dir = (a: number[], b: number[]): [number, number, number] => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1;
      return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l];
    };
    const up = dir(L.shoulderJ, L.elbow);
    const fore = dir(L.elbow, L.wristJ);
    const upZ = (L.elbow[2] - L.shoulderJ[2]) / up[2];
    const s0 = (L.shL[0] - L.shoulderJ[0]) * up[0] + (L.shL[1] - L.shoulderJ[1]) * up[1] + (L.shL[2] - L.shoulderJ[2]) * upZ;
    const OFF = 0.085;
    const point = (s: number): P2 => {
      const d = s + s0;
      const onFore = d > up[2];
      const [ux, uy] = onFore ? fore : up;
      const o = onFore ? L.elbow : L.shoulderJ;
      const k = onFore ? d - up[2] : d;
      const n = Math.hypot(ux, uy) || 1;
      return at(o[0] + ux * k + (-uy / n) * OFF, o[1] + uy * k + (ux / n) * OFF);
    };
    const s1 = top.shoulder / 200 - L.shL[0];
    const s2 = Math.max(s1 + 0.02, c.sleeveEnd);
    const bend = up[2] - s0;
    const line = s1 < bend && s2 > bend ? [point(s1), point(bend), point(s2)] : [point(s1), point(s2)];
    const it = ofTop('sleeveLen');
    const m = point(s1 + (s2 - s1) * 0.55);
    const e = point(s2);
    dims.push({ key: 'sleeve', item: it ?? ofTop('sleeveOpen'), value: num(top.sleeve), body: it?.body, line, spots: [outside(m), outside(e), outside(point(s1 + (s2 - s1) * 0.3))] });
  }

  /* ---- the trousers */
  const waistY = side === 'front' ? c.waistF : c.waistB;
  {
    const line = across(span(edges.torso, waistY, pants.waist), waistY);
    dims.push({ key: 'waist', item: ofPants('waistP'), value: num(pants.waist), body: ofPants('waistP')?.body, line, spots: [mid(line), mid(line, 0, 0.5, -14), mid(line, 0, 0.5, 14)] });
  }
  if (c.crotchY - c.legHem > 0.05) {
    const line = [at(0, c.crotchY), at(0, c.legHem)];
    dims.push({ key: 'inseam', item: ofPants('inseam'), value: num(pants.inseam), body: ofPants('inseam')?.body, line, spots: [mid(line, 0, 0.45), mid(line, 0, 0.65), mid(line, 0, 0.85)] });
  }
  if (!compact) {
    const hips = across(span(edges.torso, L.hipY, pants.hip), L.hipY);
    dims.push({ key: 'hips', item: ofPants('hipsP'), value: num(pants.hip), body: ofPants('hipsP')?.body, line: hips, spots: [mid(hips), mid(hips, 0, 0.5, 14)], optional: true });
    // a little below the hem, clear of the hip line
    const hemY = side === 'front' ? c.hemF : c.hemB;
    const hem = across(topSpan(hemY), hemY - 0.03);
    dims.push({ key: 'hem', item: ofTop('hipsTop'), value: twice(top.hem), body: ofTop('hipsTop')?.body, line: hem, spots: [outside(hem[1]), mid(hem, 0, 0.5, 26)], optional: true });
    // the cloth may be drawn a little shorter than the cut: measure across its real edge, and slice above the foot
    const cloth = studio.outfit.pantsRest;
    let edge = Infinity;
    for (let i = 1; i < cloth.length; i += 3) edge = Math.min(edge, cloth[i]);
    const legY = Math.max(c.legHem, edge);
    const leg = across(span(edges.legL, Math.max(legY, L.ankle[1] + 0.03), pants.legOpen), legY);
    dims.push({ key: 'legOpen', value: num(pants.legOpen), line: leg, spots: [outside(leg[1])], optional: true });
  }

  /* ---- labels: the first free spot, else the least covered one */
  const boxes: Box[] = [];
  const placed: { d: Dim; b: Box; rows: Row[] }[] = [];
  for (const d of dims) {
    const quiet = d.body === undefined ? undefined : `${t.body} ${num(Math.round(d.body))}`;
    const lead = compact ? undefined : `${t[d.key]} `;
    const one: Row[] = [{ text: d.value, lead, quiet: quiet && ` · ${quiet}` }];
    const two: Row[] = [{ text: d.value, lead }, { text: '', quiet }];
    const width = (list: Row[]) => Math.max(...list.map((r) => ((r.lead?.length ?? 0) + r.text.length + (r.quiet?.length ?? 0)) * CHAR)) + PAD * 2;
    // a plate in the middle of a level line must leave both ends of the line in sight
    const level = d.spots[0].ax === 0 && d.line[0][1] === d.line[1][1];
    const covers = level && width(one) > Math.abs(d.line[1][0] - d.line[0][0]) - 24;
    const rows = quiet && (compact || covers || d.stack) ? two : one;
    const w = width(rows);
    const h = rows.length * 14 + 4;
    let best: Box | null = null;
    let cost = Infinity;
    for (const s of d.spots) {
      const x = s.at[0] - (w * (s.ax + 1)) / 2;
      const b: Box = { x: Math.min(W - w - MARGIN, Math.max(MARGIN, x)), y: Math.min(H - h - MARGIN, Math.max(MARGIN, s.at[1] - h / 2)), w, h };
      const o = boxes.reduce((sum, q) => sum + overlap(b, q), 0);
      if (o < cost) [best, cost] = [b, o];
      if (!o) break;
    }
    if (!best || (d.optional && cost > 0)) continue;
    boxes.push(best);
    placed.push({ d, b: best, rows });
  }

  return (
    <svg className="d2" role="img" aria-label={t.aria}>
      {placed.map(({ d }) => {
        const line = pathOf(d.line) + ticks(d.line);
        return (
          <g key={d.key} style={{ '--tone': toneOf(d.item) } as CSSProperties}>
            {d.ext && <path className="d2-ext" d={d.ext.map(pathOf).join('')} />}
            <path className="d2-halo" d={line} />
            <path className="d2-line" d={line} />
          </g>
        );
      })}
      {placed.map(({ d, b, rows }) => (
        <g key={d.key} style={{ '--tone': toneOf(d.item) } as CSSProperties}>
          <rect className="d2-plate" x={b.x} y={b.y} width={b.w} height={b.h} rx={6} />
          {rows.map((r, i) => (
            <text key={i} x={b.x + b.w / 2} y={b.y + 13 + i * 14} textAnchor="middle" xmlSpace="preserve">
              {r.lead && <tspan className="d2-quiet">{r.lead}</tspan>}
              {r.text && <tspan className="d2-value">{r.text}</tspan>}
              {r.quiet && <tspan className="d2-quiet">{r.quiet}</tspan>}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
