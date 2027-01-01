/**
 * Build-time SEO for a single-page app on GitHub Pages.
 *
 * GitHub Pages cannot rewrite URLs, and crawlers and link previews often do not
 * run JavaScript. So after the build this writes a real HTML file for every
 * route (home, each case study, the article index and each article), in English
 * at the bare path, in Hungarian under /hu/ and in Slovak under /sk/, each with
 * its own title, description, canonical URL, Open Graph / Twitter tags and
 * structured data, plus sitemap.xml, robots.txt and a noindex 404 page.
 * The app then takes over as usual and keeps the head current (useSeo).
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { projects } from '../src/data/projects.ts';
import { site } from '../src/data/site.ts';
import { en } from '../src/i18n/en.ts';
import { hu } from '../src/i18n/hu.ts';
import { sk } from '../src/i18n/sk.ts';
import { localePath } from '../src/i18n/paths.ts';
import { isoWithZone, isPublished, nowIso } from '../src/content/frontmatter.ts';
import { articleLd, clip, newsGraph, siteGraph } from '../src/lib/seo-shared.ts';
import { loadCatalog, listPages, searchIndexFiles, shareImageOf } from '../src/data/catalog.server.ts';
import type { Catalog, CatalogArticle } from '../src/data/catalog.server.ts';
import { inLang } from '../src/data/articles.ts';
import { RUBRICS, coverOf, inRubric, isDesk } from '../src/data/news.ts';
import type { Rubric } from '../src/data/news.ts';
import { GROWTH } from '../src/i18n/growth.ts';
import { SEARCH, SERVICES, articleHref, sectionPath } from '../src/lib/routes.ts';
import { SERVICES_PAGE } from '../src/i18n/servicesPage.ts';
import { tracks } from '../src/data/interview/tracks.ts';
import { modules as courseModules } from '../src/data/courseSyllabus.ts';
import { readyLandings } from '../src/data/landings.ts';
import { industries, INDUSTRIES_SEO } from '../src/data/industries.ts';
import { industryDemo } from '../src/data/industryDemo.ts';
import { CHECK_SEO } from '../src/data/siteCheck.ts';
import { JOBS_SEO } from '../src/data/jobsSeo.ts';
import { EFFECTS_SEO } from '../src/effects/seo.ts';

type Lang = 'en' | 'hu' | 'sk';
const LANGS = ['en', 'hu', 'sk'] as const;
const DICTS = { en, hu, sk };
const OG_LOCALE: Record<Lang, string> = { en: 'en_GB', hu: 'hu_HU', sk: 'sk_SK' };
const FEED_LANG: Record<Lang, string> = { en: 'en-GB', hu: 'hu-HU', sk: 'sk-SK' };
const NEWS_WORD: Record<Lang, string> = { en: 'News', hu: 'Hírek', sk: 'Správy' };
/** the site's feed, or a rubric's (/section/gaming/feed.xml), in a language */
const feedPath = (lang: Lang, rubric: Rubric | null = null) => localePath(rubric ? `${sectionPath(rubric)}feed.xml` : '/feed.xml', lang);

/** a rubric's name in a language, as the pages show it */
const rubricName = (r: Rubric, lang: Lang) => {
  const g = GROWTH[lang];
  return r === 'news' ? g.front.news : isDesk(r) ? g.desks[r].name : g.topics[r].name;
};
const rubricIntro = (r: Rubric | null, lang: Lang) => {
  const g = GROWTH[lang];
  return !r ? DICTS[lang].seo.articlesDescription : r === 'news' ? g.front.tagline : isDesk(r) ? g.desks[r].desc : g.topics[r].desc;
};

/** the build's clock (Budapest), the same one the prerendered pages use */
const buildNow = () => nowIso(new Date(process.env.BUILD_NOW ?? Date.now()));

/** a share picture in the page's language, else the English one (public/og/…) */
const ogFor = (root: string, base: string, lang: Lang) =>
  fs.existsSync(path.join(root, 'public/og', `${base}.${lang}.png`)) ? `/og/${base}.${lang}.png` : `/og/${base}.en.png`;

interface Page {
  /** full path including the /hu or /sk prefix */
  path: string;
  lang: Lang;
  /** the page's path in each language it exists in, for hreflang */
  alternates?: Partial<Record<Lang, string>>;
  title: string;
  description: string;
  type?: 'website' | 'article';
  /** link-preview picture under public/, defaults to the site card */
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  jsonLd?: object;
  lastmod?: string;
  /** a news page: the publication's graph instead of the portfolio's (person, services) */
  newsPage?: boolean;
  /** og article:* tags */
  article?: { published: string; modified: string; section: string; tags: string[] };
  /** the rubric's own feed, linked next to the site's */
  rubricFeed?: Rubric;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// JSON inside <script>: never let a value close the tag early
const ld = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

const MARKER = /<!--seo-->[\s\S]*?<!--\/seo-->|<!--seo-->/;

function hreflang(page: Page) {
  const alt = page.alternates;
  const present = LANGS.filter((l) => alt?.[l]);
  if (!alt || present.length < 2) return [];
  return [
    ...present.map((l) => `<link rel="alternate" hreflang="${l}" href="${site.url}${alt[l]}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site.url}${alt.en ?? alt[present[0]]}" />`,
  ];
}

function headTags(page: Page) {
  const url = site.url + page.path;
  const image = page.image?.startsWith('http') ? page.image : site.url + (page.image ?? site.ogImage);
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    // large previews in search and Discover (a news site's pictures are its own or licensed)
    `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...hreflang(page),
    `<meta property="og:type" content="${page.type ?? 'website'}" />`,
    `<meta property="og:site_name" content="${esc(site.brand)}" />`,
    ...(site.fbAppId ? [`<meta property="fb:app_id" content="${esc(site.fbAppId)}" />`] : []),
    `<meta property="og:locale" content="${OG_LOCALE[page.lang]}" />`,
    ...LANGS.filter((l) => l !== page.lang && (!page.alternates || page.alternates[l])).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`),
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(page.imageAlt ?? `${site.brand}: ${page.title}`)}" />`,
    ...(page.article
      ? [
          `<meta property="article:published_time" content="${page.article.published}" />`,
          `<meta property="article:modified_time" content="${page.article.modified}" />`,
          `<meta property="article:section" content="${esc(page.article.section)}" />`,
          ...page.article.tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json" id="site-jsonld">${ld(page.newsPage ? newsGraph() : siteGraph())}</script>`,
    `<link rel="alternate" type="application/rss+xml" title="${esc(site.brand)}: ${NEWS_WORD[page.lang]}" href="${site.url}${feedPath(page.lang)}" />`,
    ...(page.rubricFeed
      ? [`<link rel="alternate" type="application/rss+xml" title="${esc(site.brand)}: ${esc(rubricName(page.rubricFeed, page.lang))}" href="${site.url}${feedPath(page.lang, page.rubricFeed)}" />`]
      : []),
  ];
  if (page.jsonLd) {
    tags.push(`<script type="application/ld+json" id="page-jsonld">${ld(page.jsonLd)}</script>`);
  }
  return `<!--seo-->\n    ${tags.join('\n    ')}\n    <!--/seo-->`;
}

/** a page that only forwards to another address on the site, keeping a #section */
const redirectPage = (to: string) => `<!doctype html>
<html><head><meta charset="utf-8"><title>${esc(site.brand)}</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${site.url}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head><body><a href="${to}">${esc(site.brand)}</a></body></html>
`;

const render = (html: string, page: Page) =>
  html.replace(MARKER, headTags(page)).replace(/<html lang="[a-z]+"/, `<html lang="${page.lang}"`);

const both = (bare: string) => ({ en: bare, hu: localePath(bare, 'hu'), sk: localePath(bare, 'sk') });
/** the address in every language a content file exists for */
const whereExists = (bare: string, exists: (l: Lang) => boolean) =>
  Object.fromEntries(LANGS.filter(exists).map((l) => [l, localePath(bare, l)])) as Partial<Record<Lang, string>>;

const home: Page = { path: '/', lang: 'en', alternates: both('/'), title: en.seo.frontTitle, description: en.seo.frontDescription, newsPage: true };

function pages(root: string, c: Catalog, now: string): Page[] {
  const list: Page[] = [];
  const lists = listPages(c, now);

  for (const lang of LANGS) {
    const t = DICTS[lang];
    const og = (base: string) => ogFor(root, base, lang);
    const at = (bare: string) => localePath(bare, lang);

    // the news front page, and the services page (website, web app, mobile app, brand identity, contact)
    list.push({ path: at('/'), lang, alternates: both('/'), title: t.seo.frontTitle, description: t.seo.frontDescription, image: og('front'), newsPage: true });
    list.push({ path: at(SERVICES), lang, alternates: both(SERVICES), title: SERVICES_PAGE[lang].seoTitle, description: SERVICES_PAGE[lang].seoDescription, image: og('services') });

    // the archive and each rubric, with their numbered pages (each its own canonical address)
    for (const { rubric, pages: count, total } of lists) {
      for (let n = 1; n <= count; n++) {
        const bare = sectionPath(rubric, n);
        const name = rubric ? rubricName(rubric, lang) : t.articles.title;
        const pageNote = count > 1 ? GROWTH[lang].hub.pageOf.replace('{page}', String(n)).replace('{pages}', String(count)) : '';
        list.push({
          path: at(bare),
          lang,
          alternates: both(bare),
          title: !rubric && n === 1 ? t.seo.articlesTitle : `${name}${n > 1 ? `, ${pageNote}` : ''} | ${site.brand}`,
          description: clip(`${rubricIntro(rubric, lang)}${n > 1 ? ` ${pageNote}.` : ''}`),
          image: og(rubric && (isDesk(rubric) || rubric === 'news') ? 'news' : 'front'),
          noindex: total === 0,
          newsPage: true,
          rubricFeed: rubric ?? undefined,
        });
      }
    }
    list.push({ path: at(SEARCH), lang, alternates: both(SEARCH), title: `${GROWTH[lang].hub.searchTitle} | ${site.brand}`, description: GROWTH[lang].hub.searchIntro, noindex: true, newsPage: true });

    // the free tools share with their own pictures (public/og/<tool>.<lang>.png)
    const ogTool = (tool: string) => ({ image: og(tool), imageAlt: tool === 'course' ? t.seo.courseTitle : tool === 'interview' ? t.seo.interviewTitle : tool === 'modernization' ? t.seo.modernTitle : tool === 'garage-designer' ? t.seo.garageTitle : tool === 'shirt-designer' ? t.seo.shirtTitle : tool === 'camera-study' ? t.seo.cameraTitle : t.seo.cvTitle });
    list.push({ path: at('/landing-pages/'), lang, alternates: both('/landing-pages/'), title: t.seo.landingTitle, description: t.seo.landingDescription, image: og('landing-pages'), imageAlt: t.seo.landingTitle });
    for (const l of readyLandings) {
      const bare = `/landing-pages/${l.slug}/`;
      list.push({ path: at(bare), lang, alternates: both(bare), title: `${l.name} — ${t.landing.seoTitle}`, description: `${l.concept[lang]} ${t.landing.seoDescription}`, image: og(`landing-${l.slug}`), imageAlt: `${l.name} — ${t.landing.seoTitle}` });
    }
    list.push({ path: at('/interview/'), lang, alternates: both('/interview/'), title: t.seo.interviewTitle, description: t.seo.interviewDescription, ...ogTool('interview') });
    list.push({ path: at('/course/'), lang, alternates: both('/course/'), title: t.seo.courseTitle, description: t.seo.courseDescription, ...ogTool('course') });
    for (const lesson of courseModules.flatMap((m) => m.lessons)) {
      // a page for every lesson that has content in this language
      const file = path.join(root, `src/content/course/${lesson.slug}.${lang}.json`);
      if (!fs.existsSync(file)) continue;
      const content = JSON.parse(fs.readFileSync(file, 'utf8')) as { intro: string };
      const bare = `/course/${lesson.slug}/`;
      list.push({
        path: at(bare),
        lang,
        alternates: whereExists(bare, (l) => fs.existsSync(path.join(root, `src/content/course/${lesson.slug}.${l}.json`))),
        title: `${lesson.title[lang]} — ${t.seo.courseTitle.split(':')[0]} | ${site.name}`,
        description: clip(content.intro),
        type: 'article',
        ...ogTool('course'),
      });
    }
    list.push({ path: at('/cv-maker/'), lang, alternates: both('/cv-maker/'), title: t.seo.cvTitle, description: t.seo.cvDescription, ...ogTool('cv-maker') });
    list.push({ path: at('/modernization/'), lang, alternates: both('/modernization/'), title: t.seo.modernTitle, description: t.seo.modernDescription, ...ogTool('modernization') });
    list.push({ path: at('/garage-designer/'), lang, alternates: both('/garage-designer/'), title: t.seo.garageTitle, description: t.seo.garageDescription, ...ogTool('garage-designer') });
    list.push({ path: at('/camera-study/'), lang, alternates: both('/camera-study/'), title: t.seo.cameraTitle, description: t.seo.cameraDescription, ...ogTool('camera-study') });
    list.push({ path: at('/effects/'), lang, alternates: both('/effects/'), title: EFFECTS_SEO[lang].title, description: EFFECTS_SEO[lang].description });
    // the IT job listings (scripts/jobs/fetch-jobs.mjs refreshes them every morning)
    const jobsData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/jobs/jobs.json'), 'utf8')) as { updated: string; jobs: unknown[] };
    const jobCount = jobsData.jobs.length;
    list.push({ path: at('/jobs/'), lang, alternates: both('/jobs/'), title: JOBS_SEO[lang].title, description: JOBS_SEO[lang].description, image: og('jobs'), imageAlt: JOBS_SEO[lang].title, noindex: jobCount === 0, lastmod: jobsData.updated || undefined });
    // the free website check and the industry offers
    list.push({ path: at('/website-check/'), lang, alternates: both('/website-check/'), title: CHECK_SEO[lang].title, description: CHECK_SEO[lang].description, image: og('website-check'), imageAlt: CHECK_SEO[lang].title });
    list.push({ path: at('/industries/'), lang, alternates: both('/industries/'), title: INDUSTRIES_SEO.title[lang], description: INDUSTRIES_SEO.description[lang], image: og('industries'), imageAlt: INDUSTRIES_SEO.title[lang] });
    for (const ind of industries) {
      const bare = `/industries/${ind.slug}/`;
      const url = site.url + at(bare);
      list.push({
        path: at(bare),
        lang,
        alternates: both(bare),
        title: ind.seo.title[lang],
        description: ind.seo.description[lang],
        image: og(`industry-${ind.slug}`),
        imageAlt: `${ind.hero.kicker[lang]} — ${industryDemo(ind)?.name ?? ''}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Service', name: ind.hero.kicker[lang], description: ind.seo.description[lang], url, provider: { '@id': `${site.url}/#person` }, areaServed: 'HU', inLanguage: lang },
            { '@type': 'FAQPage', mainEntity: ind.faq.map((f) => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })) },
          ],
        },
      });
    }
    for (const tr of tracks) {
      // only tracks whose question set is in the build
      if (!fs.existsSync(path.join(root, `src/data/interview/${tr.id}.${lang}.json`))) continue;
      const bare = `/interview/${tr.id}/`;
      list.push({
        path: at(bare),
        lang,
        alternates: whereExists(bare, (l) => fs.existsSync(path.join(root, `src/data/interview/${tr.id}.${l}.json`))),
        title: t.seo.interviewTrackTitle.replace('{name}', tr.title[lang]),
        description: clip(t.seo.interviewTrackDescription.replace('{name}', tr.title[lang]).replace('{text}', tr.text[lang])),
        ...ogTool('interview'),
      });
    }

    for (const a of c.all) {
      // a page per language the article is written in
      const version = a.versions[lang];
      if (!version) continue;
      const bare = articleHref(a.slug);
      const url = site.url + at(bare);
      const share = shareImageOf(c, a, lang);
      const cover = coverOf(a, lang);
      const section = rubricName(a.rubric, lang);
      list.push({
        path: at(bare),
        lang,
        alternates: whereExists(bare, (l) => !!a.versions[l]),
        title: `${version.title} | ${site.brand}`,
        description: clip(version.description),
        type: 'article',
        // scheduled articles get a live page now (so posts can link to it) but stay out of
        // search and the sitemap until the daily rebuild after their date
        noindex: !isPublished(a.date, now),
        image: share.src,
        imageAlt: share.alt,
        lastmod: isoWithZone(version.updated ?? version.date),
        newsPage: true,
        article: { published: isoWithZone(version.date), modified: isoWithZone(version.updated ?? version.date), section, tags: version.tags },
        rubricFeed: a.rubric,
        jsonLd: articleLd({
          url,
          title: version.title,
          description: version.description,
          date: version.date,
          updated: version.updated,
          lang,
          tags: version.tags,
          images: [cover?.src, share.src].filter((x): x is string => !!x),
          news: a.news,
          section,
          crumbs: [
            { name: GROWTH[lang].front.frontPage, url: `${site.url}${at('/')}` },
            { name: section, url: `${site.url}${at(sectionPath(a.rubric))}` },
          ],
        }),
      });
    }
  }
  return list;
}

/** Budapest local time → RFC 822 */
const rssDate = (date: string) => new Date(isoWithZone(date)).toUTCString();

const xmlUrl = (loc: string, lastmod?: string) =>
  lastmod ? `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>` : `  <url>\n    <loc>${loc}</loc>\n  </url>`;
const urlset = (urls: string[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

/**
 * sitemap.xml is an index: one file for the site's pages and lists, and one per month of
 * articles (sitemap-articles-2026-12.xml …), so no file nears the 50,000 address limit and
 * a month that no longer changes keeps its date. news-sitemap.xml lists the last two days'
 * articles for Google News.
 */
function writeSitemaps(outDir: string, all: Page[], c: Catalog, now: string) {
  const indexable = all.filter((p) => !p.noindex);
  const byMonth = new Map<string, Page[]>();
  const other: Page[] = [];
  for (const p of indexable) {
    if (p.type === 'article' && p.lastmod) {
      const m = (p.article?.published ?? p.lastmod).slice(0, 7);
      (byMonth.get(m) ?? byMonth.set(m, []).get(m)!).push(p);
    } else other.push(p);
  }
  const files: { name: string; lastmod?: string }[] = [];
  fs.writeFileSync(path.join(outDir, 'sitemap-pages.xml'), urlset(other.map((p) => xmlUrl(site.url + p.path))));
  files.push({ name: 'sitemap-pages.xml' });
  for (const [m, list] of [...byMonth.entries()].sort((a, b) => b[0].localeCompare(a[0]))) {
    const name = `sitemap-articles-${m}.xml`;
    fs.writeFileSync(path.join(outDir, name), urlset(list.map((p) => xmlUrl(site.url + p.path, p.lastmod))));
    files.push({ name, lastmod: list.map((p) => p.lastmod!).sort().pop() });
  }
  fs.writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files
      .map((f) => `  <sitemap>\n    <loc>${site.url}/${f.name}</loc>${f.lastmod ? `\n    <lastmod>${f.lastmod}</lastmod>` : ''}\n  </sitemap>`)
      .join('\n')}\n</sitemapindex>\n`,
  );

  // Google News: published in the last 48 hours, at most 1000
  const since = new Date(Date.parse(`${now}Z`) - 48 * 3600e3).toISOString().slice(0, 19);
  const recent = c.all.filter((a) => isPublished(a.date, now) && a.iso >= since).slice(0, 1000);
  const news = recent.flatMap((a) =>
    LANGS.filter((l) => a.versions[l]).map((l) => {
      const v = a.versions[l]!;
      return [
        '  <url>',
        `    <loc>${site.url}${localePath(articleHref(a.slug), l)}</loc>`,
        '    <news:news>',
        `      <news:publication><news:name>${esc(site.brand)}</news:name><news:language>${l}</news:language></news:publication>`,
        `      <news:publication_date>${isoWithZone(v.date)}</news:publication_date>`,
        `      <news:title>${esc(v.title)}</news:title>`,
        '    </news:news>',
        '  </url>',
      ].join('\n');
    }),
  );
  fs.writeFileSync(
    path.join(outDir, 'news-sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${news.slice(0, 1000).join('\n')}\n</urlset>\n`,
  );
}

const FEED_ITEMS = 50;

/** an RSS 2.0 item, with the photo as media:content when there is one */
function feedItem(a: CatalogArticle, lang: Lang) {
  const v = inLang(a, lang);
  const link = `${site.url}${localePath(articleHref(a.slug), lang)}`;
  const cover = coverOf(a, lang);
  return [
    '    <item>',
    `      <title>${esc(v.title)}</title>`,
    `      <link>${link}</link>`,
    `      <guid isPermaLink="true">${link}</guid>`,
    `      <pubDate>${rssDate(v.date)}</pubDate>`,
    `      <description>${esc(v.description)}</description>`,
    `      <category>${esc(rubricName(a.rubric, lang))}</category>`,
    ...v.tags.map((tag) => `      <category>${esc(tag)}</category>`),
    ...(cover ? [`      <media:content url="${site.url}${cover.src}" medium="image" type="image/${cover.src.endsWith('.webp') ? 'webp' : 'jpeg'}" width="1280" height="720" />`] : []),
    '    </item>',
  ].join('\n');
}

/** the site's feed and one per rubric, in each language: the newest 50 published */
function writeFeeds(outDir: string, c: Catalog, now: string) {
  const published = c.all.filter((a) => isPublished(a.date, now));
  for (const lang of LANGS) {
    for (const rubric of [null, ...RUBRICS] as (Rubric | null)[]) {
      const items = (rubric ? published.filter((a) => inRubric(a, rubric)) : published).slice(0, FEED_ITEMS);
      if (rubric && !items.length) continue;
      const self = `${site.url}${feedPath(lang, rubric)}`;
      const title = rubric ? `${site.brand}: ${rubricName(rubric, lang)}` : site.brand;
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">',
        '  <channel>',
        `    <title>${esc(title)}</title>`,
        `    <link>${site.url}${localePath(rubric ? sectionPath(rubric) : '/', lang)}</link>`,
        `    <atom:link href="${self}" rel="self" type="application/rss+xml" />`,
        `    <description>${esc(rubric ? rubricIntro(rubric, lang) : DICTS[lang].seo.frontDescription)}</description>`,
        `    <language>${FEED_LANG[lang]}</language>`,
        ...(items[0] ? [`    <lastBuildDate>${rssDate(items[0].date)}</lastBuildDate>`] : []),
        `    <image><url>${site.url}/icon-512.png</url><title>${esc(title)}</title><link>${site.url}${localePath('/', lang)}</link></image>`,
        ...items.map((a) => feedItem(a, lang)),
        '  </channel>',
        '</rss>',
        '',
      ].join('\n');
      const file = path.join(outDir, feedPath(lang, rubric));
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, xml);
    }
  }
}

/** the search index files, /search/<lang>/index.json and one per month (see catalog.server.ts) */
function writeSearchIndex(outDir: string, c: Catalog, now: string) {
  for (const lang of LANGS) {
    const dir = path.join(outDir, 'search', lang);
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, json] of Object.entries(searchIndexFiles(lang, c, now))) fs.writeFileSync(path.join(dir, `${name}.json`), json);
  }
}

export function seoPages(): Plugin {
  let root = process.cwd();
  let outDir = 'dist';
  return {
    name: 'seo-pages',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    // dev server and build: the home page's tags go into index.html itself
    transformIndexHtml(html) {
      return render(html, home);
    },
    closeBundle() {
      const indexFile = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const template = fs.readFileSync(indexFile, 'utf8');
      const now = buildNow();
      const c = loadCatalog(root);
      const all = pages(root, c, now);

      for (const page of all) {
        const file = path.join(outDir, page.path, 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, render(template, page));
      }

      // the old portfolio and case-study addresses: a small page that sends the visitor
      // (and search engines, through the canonical link) on to the services page
      for (const lang of LANGS) {
        const to = localePath(SERVICES, lang);
        for (const bare of ['/portfolio/', ...projects.map((p) => `/project/${p.id}/`)]) {
          const file = path.join(outDir, localePath(bare, lang), 'index.html');
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, redirectPage(to));
        }
      }

      // the T-shirt designer is now an app of its own (apps/polotervezo, built to /polotervezo/):
      // its old address sends the visitor there, in the language of the page they came from
      for (const lang of LANGS) {
        const file = path.join(outDir, localePath('/shirt-designer/', lang), 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, redirectPage(`/polotervezo/?lang=${lang}`));
      }

      // GitHub Pages serves this for any unknown URL (with a 404 status); the
      // app still boots, so client-side routes keep working
      fs.writeFileSync(
        path.join(outDir, '404.html'),
        render(template, { path: '/', lang: 'en', title: en.seo.notFoundTitle, description: en.seo.homeDescription, noindex: true }),
      );

      writeSitemaps(outDir, all, c, now);
      writeFeeds(outDir, c, now);
      writeSearchIndex(outDir, c, now);

      fs.writeFileSync(
        path.join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\nDisallow: /search/\nDisallow: /hu/search/\nDisallow: /sk/search/\n\nSitemap: ${site.url}/sitemap.xml\nSitemap: ${site.url}/news-sitemap.xml\n`,
      );
    },
  };
}
