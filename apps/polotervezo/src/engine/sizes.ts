/** Garment measurements: what a size label means in centimetres, and the defaults of each cut. */

export type TopKind = 'tee' | 'long' | 'hoodie';
export type TopCut = 'unisex' | 'women';
export type Neck = 'crew' | 'v';
export type TopDesign = 'plain' | 'raglan' | 'ringer' | 'stripes' | 'block' | 'pocket' | 'zip';

/** A top, the way a size chart gives it: widths measured flat, lengths along the garment. All in cm. */
export interface TopSpec {
  kind: TopKind;
  cut: TopCut;
  /** the size label, or 'custom' once a number was changed by hand */
  size: string;
  /** chest width, armpit to armpit, laid flat */
  chest: number;
  /** hem width, laid flat */
  hem: number;
  /** from the highest point of the shoulder to the hem */
  length: number;
  /** shoulder seam to shoulder seam */
  shoulder: number;
  /** sleeve from the shoulder seam */
  sleeve: number;
  /** sleeve opening, laid flat */
  sleeveOpen: number;
  /** neck opening width */
  neckW: number;
  /** front neck drop */
  neckDrop: number;
  neck: Neck;
  design: TopDesign;
  hoodUp: boolean;
  color: string;
  color2: string;
}

export type PantsCut = 'slim' | 'regular' | 'loose' | 'shorts';

/** Trousers: girths all the way round, lengths along the leg. All in cm. */
export interface PantsSpec {
  cut: PantsCut;
  size: string;
  waist: number;
  hip: number;
  thigh: number;
  knee: number;
  /** leg opening at the hem, all the way round */
  legOpen: number;
  /** inside leg, crotch to hem */
  inseam: number;
  /** front rise, crotch seam to the top of the waistband */
  rise: number;
  color: string;
}

export const TOP_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'] as const;
export const PANTS_SIZES = ['24', '26', '27', '28', '29', '30', '31', '32', '33', '34', '36', '38', '40', '42'] as const;

type TopDims = Pick<TopSpec, 'chest' | 'hem' | 'length' | 'shoulder' | 'sleeve' | 'sleeveOpen' | 'neckW' | 'neckDrop'>;

/** [chest, length, shoulder, sleeve, sleeve opening, neck width] for size index 0 (XS), and the step per size */
const TOP_CHART: Record<TopKind, Record<TopCut, { base: number[]; step: number[] }>> = {
  tee: {
    unisex: { base: [46, 66, 41, 19, 15.5, 17], step: [3, 2, 2.5, 1, 0.75, 0.5] },
    women: { base: [41, 60, 35, 14.5, 13.5, 18.5], step: [2.5, 1.5, 1.5, 0.5, 0.6, 0.5] },
  },
  long: {
    unisex: { base: [46, 67, 41, 60, 9.5, 17], step: [3, 2, 2.5, 1.5, 0.4, 0.5] },
    women: { base: [41, 61, 35, 57, 8.5, 18.5], step: [2.5, 1.5, 1.5, 1, 0.35, 0.5] },
  },
  hoodie: {
    unisex: { base: [50, 64, 46, 60, 9.5, 20], step: [3, 2, 2.5, 1.5, 0.4, 0.5] },
    women: { base: [45, 58, 40, 57, 8.5, 20], step: [2.5, 1.5, 1.8, 1, 0.35, 0.5] },
  },
};

export function topDims(kind: TopKind, cut: TopCut, size: string): TopDims {
  const i = Math.max(0, (TOP_SIZES as readonly string[]).indexOf(size));
  const c = TOP_CHART[kind][cut];
  const v = c.base.map((b, k) => b + c.step[k] * i);
  return {
    chest: v[0],
    // a women's cut flares a little at the hem; a hoodie's rib pulls it in
    hem: kind === 'hoodie' ? v[0] - 4 : cut === 'women' ? v[0] + 1 : v[0],
    length: v[1],
    shoulder: v[2],
    sleeve: v[3],
    sleeveOpen: v[4],
    neckW: v[5],
    neckDrop: kind === 'hoodie' ? 7 : cut === 'women' ? 10.5 : 9,
  };
}

type PantsDims = Pick<PantsSpec, 'waist' | 'hip' | 'thigh' | 'knee' | 'legOpen' | 'inseam' | 'rise'>;

export function pantsDims(cut: PantsCut, size: string): PantsDims {
  // the label is the waist in inches; steps are counted from 28
  const n = Number(size);
  const i = Number.isFinite(n) ? (n - 28) / 2 : 2;
  const d: PantsDims = { waist: 73 + 5 * i, hip: 92 + 4 * i, thigh: 55 + 2.5 * i, knee: 40 + 1.5 * i, legOpen: 36 + i, inseam: 81 + Math.max(-2, Math.min(2, i * 0.5)), rise: 25 + 0.5 * i };
  if (cut === 'slim') {
    d.hip -= 2;
    d.thigh -= 3.5;
    d.knee -= 3;
    d.legOpen -= 3.5;
  } else if (cut === 'loose') {
    d.hip += 5;
    d.thigh += 7;
    d.knee += 9;
    d.legOpen += 10;
    d.rise += 2;
  } else if (cut === 'shorts') {
    d.hip += 2;
    d.thigh += 3;
    d.inseam = 22;
    d.legOpen = d.thigh - 4;
    d.knee = d.legOpen;
  }
  // charts are printed to the half centimetre
  for (const k of Object.keys(d) as (keyof PantsDims)[]) d[k] = Math.round(d[k] * 2) / 2;
  return d;
}

export const defaultTop = (kind: TopKind = 'tee', cut: TopCut = 'unisex', size = 'M'): TopSpec => ({
  kind,
  cut,
  size,
  ...topDims(kind, cut, size),
  neck: 'crew',
  design: 'plain',
  hoodUp: false,
  color: '#f2f1ec',
  color2: '#1d1e20',
});

export const defaultPants = (cut: PantsCut = 'regular', size = '32'): PantsSpec => ({ cut, size, ...pantsDims(cut, size), color: '#2c3a52' });

/** What can be typed in for a custom size: [min, max, step] in cm. */
export const TOP_LIMITS: Record<keyof TopDims, [number, number, number]> = {
  chest: [34, 82, 0.5],
  hem: [32, 84, 0.5],
  length: [40, 100, 0.5],
  shoulder: [30, 66, 0.5],
  sleeve: [8, 80, 0.5],
  sleeveOpen: [6, 28, 0.5],
  neckW: [14, 28, 0.5],
  neckDrop: [4, 22, 0.5],
};
export const PANTS_LIMITS: Record<keyof PantsDims, [number, number, number]> = {
  waist: [56, 140, 0.5],
  hip: [74, 150, 0.5],
  thigh: [40, 96, 0.5],
  knee: [28, 80, 0.5],
  legOpen: [24, 80, 0.5],
  inseam: [10, 100, 0.5],
  rise: [20, 36, 0.5],
};
export const TOP_DIM_KEYS = Object.keys(TOP_LIMITS) as (keyof TopDims)[];
export const PANTS_DIM_KEYS = Object.keys(PANTS_LIMITS) as (keyof PantsDims)[];

interface BodyGirths {
  chest: number;
  belly: number;
  waist: number;
  hips: number;
  thigh: number;
  shoulder: number;
}

/** The smallest size label that goes round this body with everyday ease (the same rules the fit verdict uses). */
export function suggestTop(kind: TopKind, cut: TopCut, m: BodyGirths): string {
  const fitted = cut === 'women';
  const hoodie = kind === 'hoodie';
  const ease = hoodie ? 8 : fitted ? 3 : 5;
  for (const size of TOP_SIZES) {
    const d = topDims(kind, cut, size);
    const chest = 2 * d.chest;
    const hem = 2 * d.hem * (hoodie ? 1.12 : 1);
    if (chest >= m.chest + ease && chest - (fitted ? 3 : 0) >= m.belly + (fitted ? 0 : 3) && hem >= m.hips + (fitted ? -1 : 1) && d.shoulder >= m.shoulder - 2) return size;
  }
  return TOP_SIZES[TOP_SIZES.length - 1];
}
export function suggestPants(cut: PantsCut, m: BodyGirths): string {
  for (const size of PANTS_SIZES) {
    const d = pantsDims(cut, size);
    const give = cut === 'slim' ? 2 : 0;
    if (d.waist >= m.waist + 0.5 && d.hip + give >= m.hips + 1.5 && d.thigh + give >= m.thigh + 1.5) return size;
  }
  return PANTS_SIZES[PANTS_SIZES.length - 1];
}
/** An inside leg that ends at the shoe for this body, cm (size charts only carry one length). */
export function suggestInseam(m: { inseam: number }, cut: PantsCut): number {
  return cut === 'shorts' ? 22 : Math.round((m.inseam - 1) * 2) / 2;
}
