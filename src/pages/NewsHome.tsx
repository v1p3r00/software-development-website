import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { articles as allArticles, useListedArticles } from '../data/articles';
import type { Article } from '../data/articles';
import { featuredArticleSlugs, serviceGroups } from '../data/growth';
import { DESKS, TOPICS_ON_FRONT, imageOf, isNews, rubricOf } from '../data/news';
import type { Rubric } from '../data/news';
import { site } from '../data/site';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import { PORTFOLIO } from '../lib/routes';
import Teaser, { useRubricName } from '../components/news/Teaser';
import AuthorBox from '../components/news/AuthorBox';

/** section ids that used to live on the home page: old links like /#contact go on to the portfolio */
const PORTFOLIO_SECTIONS = new Set(['contact', 'projects', 'services', 'interactive', 'about', 'stack']);

function RubricHead({ rubric, id }: { rubric: Rubric; id: string }) {
  const { lp } = useI18n();
  const name = useRubricName();
  return (
    <div className="nw-sec-head">
      <h2 id={id} className="nw-sec-title">
        <Link to={`${lp('/articles/')}?topic=${rubric}`}>{name(rubric)}</Link>
      </h2>
      <Link to={`${lp('/articles/')}?topic=${rubric}`} className="nw-sec-more">
        →
      </Link>
    </div>
  );
}

export default function NewsHome() {
  const { t, lang, lp } = useI18n();
  const g = useGrowth();
  const navigate = useNavigate();
  const listed = useListedArticles();

  useSeo({ title: t.seo.frontTitle, description: t.seo.frontDescription, path: '/' });

  // a shared link from before the redesign (/#contact, /hu/#projects …) still lands on its section
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (PORTFOLIO_SECTIONS.has(id)) navigate(`${lp(PORTFOLIO)}#${id}`, { replace: true });
  }, [navigate, lp]);

  const { lead, seconds, more, news, desks, latest, byRubric, picks } = useMemo(() => {
    const features = listed.filter((a) => !isNews(a));
    const withImage = features.filter((a) => imageOf(a, lang));
    const lead = withImage[0] ?? features[0];
    // features with a photo first, then the newest ones
    const seconds = [...withImage, ...features].filter((a, i, all) => a !== lead && all.indexOf(a) === i).slice(0, 2);
    // three more headlines under the lead story
    const more = features.filter((a) => a !== lead && !seconds.includes(a)).slice(0, 3);
    const used = new Set<Article>([lead, ...seconds, ...more].filter(Boolean));
    const news = listed.filter(isNews).slice(0, 8);
    const latest = listed.slice(0, 10);
    // the news desks: the latest briefs of each, the ones in the News strip left out
    const desks = DESKS.map((d) => ({
      rubric: d,
      items: listed.filter((a) => isNews(a) && rubricOf(a) === d && !news.includes(a)).slice(0, 4),
    }));
    const byRubric = TOPICS_ON_FRONT.map((r) => ({
      rubric: r,
      items: features.filter((a) => rubricOf(a) === r && !used.has(a)).slice(0, 4),
    }));
    const picks = featuredArticleSlugs
      .map((s) => allArticles.find((a) => a.slug === s))
      .filter((a): a is Article => !!a && listed.includes(a));
    return { lead, seconds, more, news, desks, latest, byRubric, picks };
  }, [listed, lang]);

  return (
    <div className="news-page mx-auto w-full max-w-[1320px] px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-36 xl:pt-44">
      <h1 className="sr-only">
        {site.domain}: {g.front.tagline}
      </h1>

      <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* ── main column ── */}
        <div className="min-w-0">
          {/* lead story and two features */}
          {lead && (
            <section aria-label={g.front.lead} className="nw-top grid grid-cols-1 gap-8 border-b border-line pb-8 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <Teaser article={lead} variant="lead" headingLevel={2} />
                {more.length > 0 && (
                  <ul className="mt-7 grid grid-cols-1 border-t border-line sm:grid-cols-3 sm:gap-6 md:grid-cols-1 md:gap-0 xl:grid-cols-3 xl:gap-6">
                    {more.map((a) => (
                      <li key={a.slug} className="border-b border-line py-4 sm:border-b-0 md:border-b xl:border-b-0">
                        <Teaser article={a} variant="line" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="grid content-start gap-6 md:border-l md:border-line md:pl-8">
                {seconds.map((a) => (
                  <Teaser key={a.slug} article={a} variant="feature" />
                ))}
              </div>
            </section>
          )}

          {/* news briefs */}
          <section aria-labelledby="rubric-news" className="border-b border-line py-8">
            <RubricHead rubric="news" id="rubric-news" />
            {news.length ? (
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
                {news.map((a) => (
                  <li key={a.slug} className="border-t border-line py-4 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 xl:[&:nth-child(-n+4)]:border-t-0">
                    <Teaser article={a} variant="compact" showImage={false} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[15px] text-muted">{g.front.noNews}</p>
            )}
          </section>

          {/* news desks: gaming, hardware, 3D printing, security, Linux, creative tools */}
          {desks.some((d) => d.items.length) && (
            <div className="grid grid-cols-1 gap-x-8 border-b border-line md:grid-cols-2 xl:grid-cols-3">
              {desks
                .filter((d) => d.items.length)
                .map(({ rubric, items }) => (
                  <section key={rubric} aria-labelledby={`rubric-${rubric}`} className="min-w-0 py-8">
                    <RubricHead rubric={rubric} id={`rubric-${rubric}`} />
                    <ul>
                      {items.map((a) => (
                        <li key={a.slug} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                          <Teaser article={a} variant="line" />
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
            </div>
          )}

          {/* the author box sits high on phones, in the sidebar on wide screens */}
          <AuthorBox place="front-mobile" className="my-8 lg:hidden" />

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
                {picks.map((a) => (
                  <li key={a.slug}>
                    <Teaser article={a} variant="card" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* rubrics */}
          {byRubric
            .filter((b) => b.items.length)
            .map(({ rubric, items }) => (
              <section key={rubric} aria-labelledby={`rubric-${rubric}`} className="border-b border-line py-8 last:border-b-0">
                <RubricHead rubric={rubric} id={`rubric-${rubric}`} />
                <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                  <Teaser article={items[0]} variant="feature" />
                  <ul className="grid content-start gap-0 md:border-l md:border-line md:pl-8">
                    {items.slice(1).map((a) => (
                      <li key={a.slug} className="border-t border-line py-4 first:border-t-0 first:pt-0">
                        <Teaser article={a} variant="compact" showImage={false} />
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}

          <div className="mt-10 flex justify-center">
            <Link to={lp('/articles/')} className="nw-btn-ghost px-8">
              {g.front.archive} →
            </Link>
          </div>
        </div>

        {/* ── sidebar ── */}
        <aside className="nw-side hidden lg:block">
          <div className="grid gap-8">
            <section aria-labelledby="front-latest">
              <h2 id="front-latest" className="nw-box-title">
                {g.front.latest}
              </h2>
              <ol className="mt-2">
                {latest.map((a) => (
                  <li key={a.slug} className="border-b border-line py-3 last:border-b-0">
                    <Teaser article={a} variant="line" />
                  </li>
                ))}
              </ol>
            </section>
            <AuthorBox place="front-sidebar" />
            <section aria-labelledby="front-services">
              <h2 id="front-services" className="nw-box-title">
                {g.front.services}
              </h2>
              <ul className="mt-2">
                {serviceGroups.map((s) => (
                  <li key={s.id} className="border-b border-line last:border-b-0">
                    <Link to={`${lp(PORTFOLIO)}#services`} className="group block py-3">
                      <span className="block font-serif text-[16px] font-semibold leading-snug text-text group-hover:text-accent">{s.title[lang]}</span>
                      <span className="mt-1 block text-[13.5px] leading-snug text-muted">{s.situation[lang]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
