import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { stripLang } from '../../i18n/paths';
import { isLandingStage } from '../../data/landings';
import { cx } from '../ui';
import { TEXT } from './text';
import { SUPPORT_EVENT } from './open';
import type { SupportRequest } from './open';
import './support.css';

// the conversation (and the site index it searches) is only fetched on the first open
const loadPanel = () => import('./SupportPanel');
const SupportPanel = lazy(loadPanel);

const OPEN_KEY = 'dm.support.open';

/** pages that are full-screen tools: the button would sit on top of their controls */
export function supportHidden(path: string) {
  const p = path.endsWith('/') ? path : `${path}/`;
  return (
    isLandingStage(path) ||
    ['/garage-designer/', '/shirt-designer/', '/camera-study/', '/cv-maker/'].some((x) => p.startsWith(x)) ||
    /^\/course\/[^/]+\//.test(p) ||
    /^\/interview\/[^/]+\//.test(p)
  );
}

const session = {
  get: (k: string) => {
    try {
      return window.sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      window.sessionStorage.setItem(k, v);
    } catch {
      /* ignore */
    }
  },
};

/**
 * The round button in the bottom-right corner and the chat panel. No unread badge and no
 * pop-up teaser: the chat only opens when the visitor asks for it. The panel stays
 * mounted once opened, so the conversation survives closing it and moving between pages.
 */
export default function SupportBot() {
  const { lang } = useI18n();
  const T = TEXT[lang];
  const path = stripLang(useLocation().pathname);
  const hidden = supportHidden(path);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // reopen after a reload if it was open
  useEffect(() => {
    if (session.get(OPEN_KEY) === '1') {
      setMounted(true);
      setOpen(true);
    }
  }, []);
  useEffect(() => session.set(OPEN_KEY, open ? '1' : '0'), [open]);

  // warm the panel up in idle time, so the first open is instant
  useEffect(() => {
    const id = window.setTimeout(() => void loadPanel(), 9000);
    return () => window.clearTimeout(id);
  }, []);

  const toggle = () => {
    setMounted(true);
    setOpen((v) => !v);
  };
  const close = useCallback(() => setOpen(false), []);

  // other parts of the site can open the chat, e.g. a "Start a project" button
  const [request, setRequest] = useState<{ n: number; interest?: string } | null>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<SupportRequest>).detail ?? {};
      setMounted(true);
      setOpen(true);
      setRequest((r) => ({ n: (r?.n ?? 0) + 1, interest: d.interest }));
    };
    window.addEventListener(SUPPORT_EVENT, on);
    return () => window.removeEventListener(SUPPORT_EVENT, on);
  }, []);

  if (hidden) return null;
  return (
    <>
      <button
        type="button"
        onClick={toggle}
        onPointerEnter={() => void loadPanel()}
        aria-expanded={open}
        aria-label={open ? T.close : T.launcher}
        title={open ? T.close : T.launcher}
        data-cursor="follow"
        className={cx(
          'support-launcher group fixed bottom-5 right-5 z-[45] grid h-14 w-14 place-items-center rounded-full border bg-surface text-text shadow-lg transition-[transform,border-color] duration-300 ease-tech hover:-translate-y-0.5 hover:border-accent sm:bottom-6 sm:right-6',
          open ? 'border-accent' : 'border-line-strong',
          open && 'max-sm:hidden',
        )}
      >
        {open ? (
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M4 5.5h16v10H9.5L5.5 19v-3.5H4z" strokeLinejoin="round" />
            <path d="M8 9.5l2 1.5-2 1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path className="support-caret" d="M12.5 12.5h3.5" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {mounted && (
        <Suspense fallback={null}>
          <SupportPanel open={open} onClose={close} request={request} />
        </Suspense>
      )}
    </>
  );
}
