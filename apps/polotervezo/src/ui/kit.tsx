/** The controls every panel is built from. Styles live in tokens.css (classes prefixed k-). */
import { useId, useState, type CSSProperties, type ReactNode } from 'react';

/* ------------------------------------------------------------------ icons */

const PATHS = {
  body: 'M12 7.200a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600ZM8.800 21.200v-6.200L6.500 13.800V11.500a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v2.300l-2.300 1.200v6.200M12 21.200v-5.200',
  top: 'M8.500 3.500 3 6.500l1.800 4 2.700-1.200V20h9V9.300l2.700 1.200 1.800-4-5.500-3c-.5 1.400-1.800 2.300-3.500 2.300s-3-.9-3.500-2.300Z',
  pants: 'M7 3.500h10l1.500 17h-5L12 9.500l-1.500 11h-5L7 3.500ZM7 7h10',
  shoe: 'M3 6.500c1.800 1 3.700.8 5-.5l5.200 5.500c1 1 2.200 1.500 3.600 1.700l1.700.3c1.500.2 2.500 1.500 2.500 3v1H3v-11ZM3 14.200h18M10.300 11.200l1.700-1.500M12.600 13.200l1.500-1.700',
  print: 'M4 5h16v14H4zM4 15l4.500-4.500 4 4 2.500-2.500L20 16M15.500 9.200h.01',
  ruler: 'M3 16.500 16.500 3 21 7.500 7.500 21 3 16.500ZM7 12.500l2 2M10 9.500l2 2M13 6.500l2 2',
  lock: 'M6 10.500h12V20H6zM8.500 10.500V7.500a3.500 3.500 0 0 1 7 0v3',
  unlock: 'M6 10.500h12V20H6zM8.500 10.500V7.500a3.500 3.500 0 0 1 6.700-1.400',
  rotate: 'M4 12a8 8 0 0 1 14-5.300L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-14 5.300L4 15.500M4 20v-4.500h4.500',
  camera: 'M4 8h3.200l1.500-2.500h6.600L16.800 8H20v11H4V8ZM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400Z',
  sun: 'M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9ZM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400',
  moon: 'M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z',
  chevron: 'm6 9 6 6 6-6',
  check: 'm5 12.500 4.500 4.500L19 7.500',
  alert: 'M12 4 2.500 20h19L12 4ZM12 10v4.500M12 17.200h.01',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5.500M12 7.800h.01',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  heat: 'M12 3c1 3.500 5 5.500 5 10a5 5 0 0 1-10 0c0-2 .8-3.300 2-4.500.2 1.500 1 2.500 2 3 .2-3-.5-6 1-8.500Z',
  cube: 'M12 3 4 7.500v9L12 21l8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9',
  flat: 'M4 4h16v16H4zM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16',
  reset: 'M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  tight: 'M4 12h5M20 12h-5M7 9l2.500 3L7 15M17 9l-2.500 3 2.500 3',
  loose: 'M9.500 12H3M14.500 12H21M5.500 9 3 12l2.500 3M18.500 9l2.500 3-2.500 3',
  language: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.500 2.500 3.800 5.500 3.800 9s-1.300 6.500-3.800 9c-2.500-2.500-3.800-5.500-3.800-9S9.500 5.500 12 3Z',
  trash: 'M5 7h14M9.500 7V4.500h5V7M7 7l.8 13h8.400L17 7',
  image: 'M4 5h16v14H4zM4 15l4.500-4.500 4 4 2.500-2.500L20 16',
  text: 'M5 6.500V5h14v1.500M12 5v14M9 19h6',
  sparkle: 'M12 3.500 13.800 9l5.700 1.800-5.700 1.800L12 18.500l-1.800-5.900L4.500 10.800 10.200 9 12 3.500ZM18.500 16.500l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z',
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/* ------------------------------------------------------------------ layout */

export function Section({ title, hint, action, children }: { title: string; hint?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="k-section">
      <div className="k-section__head">
        <h3 className="k-section__title">{title}</h3>
        {action}
      </div>
      {hint && <p className="k-section__hint">{hint}</p>}
      {children}
    </section>
  );
}

export function Field({ label, value, children }: { label: string; value?: ReactNode; children: ReactNode }) {
  return (
    <div className="k-field">
      <div className="k-label">
        <span>{label}</span>
        {value !== undefined && <span className="k-label__value num">{value}</span>}
      </div>
      {children}
    </div>
  );
}

export function Disclosure({ title, aside, open, children }: { title: string; aside?: ReactNode; open?: boolean; children: ReactNode }) {
  return (
    <details className="k-disc" open={open}>
      <summary>
        <span>{title}</span>
        <span className="k-row">
          {aside}
          <Icon name="chevron" size={16} />
        </span>
      </summary>
      <div className="k-disc__body">{children}</div>
    </details>
  );
}

/* ------------------------------------------------------------------ inputs */

/** A number box that lets people type freely and commits on Enter or blur. */
function useDraft(value: number, digits: number, commit: (v: number) => void) {
  const shown = value.toFixed(digits);
  // a draft belongs to the value it was started on: once that changes, the box shows the new value
  const [typed, setTyped] = useState<{ on: string; text: string } | null>(null);
  const draft = typed && typed.on === shown ? typed.text : null;
  const setDraft = (text: string | null) => setTyped(text === null ? null : { on: shown, text });
  const done = () => {
    if (draft === null) return;
    const v = Number(draft.replace(',', '.'));
    setDraft(null);
    if (draft.trim() !== '' && Number.isFinite(v) && v.toFixed(digits) !== shown) commit(v);
  };
  return {
    value: draft ?? (document.documentElement.lang === 'en' ? shown : shown.replace('.', ',')),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value),
    onBlur: done,
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
      if (e.key === 'Escape') setDraft(null);
    },
  };
}

export interface SliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  /** digits after the decimal point in the value box */
  digits?: number;
  /** show the value as text instead of an editable box */
  format?: (v: number) => string;
  /** fill from the middle (for sliders that go both ways from zero) */
  center?: boolean;
  onChange: (v: number) => void;
}
export function Slider({ id, label, value, min, max, step = 1, unit, digits = 0, format, center, onChange }: SliderProps) {
  const clampv = (v: number) => Math.min(max, Math.max(min, v));
  const box = useDraft(value, digits, (v) => onChange(clampv(v)));
  const p = ((clampv(value) - min) / (max - min)) * 100;
  return (
    <div className={`k-slider${center ? ' k-slider--center' : ''}`}>
      <label className="k-slider__label" htmlFor={id}>
        {label}
      </label>
      <span className="k-slider__value num">
        {format ? format(value) : <input id={`${id}-n`} inputMode="decimal" aria-label={label} {...box} />}
        {unit && <span className="k-slider__unit">{unit}</span>}
      </span>
      <input id={id} type="range" min={min} max={max} step={step} value={clampv(value)} style={{ '--p': `${p}%` } as CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export interface Option<T extends string> {
  value: T;
  label: string;
  /** a small dot after the label (for "recommended") */
  note?: boolean;
  title?: string;
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Option<T>[]; onChange: (v: T) => void }) {
  return (
    <div className="k-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} title={o.title} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Chips<T extends string>({ label, value, options, onChange, scroll }: { label: string; value: T | null; options: Option<T>[]; onChange: (v: T) => void; scroll?: boolean }) {
  return (
    <div className={`k-chips${scroll ? ' k-chips--scroll' : ''}`} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" className="k-chip" aria-checked={o.value === value} title={o.title} onClick={() => onChange(o.value)}>
          {o.label}
          {o.note && <span className="k-chip__note" />}
        </button>
      ))}
    </div>
  );
}

export function Swatches({ label, value, colors, onChange, custom = true }: { label: string; value: string; colors: string[]; onChange: (hex: string) => void; custom?: boolean }) {
  const id = useId();
  const known = colors.some((c) => c.toLowerCase() === value.toLowerCase());
  return (
    <div className="k-swatches" role="radiogroup" aria-label={label}>
      {colors.map((c) => (
        <button key={c} type="button" role="radio" className="k-swatch" aria-checked={c.toLowerCase() === value.toLowerCase()} aria-label={c} style={{ '--c': c } as CSSProperties} onClick={() => onChange(c)} />
      ))}
      {custom && (
        <span className="k-swatch k-swatch--custom" role="radio" aria-checked={!known} style={known ? undefined : ({ background: value } as CSSProperties)}>
          <input id={id} type="color" value={value} aria-label={label} onChange={(e) => onChange(e.target.value)} />
        </span>
      )}
    </div>
  );
}

export function Toggle({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="k-toggle" htmlFor={id}>
      <span>{label}</span>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="k-toggle__track" />
    </label>
  );
}

export function Button({ children, onClick, kind = 'ghost', disabled, title, icon }: { children: ReactNode; onClick: () => void; kind?: 'primary' | 'ghost' | 'quiet'; disabled?: boolean; title?: string; icon?: IconName }) {
  return (
    <button type="button" className={`k-btn k-btn--${kind}`} onClick={onClick} disabled={disabled} title={title}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

export function IconButton({ icon, label, onClick, pressed }: { icon: IconName; label: string; onClick: () => void; pressed?: boolean }) {
  return (
    <button type="button" className="k-icon-btn" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick}>
      <Icon name={icon} />
    </button>
  );
}

/**
 * One measurement: a label, a cm box, and an optional button beside it (a lock, a reset).
 * `set` marks a value the person fixed by hand.
 */
export function NumberField({ id, label, sub, value, unit = 'cm', digits = 1, min, max, set, onCommit, aside }: { id: string; label: string; sub?: string; value: number; unit?: string; digits?: number; min?: number; max?: number; set?: boolean; onCommit: (v: number) => void; aside?: { icon: IconName; label: string; onClick: () => void } }) {
  const box = useDraft(value, digits, (v) => onCommit(Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v))));
  return (
    <div className={`k-number${set ? ' k-number--set' : ''}`}>
      <label className="k-number__label" htmlFor={id}>
        {label}
        {sub && <small>{sub}</small>}
      </label>
      <span className="k-number__box num">
        <input id={id} inputMode="decimal" {...box} />
        <span>{unit}</span>
      </span>
      {aside ? (
        <button type="button" className="k-number__aside" aria-label={aside.label} title={aside.label} onClick={aside.onClick}>
          <Icon name={aside.icon} size={16} />
        </button>
      ) : (
        <span />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ fit */

export type Tone = 'small' | 'tight' | 'good' | 'loose' | 'big' | 'short' | 'long';
const TONE_ICON: Record<Tone, IconName> = { small: 'alert', tight: 'tight', good: 'check', loose: 'loose', big: 'loose', short: 'up', long: 'down' };

/** A verdict as colour, shape and words. `severe` paints it red whatever the tone. */
export function Pill({ tone, children, severe }: { tone: Tone; children: ReactNode; severe?: boolean }) {
  return (
    <span className={`k-pill tone-${tone}${severe ? ' tone-sev3' : ''}`}>
      <Icon name={severe ? 'alert' : TONE_ICON[tone]} size={13} />
      {children}
    </span>
  );
}
