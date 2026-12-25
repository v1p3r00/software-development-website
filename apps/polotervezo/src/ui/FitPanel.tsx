import type { FitItem, FitTone, Severity } from '../engine/garment';
import { pantsDims, topDims } from '../engine/sizes';
import { itemText, noteText, num, signed, verdict, type Dict } from '../i18n';
import type { Lang } from '../state';
import { Button, Disclosure, Pill, Section, Toggle } from './kit';
import type { PanelProps } from './panel';
import { advisePants, adviseTop, type Advice } from './sizing';

function Row({ item, t, lang }: { item: FitItem; t: Dict; lang: Lang }) {
  const note = noteText(t, item);
  const measured = item.garment > 0 && item.zone !== 'length';
  return (
    <li className={`fit-row${item.sev ? '' : ' fit-row--calm'}`}>
      <span className="fit-row__zone">{t.fit.zones[item.zone] ?? item.zone}</span>
      <Pill tone={item.tone} severe={item.sev === 3}>
        {verdict(t, item.tone, item.sev)}
      </Pill>
      {measured && (
        <span className="fit-row__cm num">
          {t.fit.garment} <b>{num(lang, item.garment)}</b> · {t.fit.yourBody} <b>{num(lang, item.body)}</b> cm
          <span className="fit-row__ease">{signed(lang, item.ease)} cm</span>
        </span>
      )}
      {item.zone === 'length' && (
        <span className="fit-row__cm num">
          <b>{num(lang, item.garment)}</b> cm · {t.fit.overlap} <b>{num(lang, item.ease)}</b> cm
        </span>
      )}
      {note && <span className="fit-row__note">{note}</span>}
    </li>
  );
}

function Garment({ title, items, tone, sev, t, lang }: { title: string; items: FitItem[]; tone: FitTone; sev: Severity; t: Dict; lang: Lang }) {
  return (
    <Section title={title} action={<Pill tone={tone} severe={sev === 3}>{verdict(t, tone, sev)}</Pill>}>
      <ul className="fit-list">
        {items.map((i) => (
          <Row key={i.zone} item={i} t={t} lang={lang} />
        ))}
      </ul>
    </Section>
  );
}

export function FitPanel({ state, set, t, lang, measures, fit, onHeat }: PanelProps & { onHeat: (v: boolean) => void }) {
  const { top, pants } = state;
  const all = [...fit.top.map((i) => ({ i, g: t.topWord })), ...fit.pants.map((i) => ({ i, g: t.pantsWord }))];
  const wrong = all.filter((x) => x.i.sev >= 2).sort((a, b) => b.i.sev - a.i.sev).slice(0, 5);
  const minor = all.some((x) => x.i.sev === 1);
  const row = (word: string, size: string, a: Advice, apply: () => void) => (
    <div className="rec">
      <span>{word}</span>
      <strong className="big-size">{a.size}</strong>
      {size === a.size ? <span className="k-note">{t.fit.already}</span> : <Button onClick={apply}>{t.size.apply(a.size)}</Button>}
      {!a.fits && <p className="k-note rec__warn">{t.size.none(a.size)}</p>}
    </div>
  );
  const at = adviseTop(top, measures);
  const ap = advisePants(pants, measures);
  return (
    <>
      <Section title={t.fit.wrong}>
        {wrong.length ? (
          <ul className="wrong">
            {wrong.map(({ i, g }) => (
              <li key={g + i.zone}>
                <Pill tone={i.tone} severe={i.sev === 3}>
                  {verdict(t, i.tone, i.sev)}
                </Pill>
                <span>
                  <b>
                    {g}, {(t.fit.zones[i.zone] ?? i.zone).toLowerCase()}
                  </b>
                  {itemText(t, lang, i)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="calm">{minor ? t.fit.minor : t.fit.allGood}</p>
        )}
      </Section>
      <Garment title={t.top.kinds[top.kind]} items={fit.top} tone={fit.topTone} sev={fit.topSev} t={t} lang={lang} />
      <Garment title={t.pantsWord} items={fit.pants} tone={fit.pantsTone} sev={fit.pantsSev} t={t} lang={lang} />
      <Section title={t.fit.recommend}>
        {row(t.topWord, top.size, at, () => set('top', { size: at.size, ...topDims(top.kind, top.cut, at.size) }))}
        {row(t.pantsWord, pants.size, ap, () => set('pants', { size: ap.size, ...pantsDims(pants.cut, ap.size) }))}
      </Section>
      <Section title={t.fit.heatOn}>
        <Toggle id="heat" label={t.heat} checked={state.heat} onChange={onHeat} />
        <ul className="legend" aria-label={t.fit.legend}>
          {(['small', 'tight', 'good', 'loose'] as const).map((k) => (
            <li key={k} className={`tone-${k}`}>
              {t.fit.tones[k]}
            </li>
          ))}
        </ul>
        <Disclosure title={t.fit.how}>
          {t.fit.howText.map((p) => (
            <p key={p} className="prose">
              {p}
            </p>
          ))}
        </Disclosure>
      </Section>
    </>
  );
}
