import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useGoToSection } from '../hooks/useGoToSection';
import { track } from '../lib/track';
import HeroModel from './HeroModel';
import { Arrow, CornerMarks } from './ui';
import { PORTFOLIO } from '../lib/routes';

/** the portrait with the rotating desk model below it; no decorative captions */
function Portrait() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 border-x border-line" aria-hidden />
      <CornerMarks />

      <div className="relative h-full w-full overflow-hidden">
        <picture className="contents">
          <source
            srcSet="/portrait-480.webp 480w, /portrait-720.webp 720w, /portrait.webp 960w"
            sizes="(min-width: 1024px) 40vw, min(520px, 100vw)"
            type="image/webp"
          />
          <img
            src="/portrait.jpg"
            alt="Mészáros Dávid"
            width={960}
            height={960}
            fetchPriority="high"
            className="portrait-img portrait-mask h-full w-full scale-[1.06] object-cover object-[50%_22%]"
          />
        </picture>
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              'radial-gradient(70% 55% at 50% 30%, transparent 0%, rgb(var(--c-bg) / 0.35) 70%, rgb(var(--c-bg)) 100%)',
          }}
        />
      </div>

      {/* rotating wireframe model, sitting in the dark below the photograph */}
      <div className="hero-model pointer-events-none absolute bottom-0 left-0 z-10 h-[52%] w-[92%] sm:h-[56%]">
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-transparent" aria-hidden />
        <HeroModel className="relative h-full w-full" />
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lp } = useI18n();
  const g = useGrowth();
  const goTo = useGoToSection();
  // pure CSS entrances: they play on the first paint of the prerendered page, before any script runs
  const reveal = (delay: number) => ({ animationDelay: `${delay}ms` }) as const;

  return (
    <section id="home" className="relative w-full overflow-hidden pt-28 sm:pt-32 lg:min-h-[100svh] lg:pt-32">
      <div className="tech-grid absolute inset-0 opacity-40" aria-hidden />
      <div
        className="absolute inset-0"
        aria-hidden
        style={{ background: 'radial-gradient(90% 70% at 50% 0%, transparent 40%, rgb(var(--c-bg)) 100%)' }}
      />

      <div className="relative mx-auto grid w-full max-w-[1500px] grid-cols-1 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* ── message and actions ── */}
        <div className="hero-text flex flex-col justify-center py-8 lg:col-span-7 lg:py-16">
          <p style={reveal(60)} className="hero-eyebrow hero-rise mb-6 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-text sm:text-sm">
            <span className="h-px w-8 shrink-0 bg-accent" aria-hidden />
            {g.hero.eyebrow}
          </p>

          <h1 style={reveal(140)} className="hero-h1 hero-rise display text-[clamp(2.15rem,8.6vw,3.2rem)] leading-[0.95] sm:text-[clamp(2.6rem,6.4vw,4.2rem)] lg:text-[clamp(2.8rem,4.6vw,4.6rem)]">
            <span className="block">{g.hero.title[0]}</span>
            <span className="block text-muted">
              {g.hero.title[1].replace(/\.$/, '')}
              <span className="text-accent">.</span>
            </span>
          </h1>

          <p style={reveal(260)} className="hero-intro hero-rise mt-7 max-w-[52ch] text-base leading-relaxed text-text/85 sm:text-lg">
            {g.hero.intro}
          </p>

          <div style={reveal(340)} className="hero-actions hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={`${lp(PORTFOLIO)}#contact`}
              onClick={(e) => {
                track('contact_cta_click', { place: 'hero' });
                goTo('contact')(e);
              }}
              className="group inline-flex items-center justify-between gap-5 bg-accent px-7 py-4 text-[16px] font-semibold text-onaccent transition-colors duration-300 hover:bg-text hover:text-bg sm:justify-start"
            >
              {g.hero.primary}
              <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
            <a
              href={`${lp(PORTFOLIO)}#projects`}
              onClick={goTo('projects')}
              className="group inline-flex items-center justify-between gap-5 border border-line-strong px-7 py-4 text-[16px] font-semibold text-text transition-colors duration-300 hover:border-accent hover:text-accent sm:justify-start"
            >
              {g.hero.secondary}
              <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>

          {/* facts that back the message up, and the old three-word motto as a small brand line */}
          <dl style={reveal(420)} className="hero-facts hero-rise mt-10 grid max-w-[560px] grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-3">
            <div>
              <dt className="sr-only">{g.hero.years}</dt>
              <dd className="display text-3xl sm:text-4xl">8+</dd>
              <dd className="label mt-1.5">{g.hero.years}</dd>
            </div>
            <div>
              <dt className="sr-only">{g.hero.projects}</dt>
              <dd className="display text-3xl sm:text-4xl">50+</dd>
              <dd className="label mt-1.5">{g.hero.projects}</dd>
            </div>
            <div className="col-span-2 flex flex-col justify-end sm:col-span-1">
              <dt className="sr-only">{t.ui.location}</dt>
              <dd className="flex items-center gap-2 text-[14px] font-semibold text-text">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {g.hero.available}
              </dd>
              <dd className="label mt-1.5">{t.meta.location.replace(' / ', ' · ')}</dd>
            </div>
          </dl>
          <p style={reveal(480)} className="hero-motto hero-rise mt-6 font-serif text-[15px] italic text-dim">
            {g.hero.motto}
          </p>
        </div>

        {/* ── portrait ── */}
        <div className="relative lg:col-span-5">
          <div className="hero-zoom hero-portrait relative mx-auto h-[46vh] min-h-[320px] w-full max-w-[520px] sm:h-[58vh] lg:h-[calc(100svh-9rem)] lg:max-h-[860px] lg:max-w-none">
            <Portrait />
          </div>
        </div>
      </div>
    </section>
  );
}
