import { BUILD_NOW } from './articles';
import type { Card } from './pageData';
import type { Lang } from './projects';
import type { Rubric } from './news';

/**
 * The search index: every article's title, standfirst and tags, one language per folder,
 * one file per month (scripts/seo.ts writes them to /search/<lang>/). It is only fetched
 * when someone searches (the search page, the ⌘K palette, the chat assistant), so the
 * pages themselves stay light however many articles there are.
 */

/** one row of a month file: [slug, date, title, description, tags, rubric, news (1/0), minutes, cover] */
export type IndexRow = [string, string, string, string, string, Rubric, 0 | 1, number, string?];

export interface IndexManifest {
  /** months newest first, with how many articles each has */
  months: { m: string; n: number }[];
}

export interface Entry {
  card: Card;
  tags: string[];
  /** title, standfirst and tags, lower case without accents */
  text: string;
  title: string;
}

/** lower case without accents, so "kod" finds "kód" and "AI" finds "ai" */
export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const version = encodeURIComponent(BUILD_NOW);
const loading = new Map<Lang, Promise<Entry[]>>();

const toEntry = (r: IndexRow): Entry => {
  const [slug, date, title, description, tags, rubric, news, minutes, cover] = r;
  const card: Card = { slug, date, title, description, minutes, rubric, news: news === 1, ...(cover ? { cover } : {}) };
  return { card, tags: tags ? tags.split('|') : [], text: norm(`${title} ${description} ${tags.replace(/\|/g, ' ')}`), title: norm(title) };
};

/** every published article of a language, newest first (fetched once, then cached) */
export function loadSearchIndex(lang: Lang): Promise<Entry[]> {
  let p = loading.get(lang);
  if (!p) {
    p = (async () => {
      const base = `/search/${lang}/`;
      const manifest = (await (await fetch(`${base}index.json?v=${version}`)).json()) as IndexManifest;
      const months = await Promise.all(
        manifest.months.map(async ({ m }) => ((await (await fetch(`${base}${m}.json?v=${version}`)).json()) as IndexRow[]).map(toEntry)),
      );
      return months.flat();
    })();
    loading.set(lang, p);
    // a failed load (offline) is tried again next time
    p.catch(() => loading.delete(lang));
  }
  return p;
}

/**
 * Entries matching every word of the query (in the title, standfirst or tags), and the
 * tag if one is given. Title matches come first, then the newest.
 */
export function searchEntries(entries: Entry[], query: string, opts: { tag?: string; rubric?: Rubric | null } = {}): Entry[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const tag = opts.tag ? norm(opts.tag.trim()) : '';
  const hits: { e: Entry; score: number; i: number }[] = [];
  entries.forEach((e, i) => {
    if (opts.rubric && (opts.rubric === 'news' ? !e.card.news : e.card.rubric !== opts.rubric)) return;
    if (tag && !e.tags.some((t) => norm(t) === tag)) return;
    let score = 0;
    for (const w of words) {
      if (!e.text.includes(w)) return;
      if (e.title.includes(w)) score += 2;
      // a whole word scores more than part of one
      if (new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`).test(e.text)) score += 1;
    }
    hits.push({ e, score, i });
  });
  // with a query, the best matches first and the newest among equals; with a tag only, newest first
  return hits.sort((a, b) => (words.length ? b.score - a.score : 0) || a.i - b.i).map((h) => h.e);
}
