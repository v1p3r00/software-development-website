/**
 * The article catalog, read from src/content/articles at build time.
 *
 * Only the build uses this module: the prerenderer (src/entry-server.tsx), the SEO
 * step (scripts/seo.ts) and the dev server. It works out each page's data (see
 * pageData.ts), so the browser only ever receives what one page shows.
 * It must stay free of DOM and Vite-only APIs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { articlePath, isoDate, isPublished, parseArticle, readingMinutes } from '../content/frontmatter.ts';
import { embedLinks } from '../content/embeds.ts';
import type { Article, ArticleVersion } from './articles.ts';
import { BUILD_NOW, inLang, shownLang } from './articles.ts';
import { coverOf, DESKS, inRubric, isNews, RUBRICS, rubricOf } from './news.ts';
import type { Rubric } from './news.ts';
import { featuredArticleSlugs } from './growth.ts';
import type { ArticleData, Card, FrontData, ListData, PageData } from './pageData.ts';
import { localePath, langOfPath, stripLang } from '../i18n/paths.ts';
import { PER_PAGE, articleHref, parseArticlePath, parseListPath } from '../lib/routes.ts';

type Lang = 'en' | 'hu' | 'sk';
const LANGS: Lang[] = ['en', 'hu', 'sk'];

export interface CatalogArticle extends Article {
  /** the Markdown text of each language version */
  bodies: Partial<Record<Lang, string>>;
  rubric: Rubric;
  news: boolean;
  /** isoDate(date), for sorting and comparing */
  iso: string;
}

export interface Catalog {
  root: string;
  /** newest first */
  all: CatalogArticle[];
  bySlug: Map<string, CatalogArticle>;
}

let cached: Catalog | null = null;

/** forget the catalog (the dev server, after an article changed) */
export function resetCatalog() {
  cached = null;
  views.clear();
  tagIndex = null;
}

/** reads every article once per process */
export function loadCatalog(root = process.cwd()): Catalog {
  if (cached && cached.root === root) return cached;
  const dir = path.join(root, 'src/content/articles');
  const bySlug = new Map<string, CatalogArticle>();
  const prod = process.env.NODE_ENV === 'production' || process.argv.some((a) => a.includes('prerender'));
  for (const slug of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    for (const lang of LANGS) {
      const where = articlePath(`articles/${slug}/${lang}.md`);
      const file = path.join(dir, slug, `${lang}.md`);
      if (!where || !fs.existsSync(file)) continue;
      const { meta, body } = parseArticle(fs.readFileSync(file, 'utf8'));
      if (meta.draft && prod) continue;
      const entry =
        bySlug.get(slug) ??
        ({ slug, date: meta.date, versions: {}, bodies: {}, rubric: 'news', news: false, iso: '' } as CatalogArticle);
      entry.versions[lang] = { ...meta, minutes: readingMinutes(body) } satisfies ArticleVersion;
      entry.bodies[lang] = body;
      if (isoDate(meta.date) > isoDate(entry.date)) entry.date = meta.date;
      bySlug.set(slug, entry);
    }
  }
  for (const a of bySlug.values()) {
    a.iso = isoDate(a.date);
    a.news = isNews(a);
    a.rubric = rubricOf(a);
  }
  const all = [...bySlug.values()].sort((a, b) => b.iso.localeCompare(a.iso) || a.slug.localeCompare(b.slug));
  cached = { root, all, bySlug };
  return cached;
}

/* ---------- cards ---------- */

export function cardOf(a: CatalogArticle, lang: Lang): Card {
  const v = inLang(a, lang);
  const cover = coverOf(a, lang);
  return {
    slug: a.slug,
    date: a.date,
    title: v.title,
    description: v.description,
    minutes: v.minutes,
    rubric: a.rubric,
    news: a.news,
    ...(cover ? { cover: cover.src } : {}),
  };
}

/** a card for a headline-only list: no description and no photo, to keep page data small */
export function lineOf(a: CatalogArticle, lang: Lang): Card {
  const v = inLang(a, lang);
  return { slug: a.slug, date: a.date, title: v.title, description: '', minutes: v.minutes, rubric: a.rubric, news: a.news };
}

/** a clock reading `hours` later, in the site's isoDate shape */
function later(now: string, hours: number) {
  const d = new Date(`${now.slice(0, 19)}Z`);
  d.setUTCHours(d.getUTCHours() + hours);
  return d.toISOString().slice(0, 19);
}

/**
 * Scheduled articles go into page data when they are due before the next build, so the
 * browser can show them on time. The site rebuilds every hour and on every change: six
 * hours leaves room for a late or skipped scheduled run.
 */
const LOOKAHEAD_HOURS = 6;

function split(c: Catalog, now: string) {
  const until = later(now, LOOKAHEAD_HOURS);
  const published: CatalogArticle[] = [];
  const upcoming: CatalogArticle[] = [];
  for (const a of c.all) {
    if (isPublished(a.date, now)) published.push(a);
    else if (a.iso <= until) upcoming.push(a);
  }
  return { published, upcoming };
}

const views = new Map<string, ReturnType<typeof split>>();
function view(c: Catalog, now: string) {
  let v = views.get(now);
  if (!v) {
    v = split(c, now);
    views.set(now, v);
  }
  return v;
}

/**
 * The newest n briefs for side columns, plus the last n scheduled ones due before the next
 * build. The column is on every article page and shows n lines, so the whole morning batch
 * (50 briefs) would add about 12 KB to each of them. While the batch is coming out, the
 * hourly build brings in the earlier ones; the front page and the lists carry them all.
 */
function latestCards(c: Catalog, lang: Lang, now: string, n: number, except?: string) {
  const { published, upcoming } = view(c, now);
  const pick = (list: CatalogArticle[]) => list.filter((a) => a.news && a.slug !== except);
  return [...pick(upcoming).slice(0, n), ...pick(published).slice(0, n)].map((a) => lineOf(a, lang));
}

/* ---------- the front page ---------- */

export function frontData(c: Catalog, lang: Lang, now = BUILD_NOW): FrontData {
  const { published, upcoming } = view(c, now);
  const chosen = new Set<CatalogArticle>(upcoming);
  // enough of each rubric for every block of the front page, with room for the ones
  // the browser drops (scheduled, or already used in a block higher up)
  for (const a of published.slice(0, 40)) chosen.add(a);
  for (const r of RUBRICS) for (const a of published.filter((x) => x.rubric === r).slice(0, 12)) chosen.add(a);
  for (const a of published.filter((x) => !x.news).slice(0, 14)) chosen.add(a);
  for (const s of featuredArticleSlugs) {
    const a = c.bySlug.get(s);
    if (a && isPublished(a.date, now)) chosen.add(a);
  }
  const pool = [...chosen].sort((a, b) => b.iso.localeCompare(a.iso)).map((a) => cardOf(a, lang));
  return { kind: 'front', pool };
}

/* ---------- rubric pages and the archive ---------- */

/** tags that only say which rubric a brief is in */
const DESK_TAGS = new Set(['it-news', 'ai-news', 'it-hírek', 'ai-hírek', 'it-správy', 'ai-správy', 'news', 'hírek', 'správy']);

/** the most used tags of a set of articles, in a language (desk tags and the rubric's own name left out) */
function topTags(list: CatalogArticle[], lang: Lang, n: number) {
  const counts = new Map<string, { tag: string; n: number }>();
  for (const a of list) {
    const tags = inLang(a, lang).tags;
    // a desk brief's first two tags name its desk ("it-news, hardware"): nothing new on the desk's own page
    for (const t of a.news && a.rubric !== 'news' ? tags.slice(2) : tags) {
      const key = t.trim().toLowerCase();
      if (!key || DESK_TAGS.has(key)) continue;
      const e = counts.get(key) ?? { tag: t.trim(), n: 0 };
      e.n++;
      counts.set(key, e);
    }
  }
  return [...counts.values()].filter((e) => e.n > 1).sort((a, b) => b.n - a.n || a.tag.localeCompare(b.tag)).slice(0, n);
}

export function listData(c: Catalog, rubric: Rubric | null, page: number, lang: Lang, now = BUILD_NOW): ListData | null {
  const { published, upcoming } = view(c, now);
  const items = rubric ? published.filter((a) => inRubric(a, rubric)) : published;
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  if (page < 1 || page > pages) return null;
  const data: ListData = {
    kind: 'list',
    rubric,
    page,
    pages,
    total: items.length,
    items: items.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((a) => cardOf(a, lang)),
    upcoming: page === 1 ? (rubric ? upcoming.filter((a) => inRubric(a, rubric)) : upcoming).map((a) => cardOf(a, lang)) : [],
    latest: latestCards(c, lang, now, 8),
  };
  if (page === 1) {
    // the rubric's front: its topics from the last ~300 articles, the desks under News, and the long-form for the side
    data.tags = topTags(items.slice(0, 300), lang, 12);
    if (rubric === 'news') {
      const onPage = new Set(items.slice(0, PER_PAGE).map((a) => a.slug));
      data.desks = DESKS.map((d) => ({
        rubric: d as Rubric,
        items: items
          .filter((a) => a.rubric === d && !onPage.has(a.slug))
          .slice(0, 4)
          .map((a) => cardOf(a, lang)),
      })).filter((d) => d.items.length);
    }
    if (!rubric || rubric === 'news' || DESKS.includes(rubric as never)) {
      data.features = published
        .filter((a) => !a.news)
        .slice(0, 5)
        .map((a) => lineOf(a, lang));
    }
  }
  return data;
}

/** how many pages each list has, for the prerenderer and the sitemap */
export function listPages(c: Catalog, now = BUILD_NOW): { rubric: Rubric | null; pages: number; total: number }[] {
  const { published } = view(c, now);
  return [null, ...RUBRICS].map((rubric) => {
    const total = rubric ? published.filter((a) => inRubric(a, rubric)).length : published.length;
    return { rubric, total, pages: Math.max(1, Math.ceil(total / PER_PAGE)) };
  });
}

/* ---------- an article ---------- */

/** tags every brief of a kind shares: they say nothing about how close two articles are */
const GENERIC = new Set(['ai-news', 'it-news', 'news']);
const tagsOf = (a: CatalogArticle) =>
  (a.versions.en ?? inLang(a, 'en')).tags.map((t) => t.trim().toLowerCase()).filter((t) => !GENERIC.has(t));

let tagIndex: Map<string, CatalogArticle[]> | null = null;
let tagIndexOf: Catalog | null = null;
function byTag(c: Catalog) {
  if (tagIndex && tagIndexOf === c) return tagIndex;
  tagIndex = new Map();
  for (const a of c.all) for (const t of tagsOf(a)) (tagIndex.get(t) ?? tagIndex.set(t, []).get(t)!).push(a);
  tagIndexOf = c;
  return tagIndex;
}

/**
 * Up to `n` published articles of the same rubric, the ones sharing the most tags first,
 * then the ones closest in time: a brief about a GPU leads to the other GPU news of the week.
 */
export function relatedTo(c: Catalog, a: CatalogArticle, n: number, now = BUILD_NOW): CatalogArticle[] {
  const score = new Map<CatalogArticle, number>();
  for (const t of tagsOf(a)) {
    for (const b of byTag(c).get(t) ?? []) {
      if (b === a || b.rubric !== a.rubric || !isPublished(b.date, now)) continue;
      score.set(b, (score.get(b) ?? 0) + 1);
    }
  }
  const t0 = Date.parse(a.iso);
  const gap = (b: CatalogArticle) => Math.abs(Date.parse(b.iso) - t0);
  let picks = [...score.entries()]
    .filter(([, s]) => s >= (tagsOf(a).length > 2 ? 2 : 1))
    .sort((x, y) => y[1] - x[1] || gap(x[0]) - gap(y[0]))
    .map(([b]) => b)
    .slice(0, n);
  if (picks.length < n) {
    // fill with the rubric's articles nearest in time
    const near = view(c, now)
      .published.filter((b) => b !== a && b.rubric === a.rubric && !picks.includes(b))
      .sort((x, y) => gap(x) - gap(y))
      .slice(0, n - picks.length);
    picks = [...picks, ...near];
  }
  return picks;
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ALSO_READ: Record<Lang, string> = { en: 'Also read', hu: 'Ezt is érdemes elolvasni', sk: 'Prečítajte si aj' };

/**
 * The article text as HTML. Links to other sites open in a new tab, and a long article
 * gets one quiet "also read" note before its second subheading.
 */
const unescapeHtml = (s: string) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'section';

/**
 * Gives every h2 of an article an id (for links into the text) and lists them for the
 * "On this page" box, so the box is in the prerendered page and does not push the
 * text down once the page has loaded.
 */
export function withHeadingIds(html: string): { html: string; toc: { id: string; text: string }[] } {
  const used = new Set<string>();
  const toc: { id: string; text: string }[] = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const text = unescapeHtml(inner.replace(/<[^>]+>/g, '')).trim();
    let id = slugify(text);
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export function bodyHtml(a: CatalogArticle, lang: Lang, inline?: CatalogArticle): string {
  const shown = shownLang(a, lang);
  // a YouTube or X link on its own line becomes an embed (see src/content/embeds.ts)
  let out = embedLinks(marked.parse(a.bodies[shown] ?? '', { async: false }) as string, lang).replace(
    /<a href="(https?:\/\/(?!softwaredevelopment\.hu)[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"',
  );
  // GitHub-style task lists: the boxes are read-only, so they are marked as such for screen readers
  out = out.replace(/<input (checked="" )?disabled="" type="checkbox">/g, (m) => m.replace('<input ', '<input aria-label="✓" '));
  if (!a.news && inline) {
    const at = out.indexOf('<h2', out.indexOf('<h2') + 1);
    if (at > 0) {
      const r = inLang(inline, lang);
      const note = `<aside class="prose-related"><span>${escapeHtml(ALSO_READ[lang])}</span><a href="${localePath(articleHref(inline.slug), lang)}" data-internal>${escapeHtml(r.title)}</a></aside>`;
      out = out.slice(0, at) + note + out.slice(at);
    }
  }
  return out;
}

/** an image under public/ in this language if it exists, else the English one */
function ogFor(c: Catalog, base: string, lang: Lang) {
  return fs.existsSync(path.join(c.root, 'public/og', `${base}.${lang}.png`)) ? `/og/${base}.${lang}.png` : `/og/${base}.en.png`;
}

/**
 * The link-preview picture of an article: a long-form article with a photo shares the photo
 * with the site's mark (photo-share.jpg next to cover.webp), one with its own share picture
 * shares that (a news brief's: its photo and headline, from `newspaper.mjs briefs`), and a news
 * brief without one shares the news rubric's card.
 */
export function shareImageOf(c: Catalog, a: CatalogArticle, lang: Lang): { src: string; alt?: string } {
  const v = inLang(a, lang);
  // a brief's share picture has the headline in its own language on it, so only that language uses it
  const own = a.news ? v.image : (v.image ?? a.versions.en?.image ?? a.versions.hu?.image ?? a.versions.sk?.image);
  const cover = coverOf(a, lang);
  const photoShare = cover && /\/cover\.(webp|jpg)$/.test(cover.src) ? cover.src.replace(/cover\.\w+$/, 'photo-share.jpg') : undefined;
  if (photoShare && fs.existsSync(path.join(c.root, 'public', photoShare))) return { src: photoShare, alt: cover!.alt };
  if (own) return { src: own, alt: v.title };
  if (a.news) return { src: ogFor(c, 'news', lang) };
  return { src: '/og.png' };
}

export function articleData(c: Catalog, slug: string, lang: Lang, now = BUILD_NOW): ArticleData | null {
  const a = c.bySlug.get(slug);
  if (!a) return null;
  const shown = shownLang(a, lang);
  const v = a.versions[shown]!;
  const related = relatedTo(c, a, 4, now);
  const used = new Set([a.slug, ...related.map((r) => r.slug)]);
  const more = view(c, now)
    .published.filter((b) => b.rubric === a.rubric && !used.has(b.slug))
    .slice(0, 5);
  const cover = coverOf(a, lang);
  return {
    kind: 'article',
    card: cardOf(a, lang),
    lang: shown,
    langs: LANGS.filter((l) => a.versions[l]),
    tags: v.tags,
    ...(v.updated ? { updated: v.updated } : {}),
    image: shareImageOf(c, a, lang).src,
    ...(cover ? { cover } : {}),
    ...withHeadingIds(bodyHtml(a, lang, related[0])),
    published: isPublished(a.date, now),
    related: related.map((r) => cardOf(r, lang)),
    more: more.map((r) => lineOf(r, lang)),
    latest: latestCards(c, lang, now, 8, a.slug),
  };
}

/* ---------- any page ---------- */

/** the page data of an address (with its /hu or /sk prefix), or null for an unknown list or article */
export function pageDataFor(url: string, c = loadCatalog(), now = BUILD_NOW): PageData | null {
  const pathname = url.split(/[?#]/)[0];
  const lang = langOfPath(pathname);
  const bare = stripLang(pathname);
  if (bare === '/') return frontData(c, lang, now);
  const list = parseListPath(bare);
  if (list) {
    if (list.rubric !== null && !(RUBRICS as string[]).includes(list.rubric)) return null;
    return listData(c, list.rubric as Rubric | null, list.page, lang, now);
  }
  const slug = parseArticlePath(bare);
  if (slug) return articleData(c, slug, lang, now);
  return { kind: 'none' };
}

/* ---------- the search index ---------- */

/**
 * The search index of a language (src/data/searchIndex.ts reads it): one file per month of
 * rows [slug, date, title, description, tags, rubric, news, minutes, cover], newest first,
 * and index.json with the months. Only published articles. File name → JSON text.
 */
export function searchIndexFiles(lang: Lang, c = loadCatalog(), now = BUILD_NOW): Record<string, string> {
  const months = new Map<string, unknown[]>();
  for (const a of view(c, now).published) {
    const v = inLang(a, lang);
    const cover = coverOf(a, lang)?.src;
    const row = [a.slug, a.date, v.title, v.description, v.tags.join('|'), a.rubric, a.news ? 1 : 0, v.minutes, ...(cover ? [cover] : [])];
    const m = a.iso.slice(0, 7);
    (months.get(m) ?? months.set(m, []).get(m)!).push(row);
  }
  const list = [...months.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  const files: Record<string, string> = { index: JSON.stringify({ months: list.map(([m, rows]) => ({ m, n: rows.length })) }) };
  for (const [m, rows] of list) files[m] = JSON.stringify(rows);
  return files;
}
