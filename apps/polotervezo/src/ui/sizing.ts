/** Recommended sizes, and whether even the largest one is too small for this body. */
import type { Measures } from '../engine/human';
import { PANTS_SIZES, pantsDims, suggestPants, suggestTop, TOP_SIZES, topDims, type PantsSpec, type TopSpec } from '../engine/sizes';

export interface Advice {
  size: string;
  /** false when the body is larger than the chart */
  fits: boolean;
}
export function adviseTop(top: TopSpec, m: Measures): Advice {
  const size = suggestTop(top.kind, top.cut, m);
  const d = topDims(top.kind, top.cut, size);
  return { size, fits: size !== TOP_SIZES[TOP_SIZES.length - 1] || (2 * d.chest >= Math.max(m.chest, m.belly) + 3 && 2 * d.hem >= m.hips) };
}
export function advisePants(pants: PantsSpec, m: Measures): Advice {
  const size = suggestPants(pants.cut, m);
  const d = pantsDims(pants.cut, size);
  return { size, fits: size !== PANTS_SIZES[PANTS_SIZES.length - 1] || (d.waist >= m.waist && d.hip >= m.hips && d.thigh >= m.thigh) };
}
