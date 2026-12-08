import type { Rubric } from '../data/news';

/**
 * The site is a news front page first: `/` lists the articles and news.
 * The services (website, web app, mobile app, brand identity), how the work goes
 * and the contact form live on their own page, and every "#contact"-style section
 * link points there. The old /portfolio/ and /project/<id>/ addresses redirect here.
 */
export const SERVICES = '/services/';

/** every article and brief, newest first, 30 to a page: /articles/, /articles/page/2/ … */
export const ARCHIVE = '/articles/';
/** the search over every article (titles, standfirsts and tags) */
export const SEARCH = '/search/';
/** list pages hold this many articles */
export const PER_PAGE = 30;

/** a rubric's own pages (/section/gaming/, /section/gaming/page/2/), or the archive's for null */
export const sectionPath = (rubric: Rubric | null, page = 1) => `${rubric ? `/section/${rubric}/` : ARCHIVE}${page > 1 ? `page/${page}/` : ''}`;

export const articleHref = (slug: string) => `/articles/${slug}/`;

/** the address without the language prefix → which list it is: { rubric, page } or null */
export function parseListPath(bare: string): { rubric: string | null; page: number } | null {
  const m = /^\/(?:articles|section\/([a-z0-9-]+))\/(?:page\/(\d+)\/?)?$/.exec(bare.endsWith('/') ? bare : `${bare}/`);
  if (!m) return null;
  const page = m[2] ? Number(m[2]) : 1;
  return page >= 1 ? { rubric: m[1] ?? null, page } : null;
}

/** `/articles/<slug>/` → slug (not the archive's own page/ addresses) */
export function parseArticlePath(bare: string): string | null {
  const m = /^\/articles\/([^/]+)\/?$/.exec(bare);
  return m && m[1] !== 'page' ? decodeURIComponent(m[1]) : null;
}
