import type { ArticleMeta } from '../content/frontmatter';
import { nowIso } from '../content/frontmatter';
import type { Lang } from './projects';

/**
 * Article types and small helpers shared by the app and the build.
 *
 * The articles themselves are no longer bundled into the app: with thousands of news
 * briefs their frontmatter alone would be megabytes of JavaScript. The build reads them
 * (src/data/catalog.server.ts) and gives every page only what it shows, as page data
 * (src/data/pageData.ts). The search index is a separate file, loaded when needed.
 */

/** Intl locale per site language (dates, numbers) */
export const LOCALE: Record<Lang, string> = { en: 'en-GB', hu: 'hu-HU', sk: 'sk-SK' };

export interface ArticleVersion extends ArticleMeta {
  minutes: number;
}

export interface Article {
  slug: string;
  date: string;
  versions: Partial<Record<Lang, ArticleVersion>>;
}

/** the version in the reader's language, falling back to whichever exists */
export function inLang(article: Article, lang: Lang): ArticleVersion {
  return (article.versions[lang] ?? article.versions.en ?? article.versions.hu ?? article.versions.sk)!;
}

/** the language actually shown: the reader's, else English, else whichever exists */
export const shownLang = (article: Article, lang: Lang): Lang =>
  article.versions[lang] ? lang : article.versions.en ? 'en' : article.versions.hu ? 'hu' : 'sk';

declare const __BUILD_NOW__: string;
/** the site clock at build time: what the prerendered pages were rendered with */
export const BUILD_NOW = nowIso(new Date(typeof __BUILD_NOW__ === 'string' ? __BUILD_NOW__ : Date.now()));

export function formatDate(iso: string, lang: Lang) {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString(LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric' });
}
