import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isPublished } from '../content/frontmatter';
import { featuredArticleSlugs } from '../data/growth';
import { DESKS, TOPICS_ON_FRONT } from '../data/news';
import type { Rubric } from '../data/news';
import { usePageData } from '../data/pageData';
import type { Card } from '../data/pageData';
import { site } from '../data/site';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import { PORTFOLIO, sectionPath } from '../lib/routes';
import Teaser, { useNow } from '../components/news/Teaser';
import YouTubeBox from '../components/news/YouTubeBox';
import { DeskGrid, RubricHead, TopStories, pickLead, take } from '../components/news/Blocks';

/** section ids that used to live on the home page: old links like /#contact go on to the portfolio */
const PORTFOLIO_SECTIONS = new Set(['contact', 'projects', 'services', 'interactive', 'about', 'stack']);

/**
 * The news front page. The newest news lead (the lead story is the newest brief with a
 * photo from the last day, else the newest brief), then a block per news desk, then the
 * long-form analysis, the questions business owners ask, and the topic rubrics.
 * The side column on wide screens is a running list of the latest news.
 */
export default function NewsHome() {
  const { t, lp } = useI18n();
  const g = useGrowth();
  const navigate = useNavigate();
  const data = usePageData();
  const now = useNow();

  useSeo({ title: t.seo.frontTitle, description: t.seo.frontDescription, path: '/' });

  // a shared link from before the redesign (/#contact, /hu/#projects …) still lands on its section
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (PORTFOLIO_SECTIONS.has(id)) navigate(`${lp(PORTFOLIO)}#${id}`, { replace: true });
  }, [navigate, lp]);

  const pool = data.kind === 'front' ? data.pool : null;
  const blocks = useMemo(() => {
    // what is out by now: scheduled briefs appear on time, also before the next build
    const listed = (pool ?? []).filter((c) => isPublished(c.date, now));
    const news = listed.filter((c) => c.news);
    const features = listed.filter((c) => !c.news);
    const used = new Set<string>();

    // the lead: the newest brief with a photo, if it is from the last day, else the newest brief
    const lead = pickLead(news, now) ?? features[0];
    if (lead) used.add(lead.slug);
    const side = take(news, used, 4);
    const below = take(news, used, 3);
    const ticker = take(news, used, 12);

    const desks = DESKS.map((d) => ({ rubric: d as Rubric, items: take(news, used, 4, (c) => c.rubric === d) })).filter((d) => d.items.length);

    // long-form: the newest with a photo leads
    const featureLead = features.find((c) => c.cover && !used.has(c.slug)) ?? features.find((c) => !used.has(c.slug));
    if (featureLead) used.add(featureLead.slug);
    const featureSide = take(features, used, 2);
    const featureMore = take(features, used, 3);
    const picks = featuredArticleSlugs.map((s) => features.find((c) => c.slug === s)).filter((c): c is Card => !!c);
    picks.forEach((c) => used.add(c.slug));
    const topics = TOPICS_ON_FRONT.map((r) => ({ rubric: r as Rubric, items: take(features, used, 4, (c) => c.rubric === r) })).filter((b) => b.items.length);
    return { lead, side, below, ticker, desks, featureLead, featureSide, featureMore, picks, topics };
  }, [pool, now]);

  const { lead, side, below, ticker, desks, featureLead, featureSide, featureMore, picks, topics } = blocks;

  return (
    <div className="news-page mx-auto w-full max-w-[1320px] px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-36">
      <h1 className="sr-only">
        {site.domain}: {g.front.tagline}
      </h1>

      <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* ── main column ── */}
        <div className="min-w-0">
          {/* top stories: the lead and the newest briefs */}
          {lead ? (
            <TopStories lead={lead} side={side} below={below} label={g.front.topStories} id="top-stories" />
          ) : (
            <p className="py-10 text-[15px] text-muted">{g.front.noNews}</p>
          )}

          {/* the latest news, on narrow screens where there is no side column */}
          {ticker.length > 0 && (
            <section aria-labelledby="front-latest-m" className="border-b border-line py-8 lg:hidden">
              <RubricHead rubric="news" id="front-latest-m" label={g.front.latest} />
              <ol>
                {ticker.slice(0, 6).map((c) => (
                  <li key={c.slug} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                    <Teaser card={c} variant="line" />
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* news desks: gaming, hardware, 3D printing, security, Linux, creative tools */}
          <DeskGrid desks={desks} />

          {/* long-form: analysis and guides */}
          {featureLead && (
            <section aria-labelledby="front-analysis" className="border-b border-line py-8">
              <div className="nw-sec-head">
                <h2 id="front-analysis" className="nw-sec-title">
                  {g.front.analysis}
                </h2>
                <p className="hidden text-[14px] text-muted md:block">{g.front.analysisText}</p>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
                <div className="min-w-0">
                  <Teaser card={featureLead} variant="feature" />
                  {featureMore.length > 0 && (
                    <ul className="mt-6 grid grid-cols-1 border-t border-line sm:grid-cols-3 sm:gap-6">
                      {featureMore.map((c) => (
                        <li key={c.slug} className="border-b border-line py-4 sm:border-b-0">
                          <Teaser card={c} variant="line" />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="grid content-start gap-6 md:border-l md:border-line md:pl-8">
                  {featureSide.map((c) => (
                    <Teaser key={c.slug} card={c} variant="compact" />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* questions business owners ask: the bridge to the services */}
          {picks.length > 0 && (
            <section aria-labelledby="front-faq" className="nw-faq my-8 border border-line bg-surface p-5 sm:p-7">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 id="front-faq" className="font-serif text-2xl font-semibold leading-tight">
                  {g.front.faq}
                </h2>
                <p className="text-[14px] text-muted">{g.front.faqText}</p>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
                {picks.map((c) => (
                  <li key={c.slug}>
                    <Teaser card={c} variant="card" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* the long-form topics */}
          {topics.map(({ rubric, items }) => (
            <section key={rubric} aria-labelledby={`rubric-${rubric}`} className="border-b border-line py-8 last:border-b-0">
              <RubricHead rubric={rubric} id={`rubric-${rubric}`} />
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                <Teaser card={items[0]} variant="feature" />
                <ul className="grid content-start gap-0 md:border-l md:border-line md:pl-8">
                  {items.slice(1).map((c) => (
                    <li key={c.slug} className="border-t border-line py-4 first:border-t-0 first:pt-0">
                      <Teaser card={c} variant="compact" showImage={false} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          {/* recommended YouTube channel: in the side column on wide screens, here below that */}
          <YouTubeBox place="front-main" variant="wide" className="mt-10 lg:hidden" />

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to={lp(sectionPath('news'))} className="nw-btn px-8">
              {g.front.allNews} →
            </Link>
            <Link to={lp(sectionPath(null))} className="nw-btn-ghost px-8">
              {g.front.archive} →
            </Link>
          </div>
        </div>

        {/* ── side column: the running list of the latest news ── */}
        <aside className="nw-side hidden lg:block" aria-labelledby="front-latest">
          <div>
            <h2 id="front-latest" className="nw-box-title">
              {g.front.latest}
            </h2>
            <ol className="mt-2">
              {ticker.map((c) => (
                <li key={c.slug} className="border-b border-line py-3 last:border-b-0">
                  <Teaser card={c} variant="line" />
                </li>
              ))}
            </ol>
            <Link to={lp(sectionPath('news'))} className="mt-3 inline-block text-[14px] font-semibold text-accent hover:underline">
              {g.front.allNews} →
            </Link>
          </div>
          <YouTubeBox place="front-side" className="mt-10" />
        </aside>
      </div>
    </div>
  );
}
