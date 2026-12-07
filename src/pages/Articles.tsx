import { useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { isoDate, isPublished } from '../content/frontmatter';
import { formatDate, LOCALE } from '../data/articles';
import { DESKS, RUBRICS, isDesk } from '../data/news';
import type { Rubric } from '../data/news';
import { topicAudience } from '../data/growth';
import { usePageData } from '../data/pageData';
import type { Card, ListData } from '../data/pageData';
import { site } from '../data/site';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import { SEARCH, sectionPath } from '../lib/routes';
import Teaser, { useNow, useRubricName } from '../components/news/Teaser';
import AuthorBox from '../components/news/AuthorBox';
import SearchBox from '../components/news/SearchBox';
import Breadcrumbs from '../components/Breadcrumbs';
import { DeskGrid, HeadlineList, TopStories, pickLead, take } from '../components/news/Blocks';
import { cx } from '../components/ui';

/** "Today", "Yesterday" or "Friday, 5 December 2026": the day headings of a list */
function useDayLabel() {
  const g = useGrowth();
  const { lang } = useI18n();
  const now = useNow();
  return (day: string) => {
    const today = now.slice(0, 10);
    const y = new Date(`${today}T12:00:00Z`);
    y.setUTCDate(y.getUTCDate() - 1);
    if (day === today) return g.front.today;
    if (day === y.toISOString().slice(0, 10)) return g.front.yesterday;
    const d = new Date(`${day}T12:00:00Z`);
    return Number.isNaN(d.getTime()) ? formatDate(day, lang) : d.toLocaleDateString(LOCALE[lang], { timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };
}

/** page numbers around the current one, with gaps: 1 … 4 5 [6] 7 8 … 20 */
function pageNumbers(page: number, pages: number): (number | null)[] {
  const out: (number | null)[] = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 2) out.push(p);
    else if (out[out.length - 1] !== null) out.push(null);
  }
  return out;
}

function Pagination({ data }: { data: ListData }) {
  const { lp } = useI18n();
  const g = useGrowth();
  const { rubric, page, pages } = data;
  if (pages <= 1) return null;
  const href = (p: number) => lp(sectionPath(rubric, p));
  return (
    <nav aria-label={g.hub.pages} className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-text pt-5">
      {page > 1 ? (
        <Link to={href(page - 1)} rel="prev" className="nw-btn-ghost">
          ← {g.hub.newer}
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      <ol className="flex flex-wrap items-center gap-1">
        {pageNumbers(page, pages).map((p, i) =>
          p === null ? (
            <li key={`gap-${i}`} aria-hidden className="px-1 text-dim">
              …
            </li>
          ) : (
            <li key={p}>
              <Link
                to={href(p)}
                aria-current={p === page ? 'page' : undefined}
                className={cx(
                  'grid h-10 min-w-10 place-items-center border px-2 text-[14px] font-semibold transition-colors',
                  p === page ? 'border-accent bg-accent text-onaccent' : 'border-line text-muted hover:border-accent hover:text-accent',
                )}
              >
                {p}
              </Link>
            </li>
          ),
        )}
      </ol>
      {page < pages ? (
        <Link to={href(page + 1)} rel="next" className="nw-btn">
          {g.hub.older} →
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
    </nav>
  );
}

/** the cards of a list under day headings */
function DayList({ cards, eagerFirst = false }: { cards: Card[]; eagerFirst?: boolean }) {
  const dayLabel = useDayLabel();
  const days: { day: string; cards: Card[] }[] = [];
  for (const c of cards) {
    const day = isoDate(c.date).slice(0, 10);
    if (days[days.length - 1]?.day !== day) days.push({ day, cards: [] });
    days[days.length - 1].cards.push(c);
  }
  return (
    <>
      {days.map(({ day, cards }, d) => (
        <div key={day} className={cx(d > 0 && 'mt-8')}>
          <h3 className="nw-day">{dayLabel(day)}</h3>
          <ol>
            {cards.map((c, i) => (
              <li key={c.slug} className="border-t border-line py-5 first:border-t-0">
                <Teaser card={c} variant="row" eager={eagerFirst && d === 0 && i < 2} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </>
  );
}

/**
 * A rubric's own front page (/section/gaming/) and its numbered archive pages, or the
 * same for everything (/articles/). Page 1 is laid out like a newspaper section: the
 * lead story and top headlines, a grid of the next stories (and, under News, a block
 * per desk), then the rest by day. Pages 2 and on are the archive: 30 a page, by day.
 * Every page is prerendered with its articles, so readers and search engines get it
 * without a script. Old filter addresses (?topic=, ?q=, ?tag=) are sent on to the
 * rubric pages and the search.
 */
export default function Articles() {
  const { t, lp, lang } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const now = useNow();
  const navigate = useNavigate();
  const { search } = useLocation();
  const data = usePageData();
  const list = data.kind === 'list' ? data : null;
  const rubric: Rubric | null = list?.rubric ?? null;
  const page = list?.page ?? 1;
  const front = page === 1;

  // links from before the rubric pages: /articles/?topic=gaming, /articles/?q=…, ?tag=…
  useEffect(() => {
    const params = new URLSearchParams(search);
    const topic = params.get('topic');
    if (topic && (RUBRICS as string[]).includes(topic)) {
      navigate(lp(sectionPath(topic as Rubric)), { replace: true });
      return;
    }
    if (params.get('q') || params.get('tag')) {
      const next = new URLSearchParams();
      if (params.get('q')) next.set('q', params.get('q')!);
      if (params.get('tag')) next.set('tag', params.get('tag')!);
      navigate(`${lp(SEARCH)}?${next}`, { replace: true });
    }
  }, [search, navigate, lp]);

  // scheduled articles join the top of page 1 as soon as their time has passed
  const items = useMemo(() => {
    if (!list) return [] as Card[];
    return [...list.upcoming.filter((c) => isPublished(c.date, now)), ...list.items];
  }, [list, now]);
  const latest = useMemo(() => (list?.latest ?? []).filter((c) => isPublished(c.date, now)).slice(0, 8), [list, now]);

  // page 1: the lead and the top headlines, the next six as a grid, the rest by day
  const layout = useMemo(() => {
    if (!front || items.length < 4) return null;
    const used = new Set<string>();
    const lead = pickLead(items, now, 48)!;
    used.add(lead.slug);
    const side = take(items, used, 4);
    const below = take(items, used, 3);
    const grid = take(items, used, 6);
    const rest = items.filter((c) => !used.has(c.slug));
    return { lead, side, below, grid, rest };
  }, [front, items, now]);

  const title = rubric ? rubricName(rubric) : t.articles.title;
  const intro = rubric ? (rubric === 'news' ? g.front.tagline : isDesk(rubric) ? g.desks[rubric].desc : g.topics[rubric].desc) : g.hub.intro;
  const audience = rubric && rubric !== 'news' && !isDesk(rubric) ? g.audience[topicAudience[rubric]] : null;
  const pageNote = list && list.pages > 1 ? g.hub.pageOf.replace('{page}', String(page)).replace('{pages}', String(list.pages)) : '';
  const feed = lp(rubric ? `${sectionPath(rubric)}feed.xml` : '/feed.xml');

  useSeo({
    title: !rubric && front ? t.seo.articlesTitle : `${title}${page > 1 ? `, ${pageNote}` : ''} | ${site.brand}`,
    description: page > 1 ? `${intro} ${pageNote}.` : intro,
    path: sectionPath(rubric, page),
    noindex: !list || list.total === 0,
  });

  // under the title: the desks for News, the rubric's topics elsewhere
  const chips: { key: string; label: string; to: string }[] =
    rubric === 'news'
      ? DESKS.map((d) => ({ key: d, label: rubricName(d, true), to: lp(sectionPath(d)) }))
      : (list?.tags ?? []).map(({ tag }) => ({ key: tag, label: `#${tag}`, to: `${lp(SEARCH)}?tag=${encodeURIComponent(tag)}${rubric ? `&topic=${rubric}` : ''}` }));

  return (
    <div className="news-page mx-auto w-full max-w-[1320px] px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36">
      <header>
        <Breadcrumbs items={[{ label: g.front.frontPage, to: lp('/') }, ...(front ? [{ label: title }] : [{ label: title, to: lp(sectionPath(rubric)) }, { label: pageNote }])]} />
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-[3px] border-text pb-5">
          <div className="min-w-0 max-w-[820px]">
            {audience && <p className="label-a mb-2">{audience}</p>}
            <h1 className={cx('nw-section-title', !front && 'is-archive')}>{title}</h1>
            {front && <p className="mt-3 text-[17px] leading-relaxed text-muted">{intro}</p>}
          </div>
          {list && (
            <div className="flex shrink-0 items-center gap-4 pb-1 text-[14px] text-dim">
              <span>
                {g.hub.total.replace('{n}', list.total.toLocaleString(LOCALE[lang]))}
                {pageNote && ` · ${pageNote}`}
              </span>
              <a href={feed} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                  <circle cx="3" cy="13" r="2" />
                  <path d="M1 6.5v2.2A6.3 6.3 0 0 1 7.3 15h2.2A8.5 8.5 0 0 0 1 6.5Zm0-5v2.2A11.3 11.3 0 0 1 12.3 15h2.2A13.5 13.5 0 0 0 1 1.5Z" />
                </svg>
                RSS
              </a>
            </div>
          )}
        </div>
        {front && chips.length > 0 && (
          <nav aria-label={rubric === 'news' ? g.hub.topicsLabel : g.hub.tag} className="nw-chips mt-3 flex gap-2 overflow-x-auto pb-1">
            {chips.map((c) => (
              <Link key={c.key} to={c.to} rel={rubric === 'news' ? undefined : 'nofollow'} className="nw-chip">
                {c.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="mt-8 grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {!list || items.length === 0 ? (
            <p className="border border-dashed border-line-strong p-10 text-center text-base text-muted">{g.front.noNews}</p>
          ) : layout ? (
            <>
              <TopStories lead={layout.lead} side={layout.side} below={layout.below} label={g.front.topStories} id="section-top" />

              {layout.grid.length > 0 && (
                <section aria-labelledby="section-more" className="border-b border-line py-8">
                  <div className="nw-sec-head">
                    <h2 id="section-more" className="nw-sec-title">
                      {g.front.moreLatest}
                    </h2>
                  </div>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                    {layout.grid.map((c) => (
                      <li key={c.slug}>
                        <Teaser card={c} variant="compact" />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {list.desks && <DeskGrid desks={list.desks} />}

              {layout.rest.length > 0 && (
                <section aria-labelledby="section-earlier" className="pt-8">
                  <div className="nw-sec-head">
                    <h2 id="section-earlier" className="nw-sec-title">
                      {g.hub.latest}
                    </h2>
                  </div>
                  <DayList cards={layout.rest} />
                </section>
              )}
            </>
          ) : (
            <section aria-labelledby="list-title">
              <h2 id="list-title" className="sr-only">
                {title}
                {pageNote && `, ${pageNote}`}
              </h2>
              <DayList cards={items} eagerFirst />
            </section>
          )}
          {list && <Pagination data={list} />}
        </div>

        <aside className="mt-12 grid content-start gap-10 lg:mt-0">
          <SearchBox />
          {rubric !== 'news' && <HeadlineList id="list-latest" title={g.article.latestNews} cards={latest} more={{ to: lp(sectionPath('news')), label: g.front.allNews }} />}
          {list?.features && list.features.length > 0 && <HeadlineList id="list-analysis" title={g.front.analysis} cards={list.features} />}
          {(!rubric || !isDesk(rubric)) && rubric !== 'news' && <AuthorBox place={`archive-${rubric ?? 'all'}`} />}
        </aside>
      </div>
    </div>
  );
}
