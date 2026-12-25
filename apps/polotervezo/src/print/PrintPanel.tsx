/** The print designer: text and picture for the front and the back of the top. */
import './print.css';
import { useEffect, useId, useRef, useState } from 'react';
import type { TopKind } from '../engine/sizes';
import { PRINT_T } from '../i18n.extra';
import { FONTS, type FontId, type Lang, type PrintSide, type PrintState } from '../state';
import { Button, Field, Icon, IconButton, Section, Segmented, Slider, Swatches } from '../ui/kit';
import { MAX_LINES, PRINT_PX } from './print';

const INKS = ['#141517', '#ffffff', '#9a9da1', '#d0342c', '#e8772e', '#f2c230', '#2f8f5b', '#2f6fce', '#6b4bb8', '#e86a92'];
const FONT_IDS = Object.keys(FONTS) as FontId[];

/** Reads a picture file and stores it as a PNG data URL, at most PRINT_PX on its long side. */
async function readPicture(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    // an SVG may come without a size of its own
    const w = img.naturalWidth || PRINT_PX;
    const h = img.naturalHeight || PRINT_PX;
    const k = Math.min(1, PRINT_PX / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k));
    c.height = Math.max(1, Math.round(h * k));
    const g = c.getContext('2d')!;
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function PrintPanel({ value, onChange, lang, kind }: { value: PrintState; onChange: (p: PrintState) => void; lang: Lang; kind: TopKind }) {
  const t = PRINT_T[lang];
  const id = useId();
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [failed, setFailed] = useState(false);
  const s = value[side];

  // a picture takes a moment to read: put it into the settings as they are by then
  const latest = useRef({ value, onChange });
  useEffect(() => {
    latest.current = { value, onChange };
  });
  const patch = (on: 'front' | 'back', p: Partial<PrintSide>) => {
    const { value: v, onChange: change } = latest.current;
    change({ ...v, [on]: { ...v[on], ...p } });
  };
  const set = (p: Partial<PrintSide>) => patch(side, p);

  const upload = async (file: File | undefined) => {
    if (!file) return;
    const on = side;
    setFailed(false);
    try {
      patch(on, { image: await readPicture(file) });
    } catch {
      setFailed(true);
    }
  };

  const num = (v: number) => v.toLocaleString(lang, { maximumFractionDigits: 1 });
  const empty = s.text === '' && s.image === null;
  const warning = kind !== 'hoodie' ? null : side === 'front' ? (s.drop + s.size > 38 ? t.pocket : null) : s.drop < 18 ? t.hood : null;

  return (
    <div>
      <Section
        title={t.title}
        action={
          <Button kind="quiet" icon="trash" disabled={empty} onClick={() => set({ text: '', image: null })}>
            {t.clear}
          </Button>
        }
      >
        <Segmented
          label={t.side}
          value={side}
          options={[
            { value: 'front', label: t.front },
            { value: 'back', label: t.back },
          ]}
          onChange={(v) => {
            setSide(v);
            setFailed(false);
          }}
        />
        <div className="k-field">
          <label className="k-label" htmlFor={`${id}-text`}>
            <span>{t.text}</span>
            <span className="pr-aside">{t.textHint}</span>
          </label>
          <textarea id={`${id}-text`} className="k-text" rows={4} maxLength={160} placeholder={t.placeholder} value={s.text} onChange={(e) => set({ text: e.target.value.split('\n').slice(0, MAX_LINES).join('\n') })} />
        </div>
        <Field label={t.font}>
          <div className="k-chips" role="radiogroup" aria-label={t.font}>
            {FONT_IDS.map((f) => (
              <button key={f} type="button" role="radio" className="k-chip pr-font" aria-checked={f === s.font} style={{ fontFamily: FONTS[f].family, fontWeight: FONTS[f].weight }} onClick={() => set({ font: f })}>
                {FONTS[f].label}
              </button>
            ))}
          </div>
        </Field>
        <Field label={t.color}>
          <Swatches label={t.color} value={s.color} colors={INKS} onChange={(color) => set({ color })} />
        </Field>
      </Section>

      <Section title={t.picture}>
        <div className="pr-pic">
          {s.image && <img className="pr-thumb" src={s.image} alt="" />}
          <label className="k-btn k-btn--ghost pr-upload">
            <Icon name="image" size={16} />
            {s.image ? t.replace : t.upload}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                void upload(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </label>
          {s.image && <IconButton icon="trash" label={t.remove} onClick={() => set({ image: null })} />}
        </div>
        {failed ? (
          <p className="k-note pr-error" role="alert">
            {t.uploadError}
          </p>
        ) : (
          !s.image && <p className="k-note">{t.uploadHint}</p>
        )}
      </Section>

      <Section title={t.place}>
        <Slider id={`${id}-size`} label={t.size} value={s.size} min={10} max={40} unit="cm" onChange={(size) => set({ size })} />
        <Slider id={`${id}-drop`} label={t.drop} value={s.drop} min={2} max={35} unit="cm" onChange={(drop) => set({ drop })} />
        <p className="k-note">
          {t.note(num(s.size), num(s.drop))}
          {warning && ` ${warning}`}
        </p>
      </Section>
    </div>
  );
}
