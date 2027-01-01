/** Loading and saving what the person set up. Storage can be blocked or full: the app works without it. */
import { defaultState, type AppState, type Lang } from './state';

const KEY = 'polotervezo:v1';
interface Saved {
  lang?: Lang;
  state?: Partial<AppState>;
}
const isLang = (v: unknown): v is Lang => v === 'hu' || v === 'en' || v === 'sk';

function read(): Saved {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return v && typeof v === 'object' ? (v as Saved) : {};
  } catch {
    return {};
  }
}

export function loadInitial(): { state: AppState; lang: Lang } {
  const saved = read();
  const s = saved.state ?? {};
  const d = defaultState();
  const state: AppState = {
    ...d,
    body: { ...d.body, ...s.body, mods: { ...s.body?.mods }, locks: { ...s.body?.locks } },
    top: { ...d.top, ...s.top },
    pants: { ...d.pants, ...s.pants },
    look: { ...d.look, ...s.look },
    print: { front: { ...d.print.front, ...s.print?.front }, back: { ...d.print.back, ...s.print?.back } },
  };
  const q = new URLSearchParams(location.search).get('lang');
  const nav = (navigator.language || '').slice(0, 2).toLowerCase();
  const lang: Lang = isLang(q) ? q : isLang(saved.lang) ? saved.lang : isLang(nav) ? nav : 'en';
  return { state, lang };
}

export function save(state: AppState, lang: Lang) {
  // the next visit starts in the plain 3D view, dressed the same
  const slim: Saved = { lang, state: { ...state, view: '3d', heat: false, pose: 'stand' } };
  try {
    localStorage.setItem(KEY, JSON.stringify(slim));
  } catch {
    try {
      const { front, back } = state.print;
      slim.state!.print = { front: { ...front, image: null }, back: { ...back, image: null } };
      localStorage.setItem(KEY, JSON.stringify(slim));
    } catch {
      /* storage is blocked: nothing to do */
    }
  }
}
