import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { articles as allArticles, inLang, loadBody, useListedArticles } from '../data/articles';
import type { Article } from '../data/articles';
import { featuredArticleSlugs, topicAudience } from '../data/growth';
import { RUBRICS, inRubric, isDesk, rubricOf } from '../data/news';
import type { Rubric } from '../data/news';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import Teaser, { useRubricName } from '../components/news/Teaser';
import AuthorBox from '../components/news/AuthorBox';
import { cx } from '../components/ui';

type Sort = 'new' | 'old' | 'quick';
const SORTS: Sort[] = ['new', 'old', 'quick'];
const PAGE = 24;
const TOP_TAGS = 14;

/** lower case without accents, so "kod" finds "kód" and "AI" finds "ai" */
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tagKey = (tag: string) => norm(tag.trim());

/**
 * The archive: every published article and news brief, by rubric, with full-text
 * search, tags and sorting. The filter state lives in the URL (?topic=, ?q=, ?tag=,
 * ?sort=), so a filtered list can be shared and survives the way back from an article.
 */
export default function Articles() {
  const { t, lang } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const articles = useListedArticles();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const tag = params.get('tag') ?? '';
  const topicParam = params.get('topic') ?? '';
  const topic = (RUBRICS as string[]).includes(topicParam) ? (topicParam as Rubric) : null;
  const sort: Sort = SORTS.includes(params.get('sort') as Sort) ? (params.get('sort') as Sort) : 'new';
  const [shownCount, setShownCount] = useState(PAGE);
  const [showTags, setShowTags] = useState(Boolean(tag));
  const query = useDeferredValue(q);

  // full-text search: the article texts are fetched the first time someone types
  const [texts, setTexts] = useState<Record<string, string>>({});
  const wantText = Boolean(q);
  useEffect(() => {
    if (!wantText) return;
    let live = true;
    Promise.all(articles.map((a) => loadBody(a.slug, lang).then((b) => [a.slug, norm(b)] as const))).then(
      (pairs) => live && setTexts(Object.fromEntries(pairs)),
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantText, lang]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
    setShownCount(PAGE);
  };
  const clearAll = () => {
    setParams(new URLSearchParams(), { replace: true, preventScrollReset: true });
    setShownCount(PAGE);
  };

  const indexed = useMemo(
    () =>
      articles.map((article, i) => {
        const v = inLang(article, lang);
        return {
          article,
          v,
          rubric: rubricOf(article),
          number: articles.length - i,
          text: norm([v.title, v.description ?? '', v.tags.join(' ')].join(' ')) + ' ' + (texts[article.slug] ?? ''),
          tags: v.tags.map(tagKey),
        };
      }),
    [articles, lang, texts],
  );

  const inTopic = topic ? indexed.filter((x) => inRubric(x.article, topic)) : indexed;
  const tagCounts = useMemo(() => {
    const m = new Map<string, { label: string; n: number }>();
    for (const { v } of inTopic)
      for (const tg of v.tags) {
        const k = tagKey(tg);
        const e = m.get(k) ?? { label: tg, n: 0 };
        e.n++;
        m.set(k, e);
      }
    return [...m.entries()].sort((a, b) => b[1].n - a[1].n || a[1].label.localeCompare(b[1].label)).slice(0, TOP_TAGS);
  }, [inTopic]);

  const words = norm(query).split(/\s+/).filter(Boolean);
  const shown = inTopic
    .filter((x) => (!tag || x.tags.includes(tagKey(tag))) && words.every((w) => x.text.includes(w)))
    .sort((a, b) => (sort === 'old' ? a.number - b.number : sort === 'quick' ? a.v.minutes - b.v.minutes || b.number - a.number : b.number - a.number));
  const filtering = Boolean(q || tag || sort !== 'new');

  // editor's picks: only on the unfiltered archive
  const picks = useMemo(
    () => (topic || filtering ? [] : featuredArticleSlugs.map((s) => allArticles.find((a) => a.slug === s)).filter((a): a is Article => !!a && articles.includes(a))),
    [topic, filtering, articles],
  );

  const title = topic ? rubricName(topic) : t.articles.title;
  const intro = topic ? (topic === 'news' ? g.front.tagline : isDesk(topic) ? g.desks[topic].desc : g.topics[topic].desc) : g.hub.intro;
  const audience = topic && topic !== 'news' && !isDesk(topic) ? g.audience[topicAudience[topic]] : null;

  useSeo({
    title: topic ? `${title} | ${t.seo.articlesTitle}` : t.seo.articlesTitle,
    description: topic ? intro : t.seo.articlesDescription,
    path: '/articles/',
    noindex: articles.length === 0,
  });

  return (
    <div className="news-page mx-auto w-full max-w-[1320px] px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36 xl:pt-44">
      <header className="border-b-[3px] border-text pb-5">
        {audience && <p className="label-a mb-2">{audience}</p>}
        <h1 className="font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.015em]">{title}</h1>
        <p className="mt-3 max-w-[70ch] text-[16.5px] leading-relaxed text-muted">{intro}</p>
      </header>

      {/* rubric tabs */}
      <nav aria-label={g.hub.topicsLabel} className="-mx-1 mt-4 flex gap-1 overflow-x-auto border-b border-line pb-px">
        {[null, ...RUBRICS].map((r) => {
          const on = topic === r;
          return (
            <button
              key={r ?? 'all'}
              type="button"
              aria-pressed={on}
              onClick={() => setParam('topic', r ?? '')}
              className={cx('nh-link shrink-0', on && 'is-on')}
            >
              {r ? rubricName(r, true) : g.hub.allTopics}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {/* search and sort */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative flex-1">
              <span className="sr-only">{t.articles.search}</span>
              <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4.5 4.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={q}
                onChange={(e) => setParam('q', e.target.value)}
                placeholder={t.articles.searchPlaceholder}
                className="w-full border border-line-strong bg-surface py-3 pl-10 pr-4 text-[15px] text-text outline-none transition-colors placeholder:text-dim focus:border-accent"
              />
            </label>
            <div role="group" aria-label={t.articles.sort} className="flex flex-wrap items-center gap-1.5 md:shrink-0">
              {SORTS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={sort === k}
                  onClick={() => setParam('sort', k === 'new' ? '' : k)}
                  className={cx(
                    'border px-3 py-2 text-[13.5px] font-medium transition-colors',
                    sort === k ? 'border-accent bg-accent text-onaccent' : 'border-line-strong text-muted hover:border-accent hover:text-text',
                  )}
                >
                  {k === 'new' ? t.articles.newest : k === 'old' ? t.articles.oldest : t.articles.quickest}
                </button>
              ))}
            </div>
          </div>

          {tagCounts.length > 0 && (
            <div className="mt-3">
              <button type="button" aria-expanded={showTags} onClick={() => setShowTags((v) => !v)} className="text-[13.5px] font-medium text-accent hover:underline">
                {showTags ? '−' : '+'} {t.articles.filterByTopic}
              </button>
              {showTags && (
                <div role="group" aria-label={t.articles.filterByTopic} className="mt-2 flex flex-wrap gap-1.5">
                  {tagCounts.map(([k, { label, n }]) => {
                    const on = tagKey(tag) === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setParam('tag', on ? '' : label)}
                        className={cx('border px-2.5 py-1 text-[13px] transition-colors', on ? 'border-accent bg-accent text-onaccent' : 'border-line text-muted hover:border-accent hover:text-text')}
                      >
                        {label} <span className={on ? 'opacity-80' : 'text-dim'}>{n}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          <p className="sr-only" role="status" aria-live="polite">
            {shown.length} / {inTopic.length} {t.articles.results}
          </p>

          {picks.length > 0 && (
            <section aria-labelledby="hub-featured" className="mt-10">
              <div className="nw-sec-head">
                <h2 id="hub-featured" className="nw-sec-title">
                  {g.hub.featured}
                </h2>
              </div>
              <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {picks.map((a) => (
                  <li key={a.slug}>
                    <Teaser article={a} variant="card" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="hub-list" className="mt-10">
            <div className="nw-sec-head">
              <h2 id="hub-list" className="nw-sec-title">
                {picks.length ? g.hub.latest : title}
              </h2>
              <span className="text-[13px] text-dim">
                {shown.length} {t.articles.results}
              </span>
            </div>
            {shown.length === 0 ? (
              <div className="border border-dashed border-line-strong p-10 text-center">
                <p className="text-base text-muted">{t.articles.noResults}</p>
                <button type="button" onClick={clearAll} className="mt-4 text-[14px] font-medium text-accent hover:underline">
                  ✕ {t.articles.clearFilters}
                </button>
              </div>
            ) : (
              <>
                <ol className="divide-y divide-line">
                  {shown.slice(0, shownCount).map(({ article }) => (
                    <li key={article.slug} className="py-5 first:pt-0">
                      <Teaser article={article} variant="row" />
                    </li>
                  ))}
                </ol>
                {shown.length > shownCount && (
                  <div className="mt-8 flex justify-center">
                    <button type="button" onClick={() => setShownCount((n) => n + PAGE)} className="nw-btn-ghost px-8">
                      {g.front.more} ({shown.length - shownCount})
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        <aside className="mt-12 lg:mt-0">
          <AuthorBox place={`archive-${topic ?? 'all'}`} />
        </aside>
      </div>
    </div>
  );
}
