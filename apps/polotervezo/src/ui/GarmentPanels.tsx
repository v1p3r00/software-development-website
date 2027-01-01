/** The three panels about what is worn: top, trousers, shoes. */
import { PANTS_DIM_KEYS, PANTS_LIMITS, PANTS_SIZES, pantsDims, suggestInseam, TOP_DIM_KEYS, TOP_LIMITS, TOP_SIZES, topDims, type Neck, type PantsCut, type TopCut, type TopDesign, type TopKind } from '../engine/sizes';
import { clamp } from '../engine/geom';
import { SHOE_IDS, SHOES } from '../engine/shoes';
import type { Dict } from '../i18n';
import { Button, Chips, Field, NumberField, Section, Segmented, Swatches } from './kit';
import { GARMENT_COLORS, PANTS_COLORS, SHOE_COLORS, type PanelProps } from './panel';
import { advisePants, adviseTop, type Advice } from './sizing';

const LEGS = ['short', 'regular', 'long', 'fit'] as const;
const LEG_STEP = { short: -5, regular: 0, long: 5, fit: 0 };

const DESIGNS: TopDesign[] = ['plain', 'raglan', 'ringer', 'stripes', 'block', 'pocket', 'zip'];
const opts = <T extends string>(names: Record<T, string>, ids: readonly T[] = Object.keys(names) as T[]) => ids.map((value) => ({ value, label: names[value] }));

function SizePicker({ t, sizes, size, advice, onPick }: { t: Dict; sizes: readonly string[]; size: string; advice: Advice; onPick: (s: string) => void }) {
  return (
    <Section title={t.size.title} action={<span className="big-size">{size === 'custom' ? t.size.custom : size}</span>}>
      <Chips label={t.size.title} value={size === 'custom' ? null : size} options={sizes.map((s) => ({ value: s, label: s, note: advice.fits && s === advice.size, title: s === advice.size ? t.size.recommended(s) : undefined }))} onChange={onPick} />
      <div className="advice">
        <p>
          {advice.fits && <span className="k-chip__note" />}
          {advice.fits ? t.size.recommended(advice.size) : t.size.none(advice.size)}
        </p>
        {size !== advice.size && (
          <Button kind="quiet" onClick={() => onPick(advice.size)}>
            {t.size.apply(advice.size)}
          </Button>
        )}
      </div>
    </Section>
  );
}

export function TopPanel({ state, set, t, measures }: PanelProps) {
  const { top } = state;
  const advice = adviseTop(top, measures);
  const pick = (size: string) => set('top', { size, ...topDims(top.kind, top.cut, size) });
  // another kind or cut has another chart: hand-typed numbers would make no sense on it
  const recut = (kind: TopKind, cut: TopCut) => {
    const size = top.size === 'custom' ? adviseTop({ ...top, kind, cut }, measures).size : top.size;
    set('top', { kind, cut, size, ...topDims(kind, cut, size), design: kind === 'tee' && top.design === 'zip' ? 'plain' : top.design });
  };
  const second = top.kind === 'hoodie' || top.design !== 'plain';
  return (
    <>
      <Section title={t.top.kind}>
        <Segmented label={t.top.kind} value={top.kind} options={opts(t.top.kinds)} onChange={(k) => recut(k, top.cut)} />
        <Field label={t.top.cut}>
          <Segmented label={t.top.cut} value={top.cut} options={opts(t.top.cuts)} onChange={(c) => recut(top.kind, c)} />
        </Field>
        {top.kind !== 'hoodie' && (
          <Field label={t.top.neck}>
            <Segmented<Neck> label={t.top.neck} value={top.neck} options={[{ value: 'crew', label: t.top.crew }, { value: 'v', label: t.top.v }]} onChange={(neck) => set('top', { neck })} />
          </Field>
        )}
      </Section>
      <SizePicker t={t} sizes={TOP_SIZES} size={top.size} advice={advice} onPick={pick} />
      <Section title={t.top.design}>
        <Chips label={t.top.design} value={top.design} options={opts(t.top.designs, DESIGNS.filter((d) => d !== 'zip' || top.kind !== 'tee'))} onChange={(design) => set('top', { design })} />
        <Field label={t.top.color}>
          <Swatches label={t.top.color} value={top.color} colors={GARMENT_COLORS} onChange={(color) => set('top', { color })} />
        </Field>
        {second && (
          <Field label={top.kind === 'hoodie' ? t.top.cords : t.top.color2}>
            <Swatches label={t.top.color2} value={top.color2} colors={GARMENT_COLORS} onChange={(color2) => set('top', { color2 })} />
          </Field>
        )}
      </Section>
      <Section title={t.size.exact} hint={t.size.exactHint}>
        <div className="rows">
          {TOP_DIM_KEYS.map((k) => (
            <NumberField key={k} id={`t-${k}`} label={t.top.dims[k][0]} sub={t.top.dims[k][1]} value={top[k]} min={TOP_LIMITS[k][0]} max={TOP_LIMITS[k][1]} onCommit={(v) => set('top', { [k]: v, size: 'custom' })} />
          ))}
        </div>
      </Section>
    </>
  );
}

export function PantsPanel({ state, set, t, measures }: PanelProps) {
  const { pants } = state;
  const advice = advisePants(pants, measures);
  const pick = (size: string) => set('pants', { size, ...pantsDims(pants.cut, size) });
  // trousers come in lengths as well as widths: the chart length, 5 cm either side of it, or cut to this leg
  const chart = pantsDims(pants.cut, pants.size === 'custom' ? advice.size : pants.size).inseam;
  const toLeg = clamp(suggestInseam(measures, pants.cut), PANTS_LIMITS.inseam[0], PANTS_LIMITS.inseam[1]);
  const leg = pants.inseam === toLeg ? 'fit' : (LEGS.find((k) => k !== 'fit' && pants.inseam === chart + LEG_STEP[k]) ?? null);
  const recut = (cut: PantsCut) => {
    const size = pants.size === 'custom' ? advisePants({ ...pants, cut }, measures).size : pants.size;
    set('pants', { cut, size, ...pantsDims(cut, size) });
  };
  return (
    <>
      <Section title={t.pants.cut}>
        <Segmented label={t.pants.cut} value={pants.cut} options={opts(t.pants.cuts)} onChange={recut} />
      </Section>
      <SizePicker t={t} sizes={PANTS_SIZES} size={pants.size} advice={advice} onPick={pick} />
      {pants.cut !== 'shorts' && (
        <Section title={t.pants.leg}>
          <Chips label={t.pants.leg} value={leg} options={LEGS.map((value) => ({ value, label: t.pants.legs[value] }))} onChange={(v) => set('pants', { inseam: v === 'fit' ? toLeg : chart + LEG_STEP[v] })} />
        </Section>
      )}
      <Section title={t.pants.color}>
        <Swatches label={t.pants.color} value={pants.color} colors={PANTS_COLORS} onChange={(color) => set('pants', { color })} />
      </Section>
      <Section title={t.size.exact} hint={t.size.exactHint}>
        <div className="rows">
          {PANTS_DIM_KEYS.map((k) => (
            <NumberField key={k} id={`p-${k}`} label={t.pants.dims[k][0]} sub={t.pants.dims[k][1]} value={pants[k]} min={PANTS_LIMITS[k][0]} max={PANTS_LIMITS[k][1]} onCommit={(v) => set('pants', { [k]: v, size: 'custom' })} />
          ))}
        </div>
      </Section>
    </>
  );
}

export function ShoesPanel({ state, set, t, lang }: PanelProps) {
  const { look } = state;
  return (
    <>
      <Section title={t.shoes.style}>
        <Chips label={t.shoes.style} value={look.shoes} options={SHOE_IDS.map((id) => ({ value: id, label: SHOES[id].name[lang] }))} onChange={(shoes) => set('look', { shoes, shoeColor: SHOES[shoes].color, soleColor: SHOES[shoes].soleColor })} />
      </Section>
      {look.shoes !== 'none' &&
        (
          [
            ['shoeColor', t.shoes.color],
            ['soleColor', t.shoes.sole],
            ['sockColor', t.shoes.sock],
          ] as const
        ).map(([key, label]) => (
          <Section key={key} title={label}>
            <Swatches label={label} value={look[key]} colors={[...new Set([SHOES[look.shoes].color, SHOES[look.shoes].soleColor, ...SHOE_COLORS])].slice(0, 10)} onChange={(c) => set('look', { [key]: c })} />
          </Section>
        ))}
    </>
  );
}
