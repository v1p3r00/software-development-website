import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { FitReport } from './engine/garment';
import { Human, type Measures } from './engine/human';
import { POSES } from './engine/pose';
import { Studio, type ViewMode } from './engine/viewer';
import { DICT, verdict, type TabId } from './i18n';
import { createPrintCanvases, usePrintSync } from './print/print';
import { PrintPanel } from './print/PrintPanel';
import type { AppState, Lang } from './state';
import { loadInitial, save } from './store';
import { BodyPanel } from './ui/BodyPanel';
import { FitPanel } from './ui/FitPanel';
import { PantsPanel, ShoesPanel, TopPanel } from './ui/GarmentPanels';
import { Button, Chips, Icon, IconButton, Pill, Segmented, type IconName } from './ui/kit';
import type { PanelProps } from './ui/panel';
import { Dims2D, Grid2D } from './view2d/Dims2D';

/** the phone layout, where the view switch needs shorter words */
const narrow = window.matchMedia('(max-width: 959.98px)');
const onNarrow = (cb: () => void) => {
  narrow.addEventListener('change', cb);
  return () => narrow.removeEventListener('change', cb);
};

const TABS: { id: TabId; icon: IconName }[] = [
  { id: 'body', icon: 'body' },
  { id: 'top', icon: 'top' },
  { id: 'pants', icon: 'pants' },
  { id: 'shoes', icon: 'shoe' },
  { id: 'print', icon: 'print' },
  { id: 'fit', icon: 'ruler' },
];
const DATA_BYTES = 1_440_000;

const initial = loadInitial();
document.documentElement.lang = initial.lang;

function hasWebgl() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

interface Result {
  measures: Measures;
  fit: FitReport;
  kgRange: [number, number];
}

export function App() {
  const [state, setState] = useState<AppState>(initial.state);
  const [lang, setLang] = useState<Lang>(initial.lang);
  const [tab, setTab] = useState<TabId>('body');
  const [open, setOpen] = useState(true);
  const [studio, setStudio] = useState<Studio | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [progress, setProgress] = useState(0);
  const [problem, setProblem] = useState<'webgl' | 'load' | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [tick, setTick] = useState(0);
  const [shot, setShot] = useState<string | null>(null);
  const [prints] = useState(createPrintCanvases);
  const canvas = useRef<HTMLCanvasElement>(null);
  const panelBody = useRef<HTMLDivElement>(null);
  const phone = useSyncExternalStore(onNarrow, () => narrow.matches);
  const t = DICT[lang];
  const flat = state.view !== '3d';

  /* the studio: load the body data, then build the scene */
  useEffect(() => {
    if (!hasWebgl()) {
      setProblem('webgl');
      return;
    }
    let gone = false;
    let made: Studio | null = null;
    let bytes = 0;
    Human.load('./', (n) => {
      bytes += n;
      if (!gone) setProgress(Math.min(1, bytes / DATA_BYTES));
    }).then(
      (human) => {
        if (gone || !canvas.current) return;
        try {
          made = new Studio(canvas.current, human, './', prints);
          setStudio(made);
        } catch (e) {
          console.error(e);
          setProblem('webgl');
        }
      },
      (e) => {
        console.error(e);
        if (!gone) setProblem('load');
      },
    );
    return () => {
      gone = true;
      made?.dispose();
      setStudio(null);
    };
  }, [prints, attempt]);

  /* every change goes to the studio, at most once per frame */
  const latest = useRef(state);
  const pending = useRef(0);
  const range = useRef<{ key: string; value: [number, number] }>({ key: '', value: [40, 160] });
  const applyNow = useCallback((s: Studio) => {
    pending.current = 0;
    const { body, top, pants, look, pose, view, heat } = latest.current;
    const r = s.apply({ body, top, pants, look, pose, view, heat });
    const key = JSON.stringify({ ...body, kg: 0, weight: 0 });
    if (key !== range.current.key) range.current = { key, value: s.human.kgRange(body) };
    setResult({ ...r, kgRange: range.current.value });
  }, []);
  useEffect(() => {
    // tells the screenshot tests that the figure is dressed and the panels are up
    if (result) (window as unknown as { ready: boolean }).ready = true;
  }, [result]);
  const { body, top, pants, look, pose, view, heat } = state;
  useEffect(() => {
    latest.current = state;
    if (studio && !pending.current) pending.current = requestAnimationFrame(() => applyNow(studio));
    // print changes go through usePrintSync
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studio, applyNow, body, top, pants, look, pose, view, heat]);
  useEffect(
    () => () => {
      cancelAnimationFrame(pending.current);
      pending.current = 0;
    },
    [studio],
  );
  usePrintSync(studio, prints, state.print);

  /* the flat views draw their dimension lines from the studio's camera */
  useEffect(() => {
    if (!studio || !flat) return;
    let raf = 0;
    const bump = () => {
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        setTick((n) => n + 1);
      });
    };
    studio.onFrame = bump;
    bump();
    return () => {
      studio.onFrame = null;
      cancelAnimationFrame(raf);
    };
  }, [studio, flat]);

  useEffect(() => {
    document.title = t.app;
  }, [t]);
  useEffect(() => {
    const id = setTimeout(() => save(state, lang), 300);
    const now = () => save(state, lang);
    window.addEventListener('pagehide', now);
    return () => {
      clearTimeout(id);
      window.removeEventListener('pagehide', now);
    };
  }, [state, lang]);

  const set = useCallback<PanelProps['set']>((key, patch) => setState((s) => ({ ...s, [key]: { ...s[key], ...patch } })), []);
  const go = (id: TabId) => {
    setTab(id);
    setOpen(true);
    panelBody.current?.scrollTo(0, 0);
  };
  const pickLang = (l: Lang) => {
    // number boxes read the page language for their decimal sign, so it changes before the render
    document.documentElement.lang = l;
    setLang(l);
  };
  const setHeat = (v: boolean) => setState((s) => ({ ...s, heat: v }));

  const props: PanelProps | null = result && { state, set, t, lang, measures: result.measures, fit: result.fit };
  const fit = result?.fit;
  const alarm = fit ? Math.max(fit.topSev, fit.pantsSev) >= 2 : false;

  return (
    <div className={`app${open ? '' : ' app--closed'}`}>
      <main className="stage" aria-label={t.tagline}>
        <div className={`stage__view${flat ? ' stage__view--flat' : ''}`}>
          {studio && fit && flat && <Grid2D studio={studio} tick={tick} />}
          <canvas ref={canvas} className="stage__canvas" key={attempt} />
          {studio && fit && flat && <Dims2D studio={studio} top={state.top} pants={state.pants} fit={fit} side={state.view === 'back' ? 'back' : 'front'} lang={lang} tick={tick} />}
        </div>

        <header className="stage__brand">
          <h1>{t.app}</h1>
          <div className="langs" role="radiogroup" aria-label={t.language}>
            {(['hu', 'en', 'sk'] as const).map((l) => (
              <button key={l} type="button" role="radio" aria-checked={l === lang} onClick={() => pickLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        {props && fit && (
          <>
            <div className="stage__views">
              <Segmented<ViewMode>
                label={t.view.label}
                value={state.view}
                options={[
                  { value: '3d', label: t.view.d3 },
                  { value: 'front', label: phone ? t.view.frontShort : t.view.front, title: t.view.front },
                  { value: 'back', label: phone ? t.view.backShort : t.view.back, title: t.view.back },
                ]}
                onChange={(v) => setState((s) => ({ ...s, view: v }))}
              />
            </div>
            <div className="stage__tools">
              {!flat && (
                <>
                  <AngleButton side="front" label={t.angle.front} onClick={() => studio?.lookFrom(0)} />
                  <AngleButton side="side" label={t.angle.side} onClick={() => studio?.lookFrom(90)} />
                  <AngleButton side="back" label={t.angle.back} onClick={() => studio?.lookFrom(180)} />
                  <IconButton
                    icon="reset"
                    label={t.resetCam}
                    onClick={() => {
                      studio?.frame(true);
                      studio?.draw();
                    }}
                  />
                </>
              )}
              <IconButton icon="heat" label={t.heat} pressed={state.heat} onClick={() => setHeat(!state.heat)} />
              <IconButton icon="camera" label={t.save} onClick={() => studio && setShot(studio.snapshot())} />
            </div>
            <div className="stage__foot">
              <div className="stage__fit" aria-live="polite">
                <button type="button" onClick={() => go('fit')}>
                  <Pill tone={fit.topTone} severe={fit.topSev === 3}>
                    {t.topWord}: {verdict(t, fit.topTone, fit.topSev)}
                  </Pill>
                </button>
                <button type="button" onClick={() => go('fit')}>
                  <Pill tone={fit.pantsTone} severe={fit.pantsSev === 3}>
                    {t.pantsWord}: {verdict(t, fit.pantsTone, fit.pantsSev)}
                  </Pill>
                </button>
              </div>
              {!flat && (
                <div className="stage__poses">
                  <Chips scroll label={t.poseLabel} value={state.pose} options={POSES.map((p) => ({ value: p, label: t.poses[p] }))} onChange={(p) => setState((s) => ({ ...s, pose: p }))} />
                </div>
              )}
            </div>
          </>
        )}

        {!result && !problem && (
          <div className="loading" role="status">
            <div className="loading__bar">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
            <p>{t.loading}</p>
          </div>
        )}
        {problem && (
          <div className="loading" role="alert">
            <p>{problem === 'webgl' ? t.noWebgl : t.loadError}</p>
            {problem === 'load' && (
              <Button
                kind="primary"
                onClick={() => {
                  setProblem(null);
                  setProgress(0);
                  setAttempt((n) => n + 1);
                }}
              >
                {t.retry}
              </Button>
            )}
          </div>
        )}
      </main>

      <aside className="panel">
        <div className="panel__head">
          <h2>{t.tabs[tab]}</h2>
          <button type="button" className="panel__fold" aria-expanded={open} aria-controls="panel-body" aria-label={open ? t.sheetClose : t.sheetOpen} onClick={() => setOpen(!open)}>
            <Icon name="chevron" size={20} />
          </button>
        </div>
        <nav className="tabs" role="tablist">
          {TABS.map((x) => (
            <button key={x.id} id={`tab-${x.id}`} type="button" role="tab" aria-selected={x.id === tab} aria-controls="panel-body" onClick={() => go(x.id)}>
              <Icon name={x.icon} size={20} />
              <span>{t.tabs[x.id]}</span>
              {x.id === 'fit' && alarm && <i className="tabs__dot" />}
            </button>
          ))}
        </nav>
        <div className="panel__body" id="panel-body" role="tabpanel" aria-labelledby={`tab-${tab}`} ref={panelBody}>
          {props && result && (
            <>
              {tab === 'body' && <BodyPanel {...props} kgRange={result.kgRange} />}
              {tab === 'top' && <TopPanel {...props} />}
              {tab === 'pants' && <PantsPanel {...props} />}
              {tab === 'shoes' && <ShoesPanel {...props} />}
              {tab === 'print' && <PrintPanel value={state.print} onChange={(print) => setState((s) => ({ ...s, print }))} lang={lang} kind={state.top.kind} />}
              {tab === 'fit' && <FitPanel {...props} onHeat={setHeat} />}
            </>
          )}
        </div>
      </aside>

      {shot && (
        <Modal title={t.saveTitle} close={t.close} onClose={() => setShot(null)}>
          <img className="modal__img" src={shot} alt={t.saveTitle} />
          <p className="k-note">{t.saveNote}</p>
          <a className="k-btn k-btn--primary" href={shot} download="polotervezo.png">
            {t.download}
          </a>
        </Modal>
      )}
    </div>
  );
}

/** A bust from the angle the button gives: two eyes in front, a nose from the side, only hair from behind. */
function AngleButton({ side, label, onClick }: { side: 'front' | 'side' | 'back'; label: string; onClick: () => void }) {
  return (
    <button type="button" className="k-icon-btn" aria-label={label} title={label} onClick={onClick}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {side === 'side' ? (
          <>
            <path d="M15.800 6.500c0-2.300-1.700-3.700-4-3.700-2.600 0-4.300 1.900-4.300 4.400s1.700 4.800 4.300 4.800c2.400 0 3.700-1.200 3.800-2.900l1.700-.5-1.500-2.100Z" />
            <path d="M7.500 21c0-3.500 1.700-5.500 4.500-5.500s4.500 2 4.500 5.500" />
          </>
        ) : (
          <>
            <circle cx="12" cy="7.300" r="4.600" fill={side === 'back' ? 'currentColor' : 'none'} />
            {side === 'front' && <path d="M10.300 7h.01M13.700 7h.01" strokeWidth="2.200" />}
            <path d="M4 21c.3-3.600 2.800-5.500 8-5.500s7.700 1.900 8 5.500" />
          </>
        )}
      </svg>
    </button>
  );
}

function Modal({ title, close, onClose, children }: { title: string; close: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    // the backdrop is the dialog element itself: a click on it closes
    <dialog ref={ref} className="modal" aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal__in">
        <div className="modal__head">
          <h2>{title}</h2>
          <IconButton icon="close" label={close} onClick={onClose} />
        </div>
        {children}
      </div>
    </dialog>
  );
}
