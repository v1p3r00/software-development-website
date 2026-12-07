import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RUBRICS } from '../data/news';
import type { Rubric } from '../data/news';
import { loadSearchIndex, searchEntries } from '../data/searchIndex';
import type { Entry } from '../data/searchIndex';
import { site } from '../data/site';
import { LOCALE } from '../data/articles';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import { SEARCH, sectionPath } from '../lib/routes';
import Teaser, { useRubricName } from '../components/news/Teaser';
import SearchBox from '../components/news/SearchBox';
import { cx } from '../components/ui';

const STEP = 30;

/**
 * Search over every article and brief: the words of the query must all appear in the
 * title, the standfirst or the tags. The query, the tag and the rubric live in the
 * address (?q=, ?tag=, ?topic=), so a search can be shared. The index is fetched on
 * the first visit (a few files per language, by month).
 */
export default function Search() {
  const { t, lang, lp } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const tag = params.get('tag') ?? '';
  const topicParam = params.get('topic') ?? '';
  const rubric = (RUBRICS as string[]).includes(topicParam) ? (topicParam as Rubric) : null;
  const query = useDeferredValue(q);
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState(STEP);

  useEffect(() => {
    let live = true;
    setEntries(null);
    loadSearchIndex(lang).then(
      (e) => live && setEntries(e),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [lang]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
    setShown(STEP);
  };

  const active = Boolean(query.trim() || tag);
  const hits = useMemo(() => (entries && active ? searchEntries(entries, query, { tag, rubric }) : []), [entries, active, query, tag, rubric]);

  useSeo({ title: `${g.hub.searchTitle}${q ? `: ${q}` : ''} | ${site.brand}`, description: g.hub.searchIntro, path: SEARCH, noindex: true });

  return (
    <div className="news-page mx-auto w-full max-w-[1320px] px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36">
      <header className="border-b-[3px] border-text pb-5">
        <h1 className="font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.015em]">{g.hub.searchTitle}</h1>
        <p className="mt-3 max-w-[70ch] text-[16.5px] leading-relaxed text-muted">{g.hub.searchIntro}</p>
      </header>

      <div className="mt-8 max-w-[860px]">
        <SearchBox value={q} onChange={(v) => set('q', v)} autoFocus={!q && !tag} />

        <div role="group" aria-label={g.hub.topicsLabel} className="mt-3 flex flex-wrap gap-1.5">
          {[null, ...RUBRICS].map((r) => {
            const on = rubric === r;
            return (
              <button
                key={r ?? 'all'}
                type="button"
                aria-pressed={on}
                onClick={() => set('topic', r ?? '')}
                className={cx('border px-2.5 py-1.5 text-[13.5px] transition-colors', on ? 'border-accent bg-accent text-onaccent' : 'border-line text-muted hover:border-accent hover:text-text')}
              >
                {r ? rubricName(r, true) : g.hub.allTopics}
              </button>
            );
          })}
        </div>

        {tag && (
          <p className="mt-4 flex flex-wrap items-center gap-2 text-[14.5px]">
            <span className="text-muted">{g.hub.tag}:</span>
            <span className="border border-accent px-2.5 py-1 font-medium text-accent">#{tag}</span>
            <button type="button" onClick={() => set('tag', '')} className="text-[13.5px] font-medium text-accent hover:underline">
              ✕ {t.articles.clearFilters}
            </button>
          </p>
        )}

        <section aria-labelledby="search-results" className="mt-8">
          <h2 id="search-results" className="sr-only">
            {g.hub.searchTitle}
          </h2>
          <p className="text-[14px] text-dim" role="status" aria-live="polite">
            {failed ? t.articles.noResults : !entries ? g.hub.searchLoading : active ? g.hub.searchCount.replace('{n}', hits.length.toLocaleString(LOCALE[lang])) : g.hub.searchEmpty}
          </p>

          {active && entries && hits.length === 0 && (
            <div className="mt-6 border border-dashed border-line-strong p-10 text-center">
              <p className="text-base text-muted">{t.articles.noResults}</p>
              <Link to={lp(sectionPath(null))} className="mt-4 inline-block text-[14px] font-medium text-accent hover:underline">
                {g.front.archive} →
              </Link>
            </div>
          )}

          {hits.length > 0 && (
            <>
              <ol className="mt-4 divide-y divide-line">
                {hits.slice(0, shown).map(({ card }) => (
                  <li key={card.slug} className="py-5">
                    <Teaser card={card} variant="row" />
                  </li>
                ))}
              </ol>
              {hits.length > shown && (
                <div className="mt-8 flex justify-center">
                  <button type="button" onClick={() => setShown((n) => n + STEP)} className="nw-btn-ghost px-8">
                    {g.hub.searchMore} ({(hits.length - shown).toLocaleString(LOCALE[lang])})
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
