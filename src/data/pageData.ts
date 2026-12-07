import { use } from 'react';
import { useLocation } from 'react-router-dom';
import type { Lang } from './projects';
import type { Cover, Rubric } from './news';

/**
 * Page data: what a page shows from the article catalog, worked out at build time.
 *
 * The build (src/data/catalog.server.ts) prerenders every page with its data and
 * writes that data into the page as <script id="page-data" type="application/json">.
 * The browser hydrates from it, so the app itself carries no article list at all.
 * Moving to another page fetches that page's HTML (the same file a reader landing
 * there would get, so it is often already cached) and takes the data out of it.
 */

/** one article on a listing, in one language: everything a teaser needs */
export interface Card {
  slug: string;
  /** the article's publication time, `2026-12-07 18:45` (Budapest) */
  date: string;
  title: string;
  description: string;
  minutes: number;
  rubric: Rubric;
  /** a short news brief rather than a long-form article */
  news: boolean;
  /** the photo (no text in it), when there is one */
  cover?: string;
}

/** the front page: the newest of every rubric, plus what is scheduled before the next build */
export interface FrontData {
  kind: 'front';
  pool: Card[];
}

/** a rubric's page (or the archive's, rubric null): one page of PER_PAGE articles */
export interface ListData {
  kind: 'list';
  rubric: Rubric | null;
  page: number;
  pages: number;
  total: number;
  items: Card[];
  /** on page 1: scheduled articles of the rubric, shown once their time has passed */
  upcoming: Card[];
  /** the newest briefs across the site, for the side column */
  latest: Card[];
  /** page 1: the rubric's most used tags (for the topic links under the title) */
  tags?: { tag: string; n: number }[];
  /** page 1 of News: the newest of each desk */
  desks?: { rubric: Rubric; items: Card[] }[];
  /** page 1: the newest long-form articles, for the side column */
  features?: Card[];
}

export interface ArticleData {
  kind: 'article';
  card: Card;
  /** the language of the version shown (the reader's, else a fallback) */
  lang: Lang;
  /** every language the article is written in */
  langs: Lang[];
  tags: string[];
  updated?: string;
  /** link-preview picture */
  image: string;
  cover?: Cover;
  /** the article text as HTML (left out of the embedded copy: it is read from the page) */
  html: string;
  /** whether the build counted it as published (scheduled ones are live by link only) */
  published: boolean;
  /** the article's h2 headings, for "On this page" (the ids are in the html) */
  toc: { id: string; text: string }[];
  related: Card[];
  /** the newest of the same rubric */
  more: Card[];
  /** the newest briefs across the site (scheduled ones included, shown once due) */
  latest: Card[];
}

/** pages that only mention a few articles by slug (the portfolio's services) */
export interface RefsData {
  kind: 'refs';
  refs: Record<string, string>;
}

export interface NoData {
  kind: 'none';
}

export type PageData = FrontData | ListData | ArticleData | RefsData | NoData;

export const NO_DATA: NoData = { kind: 'none' };

/**
 * Every entry is a promise that React's use() can read: one that is already settled
 * carries its value (status 'fulfilled'), so use() returns it without suspending.
 * usePageData always goes through use(), whether the data is there yet or not: a hook
 * that calls use() on one render and skips it on the next confuses React's hook order.
 */
type Entry = Promise<PageData> & { status?: 'pending' | 'fulfilled'; value?: PageData };
const cache = new Map<string, Entry>();

function settled(data: PageData): Entry {
  const p: Entry = Promise.resolve(data);
  p.status = 'fulfilled';
  p.value = data;
  return p;
}

/** the cache key of an address: its path with a trailing slash, no query or hash */
export const dataKey = (to: string) => {
  const path = to.split(/[?#]/)[0] || '/';
  return path.endsWith('/') ? path : `${path}/`;
};

/** the data of a page, given by the build (server) or read from the page (browser) */
export function seedPageData(path: string, data: PageData) {
  cache.set(dataKey(path), settled(data));
}

export function clearPageData() {
  cache.clear();
}

/** serialised for a <script type="application/json">: nothing in it can close the tag */
export const embedJson = (data: PageData) => JSON.stringify(data).replace(/</g, '\\u003c');

export const PAGE_DATA_ID = 'page-data';

/** the page data of an HTML page fetched for an in-app navigation */
function fromHtml(html: string): PageData {
  const m = /<script type="application\/json" id="page-data">([\s\S]*?)<\/script>/.exec(html);
  if (!m) return NO_DATA;
  const data = JSON.parse(m[1]) as PageData;
  if (data.kind === 'article' && !data.html) {
    // the text is in the page once, as markup: take it from there
    const doc = new DOMParser().parseFromString(html, 'text/html');
    data.html = doc.querySelector('[data-article-body]')?.innerHTML ?? '';
  }
  return data;
}

/** data that could not be loaded (offline, a network error): tried again on the next hover or click */
const failed = new WeakSet<PageData>();

async function load(path: string): Promise<PageData> {
  try {
    // in development there is no prerendered HTML: the dev server answers from the catalog
    const url = import.meta.env.DEV ? `/__page-data?path=${encodeURIComponent(path)}` : path;
    const res = await fetch(url, { credentials: 'same-origin' });
    if (import.meta.env.DEV) return (await res.json()) as PageData;
    return fromHtml(await res.text());
  } catch {
    const none: PageData = { kind: 'none' };
    failed.add(none);
    return none;
  }
}

/**
 * Starts loading a page's data (on hover, focus or before a page transition), so
 * the page can render as soon as it is opened. Resolves with the data.
 */
export function prefetchPage(to: string, retry = true): Promise<PageData> {
  const key = dataKey(to);
  const hit = cache.get(key);
  if (hit && !(retry && hit.status === 'fulfilled' && hit.value && failed.has(hit.value))) return hit;
  const p: Entry = load(key);
  p.status = 'pending';
  void p.then((data) => {
    p.status = 'fulfilled';
    p.value = data;
  });
  cache.set(key, p);
  return p;
}

/** the data of the page at the current address; suspends while it loads */
export function usePageData(): PageData {
  const { pathname } = useLocation();
  const key = dataKey(pathname);
  return use(cache.get(key) ?? prefetchPage(key, false));
}
