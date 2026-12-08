import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ContactTerminal, { presetContactType } from '../components/ContactTerminal';
import { labs } from '../data/labs';
import { useI18n } from '../i18n';
import { useServicesCopy } from '../i18n/servicesPage';
import type { ServiceId } from '../i18n/servicesPage';
import { useSeo } from '../hooks/useSeo';
import { useGoToSection } from '../hooks/useGoToSection';
import { scrollToSection } from '../lib/scrollToSection';
import { SERVICES } from '../lib/routes';
import { track } from '../lib/track';

/** the section names of the old portfolio page, so shared links like /portfolio/#about still land somewhere useful */
const OLD_SECTIONS: Record<string, string> = { projects: 'services', stack: 'services', about: 'process', interactive: 'demos', home: 'top' };

/** the demos that show the services at work (the developer tools are elsewhere) */
const DEMO_IDS = ['landing', 'modernization', 'garage', 'shirt', 'camera'];

function ServiceIcon({ id }: { id: ServiceId }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 text-accent" aria-hidden>
      {id === 'website' && (
        <g {...common}>
          <rect x="4" y="7" width="32" height="24" rx="1.5" />
          <path d="M4 13h32M8 10h.01M11 10h.01M14 10h.01M14 35h12M20 31v4" />
          <path d="M9 18h12M9 22h8M25 18h6v8h-6z" />
        </g>
      )}
      {id === 'webapp' && (
        <g {...common}>
          <rect x="4" y="7" width="32" height="26" rx="1.5" />
          <path d="M12 7v26M4 13h8M4 18h8M4 23h8" />
          <path d="M16 13h16M16 19h16M16 25h16M24 13v18" />
        </g>
      )}
      {id === 'mobile' && (
        <g {...common}>
          <rect x="12" y="3" width="16" height="34" rx="2.5" />
          <path d="M18 7h4M19 33h2" />
          <path d="M16 13h8M16 17h8M16 21h5" />
        </g>
      )}
      {id === 'brand' && (
        <g {...common}>
          <circle cx="15" cy="16" r="9" />
          <path d="M22 26l9-14 5 3-9 14z" />
          <path d="M6 34h12M22 34h6" />
          <circle cx="15" cy="16" r="3" />
        </g>
      )}
    </svg>
  );
}

/**
 * The services page: website, web app, mobile app and brand identity, how the work goes,
 * what every project includes, demos to try, and the contact form. The site speaks as a
 * brand here: no names, portraits or email addresses.
 */
export default function Services() {
  const { lang, lp } = useI18n();
  const c = useServicesCopy();
  const goTo = useGoToSection();
  useSeo({ title: c.seoTitle, description: c.seoDescription, path: SERVICES });

  // a link like /hu/services/#contact (or an old /portfolio/#about) lands on its section
  useEffect(() => {
    const raw = decodeURIComponent(window.location.hash.slice(1));
    if (!raw) return;
    const id = OLD_SECTIONS[raw] ?? raw;
    if (id !== raw) history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
    if (id !== 'top') scrollToSection(id, false);
  }, []);

  const ask = (s: { id: ServiceId; type: string }) => (e: React.MouseEvent) => {
    track('contact_cta_click', { place: `service-${s.id}` });
    presetContactType(s.type);
    goTo('contact')(e);
  };

  const demos = labs.filter((l) => DEMO_IDS.includes(l.id));

  return (
    <div className="svc">
      {/* ── opening ── */}
      <header className="mx-auto w-full max-w-[1320px] px-5 pb-12 pt-28 sm:px-8 lg:pb-16 lg:pt-36">
        <div className="grid gap-10 border-b-2 border-text pb-12 lg:grid-cols-12 lg:gap-14 lg:pb-16">
          <div className="lg:col-span-8">
            <p className="nw-kicker font-semibold !text-accent">{c.kicker}</p>
            <h1 className="mt-3 font-serif text-[clamp(2.2rem,6.4vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.02em] text-text">{c.title}</h1>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-text/85 sm:text-[18.5px]">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`${lp(SERVICES)}#contact`}
                onClick={(e) => {
                  track('contact_cta_click', { place: 'services-hero' });
                  goTo('contact')(e);
                }}
                className="nw-btn min-h-[50px] px-7 text-[16px]"
              >
                {c.primary} →
              </a>
              <a href={`${lp(SERVICES)}#process`} onClick={goTo('process')} className="nw-btn-ghost min-h-[50px] px-7 text-[16px]">
                {c.secondary}
              </a>
            </div>
          </div>

          <nav aria-labelledby="svc-glance" className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
            <h2 id="svc-glance" className="nw-box-title">
              {c.glance}
            </h2>
            <ol className="mt-3">
              {c.services.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`${lp(SERVICES)}#service-${s.id}`}
                    onClick={goTo(`service-${s.id}`)}
                    className="group flex items-baseline gap-4 border-b border-line py-3.5 font-serif text-[1.35rem] font-semibold leading-tight text-text transition-colors hover:text-accent"
                  >
                    <span className="w-6 shrink-0 font-sans text-[13px] font-semibold tabular-nums text-accent">0{i + 1}</span>
                    {s.title}
                    <span aria-hidden className="ml-auto text-[15px] text-dim transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      {/* ── the four services ── */}
      <section id="services" aria-labelledby="svc-list" className="mx-auto w-full max-w-[1320px] scroll-mt-28 px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="mb-8 flex flex-col gap-1">
          <p className="nw-kicker font-semibold !text-accent">{c.listKicker}</p>
          <h2 id="svc-list" className="font-serif text-[clamp(1.9rem,5vw,2.8rem)] font-bold leading-tight">
            {c.listTitle}
          </h2>
        </div>
        <ol className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {c.services.map((s, i) => (
            <li key={s.id} id={`service-${s.id}`} className="flex scroll-mt-28 flex-col bg-surface p-6 sm:p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <ServiceIcon id={s.id} />
                <span className="font-serif text-[2.4rem] font-bold leading-none text-line-strong">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-serif text-[1.9rem] font-bold leading-tight text-text">{s.title}</h3>
              <p className="mt-3 text-[16.5px] leading-relaxed text-text/90">{s.summary}</p>

              <p className="label mt-6">{c.forWho}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.forWho}</p>

              <p className="label mt-6">{c.includes}</p>
              <ul className="mt-2 grid gap-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] leading-snug text-text/85">
                    <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>

              <a href={`${lp(SERVICES)}#contact`} onClick={ask(s)} className="nw-btn mt-auto self-start" style={{ marginTop: '2rem' }}>
                {c.ask} →
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* ── how the work goes ── */}
      <section id="process" aria-labelledby="svc-process" className="scroll-mt-28 border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="nw-kicker font-semibold !text-accent">{c.processKicker}</p>
              <h2 id="svc-process" className="font-serif text-[clamp(1.9rem,5vw,2.8rem)] font-bold leading-tight">
                {c.processTitle}
              </h2>
            </div>
            <p className="max-w-[52ch] text-[16.5px] leading-relaxed text-muted lg:col-span-7 lg:self-end">{c.processIntro}</p>
          </div>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {c.steps.map((st, i) => (
              <li key={st.title} className="border-t-2 border-text pt-4">
                <span className="font-serif text-[2rem] font-bold leading-none text-accent">{i + 1}</span>
                <h3 className="mt-3 font-serif text-[1.3rem] font-semibold leading-tight">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{st.text}</p>
              </li>
            ))}
          </ol>

          <h3 className="nw-box-title mt-16">{c.alwaysTitle}</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.always.map((a) => (
              <li key={a.title} className="flex gap-3">
                <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 8.5l3 3 7-7.5" />
                </svg>
                <div>
                  <p className="text-[15.5px] font-semibold text-text">{a.title}</p>
                  <p className="mt-0.5 text-[14.5px] leading-relaxed text-muted">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── demos ── */}
      <section id="demos" aria-labelledby="svc-demos" className="mx-auto w-full max-w-[1320px] scroll-mt-28 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="nw-kicker font-semibold !text-accent">{c.demosKicker}</p>
            <h2 id="svc-demos" className="font-serif text-[clamp(1.9rem,5vw,2.8rem)] font-bold leading-tight">
              {c.demosTitle}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[16px] text-muted">{c.demosIntro}</p>
          </div>
        </div>
        <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-5 lg:border-l">
          {demos.map((d) => (
            <li key={d.id} className="border-b border-line lg:border-r">
              <Link to={lp(d.path)} className="group flex h-full flex-col p-5 transition-colors hover:bg-surface">
                <span className="font-serif text-[1.25rem] font-semibold leading-tight text-text group-hover:text-accent">{d.title[lang]}</span>
                <span className="mt-2 text-[14px] leading-relaxed text-muted">{d.tagline[lang]}</span>
                <span className="mt-auto pt-4 text-[13.5px] font-semibold text-accent">{d.cta[lang]} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactTerminal />
    </div>
  );
}
