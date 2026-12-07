import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { useGrowth } from '../../i18n/growth';
import { stripLang } from '../../i18n/paths';
import { useScrollFrame } from '../../hooks/useMisc';
import { useTheme } from '../../hooks/useTheme';
import { useGoToSection } from '../../hooks/useGoToSection';
import { RUBRICS } from '../../data/news';
import { LOCALE } from '../../data/articles';
import { site } from '../../data/site';
import { labs } from '../../data/labs';
import { PORTFOLIO, SEARCH, parseListPath, sectionPath } from '../../lib/routes';
import { SearchPage } from '../../pages/lazy';
import { JOBS_SEO } from '../../data/jobsSeo';
import { track } from '../../lib/track';
import LanguageSwitcher from '../LanguageSwitcher';
import { useRubricName } from './Teaser';
import LogoMark from './LogoMark';
import { cx } from '../ui';

/** today's date on the site's clock, written out like a newspaper dateline */
function Dateline({ className = '' }: { className?: string }) {
  const { lang } = useI18n();
  const [text, setText] = useState('');
  // set after hydration: the prerendered page does not know the reader's day
  useEffect(() => {
    setText(new Date().toLocaleDateString(LOCALE[lang], { timeZone: site.timezone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  }, [lang]);
  return <span className={className}>{text || ' '}</span>;
}

function Wordmark({ compact }: { compact: boolean }) {
  const { lp } = useI18n();
  // the row also holds the search, theme, contact and menu buttons: on small phones the
  // name scales with the screen, and it reaches full size only from lg, where all of them fit
  const size = compact ? 'text-[clamp(0.8rem,4.1vw,1.12rem)] sm:text-[1.35rem]' : 'text-[clamp(0.8rem,4.1vw,1.12rem)] sm:text-[1.5rem] lg:text-[1.9rem]';
  return (
    <Link to={lp('/')} className="group flex shrink-0 items-center gap-1.5 sm:gap-3" aria-label={`${site.domain}: ${site.name}`}>
      <LogoMark className={cx('transition-[width,height] duration-300', compact ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-7 w-7 sm:h-9 sm:w-9 lg:h-11 lg:w-11')} />
      <span className="flex items-baseline">
        <span className={cx('font-serif font-bold leading-none tracking-[-0.02em] text-text transition-[font-size] duration-300', size)}>SoftwareDevelopment</span>
        <span className={cx('font-serif font-bold leading-none text-accent transition-[font-size] duration-300', size)}>.hu</span>
      </span>
    </Link>
  );
}

const ThemeIcon = ({ dark }: { dark: boolean }) => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
    <circle cx="8" cy="8" r="4.5" stroke="currentColor" />
    {dark ? <path d="M8 3.5A4.5 4.5 0 0 1 8 12.5z" fill="currentColor" /> : <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M13 3l-1 1M4 12l-1 1" stroke="currentColor" />}
  </svg>
);

/**
 * The newspaper header of every regular page: a thin dateline bar, the masthead,
 * and the rubric bar (front page, the news and topic rubrics, the portfolio and the
 * contact button). Interactive projects and landing pages keep their own header.
 */
export default function NewsHeader() {
  const { t, lp, lang } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const path = stripLang(pathname);
  const goTo = useGoToSection();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useScrollFrame(() => setCompact(window.scrollY > 40));
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // the rubric of the list being read
  const topic = parseListPath(path)?.rubric ?? null;
  const onFront = path === '/';
  const onPortfolio = path.startsWith('/portfolio') || path.startsWith('/project');

  const rubricLinks = [
    { key: 'front', label: g.front.frontPage, to: lp('/'), on: onFront },
    ...RUBRICS.map((r) => ({ key: r, label: rubricName(r, true), to: lp(sectionPath(r)), on: topic === r })),
    { key: 'jobs', label: JOBS_SEO[lang].label, to: lp('/jobs/'), on: path.startsWith('/jobs') },
  ];

  const contact = (place: string) => (e: React.MouseEvent) => {
    track('contact_cta_click', { place });
    setOpen(false);
    goTo('contact')(e);
  };

  return (
    <header ref={headerRef} style={{ viewTransitionName: 'site-header' }} className={cx('site-header news-header fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-sm', compact && 'is-compact')}>
      {/* dateline bar: hidden once the page scrolls */}
      <div className={cx('hidden overflow-hidden border-b border-line transition-[max-height,opacity] duration-300 xl:block', compact ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100')}>
        <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-4 px-4 text-[12.5px] text-muted sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Dateline className="shrink-0 capitalize text-text" />
            <span className="hidden truncate lg:inline">· {g.front.tagline}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <a href={lp('/feed.xml')} className="hover:text-accent">
              RSS
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* masthead + rubric bar */}
      <div className={cx('mx-auto flex max-w-[1320px] items-center gap-2 px-4 transition-[padding] duration-300 sm:gap-4 sm:px-6 lg:px-8', compact ? 'py-1.5' : 'py-2 sm:py-3')}>
        <Wordmark compact={compact} />

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          {/* the search page; ⌘K / Ctrl+K still opens the quick palette */}
          <Link to={lp(SEARCH)} onMouseEnter={() => void SearchPage.preload()} onFocus={() => void SearchPage.preload()} aria-label={g.hub.searchTitle} title={`${g.hub.searchTitle} (${t.ux.searchHint})`} className="nh-icon">
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4.5 4.5" strokeLinecap="round" />
            </svg>
          </Link>
          <button type="button" onClick={toggle} aria-label={t.palette.theme} title={t.palette.theme} className="nh-icon max-md:hidden">
            <ThemeIcon dark={theme === 'dark'} />
          </button>
          <a href={`${lp(PORTFOLIO)}#contact`} onClick={contact('header')} className="nw-btn ml-2 !min-h-[40px] max-sm:!hidden">
            <span className="max-lg:hidden">{g.nav.cta}</span>
            <span className="lg:hidden">{g.nav.ctaShort}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={open ? 'news-menu' : undefined}
            aria-label={open ? t.nav.close : t.nav.menu}
            className="nh-icon xl:hidden"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
              {open ? <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" /> : <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.4" />}
            </svg>
          </button>
        </div>
      </div>

      {/* the rubrics as a strip under the masthead (scrolls sideways where it does not fit) */}
      <nav aria-label={g.front.frontPage} className="nh-strip border-t border-line">
        <div className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-3 sm:px-5">
          {rubricLinks.map((l) => (
            <Link key={l.key} to={l.to} aria-current={l.on ? 'page' : undefined} className={cx('nh-link shrink-0', l.on && 'is-on')}>
              {l.label}
            </Link>
          ))}
          <Link to={lp(PORTFOLIO)} aria-current={onPortfolio ? 'page' : undefined} className={cx('nh-link shrink-0', onPortfolio && 'is-on')}>
            {g.nav.portfolio}
          </Link>
        </div>
      </nav>

      {/* menu panel (below xl), rendered only when open: closed it would add 14 KB to every prerendered page */}
      {open && (
        <div id="news-menu" className="max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain border-t border-line bg-bg xl:hidden">
          <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-6 sm:grid-cols-2 sm:px-8">
            <div>
              <p className="nw-box-title">{g.front.frontPage}</p>
              <ul className="mt-2">
                {rubricLinks.map((l) => (
                  <li key={l.key}>
                    <Link to={l.to} onClick={() => setOpen(false)} className="block border-b border-line py-3 font-serif text-xl font-semibold hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="nw-box-title">{g.nav.portfolio}</p>
              <ul className="mt-2">
                {[
                  ['projects', g.nav.work],
                  ['services', g.nav.services],
                  ['interactive', g.demos.pageTitle],
                  ['about', g.nav.about],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`${lp(PORTFOLIO)}#${id}`}
                      onClick={(e) => {
                        setOpen(false);
                        goTo(id)(e);
                      }}
                      className="block border-b border-line py-3 font-serif text-xl font-semibold hover:text-accent"
                    >
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link to={lp('/website-check/')} onClick={() => setOpen(false)} className="flex items-baseline justify-between border-b border-line py-3 font-serif text-xl font-semibold hover:text-accent">
                    {g.nav.websiteCheck}
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-accent">{g.nav.free}</span>
                  </Link>
                </li>
              </ul>
              <p className="nw-box-title mt-8">{g.nav.demosDev}</p>
              <ul className="mt-2 grid gap-1">
                {labs
                  .filter((l) => ['course', 'interview', 'cv'].includes(l.id))
                  .map((l) => (
                    <li key={l.id}>
                      <Link to={lp(l.path)} onClick={() => setOpen(false)} className="block py-1.5 text-[15px] text-muted hover:text-accent">
                        {l.title[lang]}
                      </Link>
                    </li>
                  ))}
              </ul>
              <a href={`${lp(PORTFOLIO)}#contact`} onClick={contact('menu')} className="nw-btn mt-8 w-full">
                {g.nav.cta}
              </a>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <a href={`mailto:${site.email}`} className="break-all text-[13.5px] text-muted hover:text-accent">
                  {site.email}
                </a>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={toggle} aria-label={t.palette.theme} className="nh-icon border-line">
                    <ThemeIcon dark={theme === 'dark'} />
                  </button>
                  <LanguageSwitcher />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
