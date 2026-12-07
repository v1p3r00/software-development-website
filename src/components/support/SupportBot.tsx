import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { stripLang } from '../../i18n/paths';
import { isLandingStage } from '../../data/landings';
import { SUPPORT_EVENT } from './open';
import type { SupportRequest } from './open';
import './support.css';

// the conversation (and the site index it searches) is only fetched on the first open
const loadPanel = () => import('./SupportPanel');
const SupportPanel = lazy(loadPanel);

const OPEN_KEY = 'dm.support.open';

/** pages that are full-screen tools: a corner button would sit on top of their controls */
export function floatingHidden(path: string) {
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
 * The chat panel. It has no corner button of its own any more (that place is the
 * Facebook follow button, David's call on 2026-12-07): it opens only from the buttons
 * that ask for it, such as "Start a project" on the portfolio and industry pages. The
 * panel stays mounted once opened, so the conversation survives closing it and moving
 * between pages.
 */
export default function SupportBot() {
  const path = stripLang(useLocation().pathname);
  const hidden = floatingHidden(path);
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

  if (hidden || !mounted) return null;
  return (
    <Suspense fallback={null}>
      <SupportPanel open={open} onClose={close} request={request} />
    </Suspense>
  );
}
