import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useServicesCopy } from '../i18n/servicesPage';
import { useGoToSection } from '../hooks/useGoToSection';
import { site } from '../data/site';
import { RUBRICS } from '../data/news';
import { featuredIndustries } from '../data/featuredIndustries';
import { useCursorPref } from '../hooks/useCursorPref';
import { SERVICES, sectionPath } from '../lib/routes';
import { JOBS_SEO } from '../data/jobsSeo';
import { useRubricName } from './news/Teaser';
import LogoMark from './news/LogoMark';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 border-t-2 border-text pt-2 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-text">{title}</h2>
      <ul className="space-y-2 text-[14.5px]">{children}</ul>
    </div>
  );
}

const linkCls = 'text-muted transition-colors hover:text-accent';

/** Newspaper footer: masthead, the rubrics, the services, the free tools and the industry pages. */
export default function Footer() {
  const { t, lp, lang } = useI18n();
  const g = useGrowth();
  const sv = useServicesCopy();
  const rubricName = useRubricName();
  const goTo = useGoToSection();
  const [cursorFx, setCursorFx] = useCursorPref();
  const year = new Date().getFullYear();

  const services: [string, string][] = [
    ...sv.services.map((x): [string, string] => [`service-${x.id}`, x.title]),
    ['process', sv.processTitle],
    ['contact', t.nav.contact],
  ];
  const tools: [string, string][] = [
    ['/website-check/', g.nav.websiteCheck],
    ['/interview/', t.nav.interview],
    ['/cv-maker/', t.palette.goCv],
    ['/course/', t.palette.goCourse],
  ];

  return (
    <footer className="site-footer relative mt-10 border-t-4 border-text bg-surface2">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <Link to={lp('/')} className="flex items-center gap-3" aria-label={site.domain}>
            <LogoMark className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
            {/* scales down on small phones so the name never runs past the screen */}
            <span className="font-serif text-[clamp(1.1rem,5.6vw,1.7rem)] font-bold leading-none tracking-[-0.02em] text-text">
              SoftwareDevelopment<span className="text-accent">.hu</span>
            </span>
          </Link>
          <p className="max-w-[52ch] text-[14px] leading-relaxed text-muted sm:text-right">
            {g.front.tagline}. {g.footer.editor}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 md:grid-cols-4">
          <Column title={g.footer.rubrics}>
            {RUBRICS.map((r) => (
              <li key={r}>
                <Link to={lp(sectionPath(r))} className={linkCls}>
                  {rubricName(r)}
                </Link>
              </li>
            ))}
            <li>
              <Link to={lp('/jobs/')} className={linkCls}>
                {JOBS_SEO[lang].label}
              </Link>
            </li>
            <li>
              <Link to={lp('/articles/')} className={linkCls}>
                {g.front.archive}
              </Link>
            </li>
          </Column>

          <Column title={sv.kicker}>
            {services.map(([id, label]) => (
              <li key={id}>
                <a href={`${lp(SERVICES)}#${id}`} onClick={goTo(id)} className={linkCls}>
                  {label}
                </a>
              </li>
            ))}
          </Column>

          <Column title={g.footer.tools}>
            {tools.map(([to, label]) => (
              <li key={to}>
                <Link to={lp(to)} className={linkCls}>
                  {label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title={g.footer.industries}>
            {featuredIndustries.map((ind) => (
              <li key={ind.slug}>
                <Link to={lp(`/industries/${ind.slug}/`)} className={linkCls}>
                  {ind.nav[lang]}
                </Link>
              </li>
            ))}
            <li>
              <Link to={lp('/industries/')} className="font-semibold text-text transition-colors hover:text-accent">
                {{ en: 'All industries', hu: 'Összes iparág', sk: 'Všetky odvetvia' }[lang]}
              </Link>
            </li>
          </Column>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5 text-[13px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.brand}. {t.footer.rights}
          </span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-muted">{g.footer.follow}:</span>
            <a href={site.facebook} target="_blank" rel="noreferrer" className={linkCls}>
              Facebook
            </a>
            {site.links.map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={linkCls}>
                {l.label}
              </a>
            ))}
            <a href={lp('/feed.xml')} className={linkCls}>
              RSS
            </a>
            <button type="button" aria-pressed={cursorFx} onClick={() => setCursorFx(!cursorFx)} className="hidden transition-colors hover:text-accent lg:inline">
              {t.ux.cursorFx}: {cursorFx ? t.ux.cursorOn : t.ux.cursorOff}
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
