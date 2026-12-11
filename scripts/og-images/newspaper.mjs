// Share pictures, icons and Facebook images in the newspaper look (paper white, serif
// headlines, one editorial blue). Rendered from HTML with Playwright and the site's own fonts.
//
//   node scripts/og-images/newspaper.mjs [what…] [--facebook <dir>]
//
// what: articles | pages | more | icons | all (default: all)
//   articles  public/articles/<slug>/share.jpg, share-hu.jpg, share-sk.jpg for every article
//             whose frontmatter sets `image:` (the title, the rubric and the byline)
//   pages     public/og.png, public/og/{front,services,news}.{en,hu,sk}.png
//   more      public/og/industry-<slug>, industries, website-check and jobs .{en,hu,sk}.png
//   icons     public/apple-touch-icon.png, public/icon-512.png
//   briefs <slug>…  a news brief's own share picture (its cover photo, desk and headline):
//             public/articles/<slug>/share.jpg, share-hu.jpg, share-sk.jpg, and sets `image:`
//             in that language's .md, so every brief shared on Facebook gets its own thumbnail.
//             With --langs hu (comma list) only those languages.
//   --facebook <dir>  also the Facebook page's profile picture and cover photo
//
// Run with `node --experimental-strip-types` (Node 22.6+) for `more`, which reads src/data/*.ts.
// Needs Playwright (a dev dependency here) and a Chrome; set CHROME to its path if it is
// not at /usr/bin/google-chrome. Facebook caches previews: after a deploy, re-scrape a URL
// at https://developers.facebook.com/tools/debug/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PUB = path.join(ROOT, 'public');
const args = process.argv.slice(2);
const fbAt = args.indexOf('--facebook');
const fbDir = fbAt >= 0 ? args[fbAt + 1] : null;
const langsAt = args.indexOf('--langs');
const onlyLangs = langsAt >= 0 ? args[langsAt + 1].split(',') : null;
const KEYWORDS = new Set(['articles', 'pages', 'more', 'icons', 'all', 'briefs']);
const positional = args.filter((a, i) => !a.startsWith('--') && (fbAt < 0 || i !== fbAt + 1) && (langsAt < 0 || i !== langsAt + 1));
const what = new Set(positional.filter((a) => KEYWORDS.has(a)));
const briefSlugs = positional.filter((a) => !KEYWORDS.has(a));
const want = (k) => (what.size === 0 && !briefSlugs.length) || what.has('all') || what.has(k);

/* ---------- brand ---------- */

const C = { paper: '#FCFCFA', ink: '#121214', muted: '#3E3E42', dim: '#626268', line: '#E0DFDA', blue: '#00529C', grey: '#F2F2EE' };
const LANGS = ['en', 'hu', 'sk'];

// the mark's drawing lives in the site's LogoMark component
const logoSrc = fs.readFileSync(path.join(ROOT, 'src/components/news/LogoMark.tsx'), 'utf8');
const MARK = ['MARK_S', 'MARK_DOT'].map((k) => new RegExp(`${k} = '([^']+)'`).exec(logoSrc)[1]).join(' ');
const mark = (size, { bg = C.blue, fg = '#fff', round = false } = {}) =>
  `<svg viewBox="0 0 512 512" width="${size}" height="${size}" style="display:block;flex:none${round ? ';border-radius:50%' : ''}"><rect width="512" height="512" fill="${bg}"/><path d="${MARK}" fill="${fg}"/></svg>`;

const font = (file) => pathToFileURL(path.join(ROOT, 'node_modules', file)).href;
const FONTS = `
@font-face{font-family:Fraunces;font-weight:100 900;font-style:normal;src:url(${font('@fontsource-variable/fraunces/files/fraunces-latin-ext-full-normal.woff2')}) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Fraunces;font-weight:100 900;font-style:normal;src:url(${font('@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Inter;font-weight:100 900;src:url(${font('@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2')}) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Inter;font-weight:100 900;src:url(${font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}`;

const BASE_CSS = `${FONTS}
*{box-sizing:border-box;margin:0;padding:0}
body{background:${C.paper};color:${C.ink};font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.serif{font-family:Fraunces,serif;font-optical-sizing:auto;font-variation-settings:'SOFT' 0,'WONK' 0}
.wordmark{font-family:Fraunces,serif;font-weight:700;letter-spacing:-0.02em;line-height:1;white-space:nowrap}
.wordmark b{color:${C.blue};font-weight:700}
.kicker{font-weight:650;letter-spacing:.08em;text-transform:uppercase;color:${C.blue}}`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wordmark = (px) => `<span class="wordmark" style="font-size:${px}px">SoftwareDevelopment<b>.hu</b></span>`;

const COPY = {
  // the byline is the brand, never a person
  author: { en: 'SoftwareDevelopment.hu', hu: 'SoftwareDevelopment.hu', sk: 'SoftwareDevelopment.hu' },
  role: { en: 'Editorial desk, Budapest', hu: 'Szerkesztőség, Budapest', sk: 'Redakcia, Budapešť' },
  rubric: {
    websites: { en: 'Websites and visibility', hu: 'Weboldal és láthatóság', sk: 'Web a viditeľnosť' },
    software: { en: 'Custom software and digitalisation', hu: 'Egyedi szoftver és digitalizálás', sk: 'Softvér na mieru a digitalizácia' },
    integration: { en: 'Integration and modernisation', hu: 'Integráció és modernizálás', sk: 'Integrácia a modernizácia' },
    ai: { en: 'AI and technology', hu: 'AI és technológia', sk: 'AI a technológie' },
    news: { en: 'News', hu: 'Hírek', sk: 'Správy' },
  },
  rubrics: {
    en: ['News', 'Websites', 'Software', 'Integration', 'AI'],
    hu: ['Hírek', 'Weboldal', 'Szoftver', 'Integráció', 'AI'],
    sk: ['Správy', 'Weby', 'Softvér', 'Integrácia', 'AI'],
  },
  tagline: {
    en: 'News and analysis on websites, software development and artificial intelligence',
    hu: 'Hírek és elemzések weboldalakról, szoftverfejlesztésről és mesterséges intelligenciáról',
    sk: 'Správy a analýzy o weboch, vývoji softvéru a umelej inteligencii',
  },
  newsTitle: {
    en: 'The day’s software and AI news, in plain words',
    hu: 'A nap szoftveres és AI-hírei, érthetően',
    sk: 'Správy dňa zo sveta softvéru a AI, zrozumiteľne',
  },
  newsDek: {
    en: 'Short briefs every day: what happened and why it matters for a business.',
    hu: 'Rövid hírek minden nap: mi történt, és mit jelent egy cégnek.',
    sk: 'Krátke správy každý deň: čo sa stalo a čo to znamená pre firmu.',
  },
  servicesLabel: { en: 'Services', hu: 'Szolgáltatások', sk: 'Služby' },
  servicesTitle: {
    en: 'Websites, web apps, mobile apps and brand identity',
    hu: 'Weboldal, webalkalmazás, mobilalkalmazás és arculat',
    sk: 'Weby, webové a mobilné aplikácie a vizuálna identita',
  },
  services: {
    en: ['Website', 'Web app', 'Mobile app', 'Brand identity'],
    hu: ['Weboldal', 'Webalkalmazás', 'Mobilalkalmazás', 'Arculattervezés'],
    sk: ['Web', 'Webová aplikácia', 'Mobilná aplikácia', 'Vizuálna identita'],
  },
};
const LOCALE = { en: 'en-GB', hu: 'hu-HU', sk: 'sk-SK' };
const fmtDate = (d, lang) => new Date(`${d.slice(0, 10)}T12:00:00`).toLocaleDateString(LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric' });

/* ---------- templates ---------- */

/** the masthead row used on the 1200×630 cards */
const masthead = (right) => `
  <div style="height:10px;background:${C.blue}"></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:34px 64px 0">
    <div style="display:flex;align-items:center;gap:16px">${mark(50)}${wordmark(31)}</div>
    <div class="kicker" style="font-size:16px">${right}</div>
  </div>
  <div style="margin:22px 64px 0;height:3px;background:${C.ink}"></div>`;

const byline = (lang, right) => `
  <div style="position:absolute;left:64px;right:64px;bottom:40px;border-top:1px solid ${C.line};padding-top:20px;display:flex;align-items:center;justify-content:space-between">
    <div style="display:flex;align-items:center;gap:14px">
      ${mark(50)}
      <div><div style="font-weight:650;font-size:19px">${esc(COPY.author[lang])}</div><div style="font-size:15.5px;color:${C.dim};margin-top:2px">${esc(COPY.role[lang])}</div></div>
    </div>
    <div style="font-size:16px;color:${C.dim}">${right}</div>
  </div>`;

function articleCard({ title, lang, rubric, date }) {
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden">
    ${masthead(esc(COPY.rubric[rubric][lang]))}
    <div style="position:absolute;left:64px;right:64px;top:132px;bottom:132px;display:flex;align-items:center">
      <h1 class="serif fit" data-max="76" data-min="44" style="font-weight:640;line-height:1.06;letter-spacing:-0.012em;max-width:1040px">${esc(title)}</h1>
    </div>
    ${byline(lang, esc(fmtDate(date, lang)))}
  </div>`;
}

/**
 * A news brief's share picture: the cover photo on the right, the desk, the headline and the
 * date on the left. The headline makes each one unique even when briefs share a library photo.
 */
function briefCard({ title, lang, desk, date, photo }) {
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:${C.paper}">
    <div style="position:absolute;left:0;top:0;width:1200px;height:10px;background:${C.blue}"></div>
    <div style="position:absolute;right:0;top:10px;width:500px;height:620px;overflow:hidden;background:${C.grey}">
      <img src="${photo}" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%">
    </div>
    <div style="position:absolute;left:56px;top:46px;display:flex;align-items:center;gap:14px">${mark(44)}${wordmark(27)}</div>
    <div style="position:absolute;left:56px;top:112px;width:588px;height:3px;background:${C.ink}"></div>
    <div style="position:absolute;left:56px;top:140px;width:588px;bottom:104px;display:flex;flex-direction:column;justify-content:center;overflow:hidden">
      <div class="kicker" style="font-size:17px;margin-bottom:16px">${esc(desk)}</div>
      <h1 class="serif fit" data-max="54" data-min="32" style="font-weight:640;line-height:1.08;letter-spacing:-0.01em">${esc(title)}</h1>
    </div>
    <div style="position:absolute;left:56px;width:588px;bottom:40px;border-top:1px solid ${C.line};padding-top:18px;display:flex;justify-content:space-between;font-size:17px;color:${C.dim}">
      <span>${esc(fmtDate(date, lang))}</span><span style="font-weight:600;color:${C.ink}">softwaredevelopment.hu</span>
    </div>
  </div>`;
}

function frontCard(lang) {
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden">
    <div style="height:10px;background:${C.blue}"></div>
    <div style="position:absolute;left:64px;right:64px;top:110px;text-align:center">
      <div style="display:flex;justify-content:center;margin-bottom:34px">${mark(104)}</div>
      ${wordmark(76)}
      <div style="height:3px;background:${C.ink};margin:34px 0 0"></div>
      <div style="height:1px;background:${C.ink};margin:4px 0 0"></div>
      <div class="kicker" style="font-size:19px;margin-top:22px;display:flex;justify-content:center;gap:34px;color:${C.ink}">${COPY.rubrics[lang].map((r) => `<span>${esc(r)}</span>`).join('')}</div>
      <p class="serif" style="font-size:31px;line-height:1.3;margin:34px auto 0;max-width:920px;color:${C.muted};font-weight:420">${esc(COPY.tagline[lang])}</p>
    </div>
  </div>`;
}

function newsCard(lang) {
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden">
    ${masthead(esc(COPY.rubric.news[lang]))}
    <div style="position:absolute;left:64px;right:64px;top:132px;bottom:132px;display:flex;flex-direction:column;justify-content:center">
      <h1 class="serif" style="font-size:74px;font-weight:640;line-height:1.05;letter-spacing:-0.012em;max-width:1000px">${esc(COPY.newsTitle[lang])}</h1>
      <p style="font-size:25px;line-height:1.45;color:${C.muted};margin-top:22px;max-width:900px">${esc(COPY.newsDek[lang])}</p>
    </div>
    ${byline(lang, 'softwaredevelopment.hu')}
  </div>`;
}

/** the services page: four services under the masthead, no person or portrait */
function servicesCard(lang) {
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden">
    ${masthead(esc(COPY.servicesLabel[lang]))}
    <div style="position:absolute;left:64px;right:64px;top:150px">
      <h1 class="serif fit" data-max="68" data-min="44" style="font-weight:640;line-height:1.06;letter-spacing:-0.012em;max-width:1000px">${esc(COPY.servicesTitle[lang])}</h1>
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:150px;display:grid;grid-template-columns:repeat(4,1fr);border-top:3px solid ${C.ink}">
      ${COPY.services[lang].map((x, i) => `<div style="padding:16px 18px 0 0"><div style="font-size:15px;font-weight:650;color:${C.blue}">0${i + 1}</div><div class="serif" style="font-size:27px;font-weight:620;line-height:1.1;margin-top:6px">${esc(x)}</div></div>`).join('')}
    </div>
    ${byline(lang, 'softwaredevelopment.hu')}
  </div>`;
}

/** a page card: kicker, headline, one line under it and, if given, a picture on the right */
function pageCard({ lang, kicker, title, dek, picture, label }) {
  const text = `
    <div class="kicker" style="font-size:16px;margin-bottom:16px">${esc(kicker)}</div>
    <h1 class="serif fit" data-max="${picture ? 64 : 76}" data-min="40" style="font-weight:640;line-height:1.06;letter-spacing:-0.012em">${esc(title)}</h1>
    ${dek ? `<p style="font-size:23px;line-height:1.45;color:${C.muted};margin-top:20px">${esc(dek)}</p>` : ''}`;
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden">
    ${masthead(esc(label))}
    <div style="position:absolute;left:64px;right:${picture ? 520 : 64}px;top:132px;bottom:132px;display:flex;flex-direction:column;justify-content:center;overflow:hidden">${text}</div>
    ${picture ? `<div style="position:absolute;right:64px;top:150px;width:420px;height:310px;border:1px solid ${C.line};background:${C.grey};overflow:hidden"><img src="${picture}" style="width:100%;height:100%;object-fit:cover;object-position:50% 0"></div>` : ''}
    ${byline(lang, 'softwaredevelopment.hu')}
  </div>`;
}

/** the Facebook page's profile picture: shown as a circle, so the mark sits well inside it */
function fbProfile() {
  return `<div style="width:1080px;height:1080px;background:${C.blue};display:grid;place-items:center">
    <svg viewBox="0 0 512 512" width="1080" height="1080"><path d="${MARK}" fill="#fff" transform="translate(256 256) scale(0.78) translate(-256 -252)"/></svg>
  </div>`;
}

/**
 * The Facebook cover (1640×624, shown 820×312 on desktop and cropped to the middle
 * 1:1.78 on phones): masthead and rubrics in the middle, clear of the profile picture
 * at the bottom left.
 */
function fbCover(lang) {
  return `<div style="position:relative;width:1640px;height:624px;overflow:hidden;background:${C.paper}">
    <div style="height:14px;background:${C.blue}"></div>
    <div style="position:absolute;left:0;right:0;top:120px;text-align:center">
      ${wordmark(104)}
      <div style="width:1060px;margin:36px auto 0;height:4px;background:${C.ink}"></div>
      <div style="width:1060px;margin:5px auto 0;height:1.5px;background:${C.ink}"></div>
      <div class="kicker" style="font-size:25px;margin-top:28px;display:flex;justify-content:center;gap:46px;color:${C.ink}">${COPY.rubrics[lang].map((r) => `<span>${esc(r)}</span>`).join('')}</div>
      <p class="serif" style="font-size:36px;line-height:1.3;margin:34px auto 0;max-width:1000px;color:${C.muted};font-weight:420">${esc(COPY.tagline[lang])}</p>
    </div>
  </div>`;
}

/* ---------- articles ---------- */

function frontmatter(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const end = raw.indexOf('\n---', 4);
  const out = {};
  for (const line of raw.slice(4, end).split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) out[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

const growth = fs.readFileSync(path.join(ROOT, 'src/data/growth.ts'), 'utf8');
const topicBlock = /const TOPIC_OF[^{]*\{([\s\S]*?)\n\};/.exec(growth)[1];
const TOPIC_OF = Object.fromEntries([...topicBlock.matchAll(/'([^']+)':\s*'([^']+)'/g)].map((m) => [m[1], m[2]]));

function articleJobs() {
  const dir = path.join(ROOT, 'src/content/articles');
  const jobs = [];
  for (const slug of fs.readdirSync(dir)) {
    if (slug.startsWith('_') || !fs.statSync(path.join(dir, slug)).isDirectory()) continue;
    for (const lang of LANGS) {
      const file = path.join(dir, slug, `${lang}.md`);
      if (!fs.existsSync(file)) continue;
      const fm = frontmatter(file);
      // only articles that already have a share picture of their own; other news briefs use og/news
      if (!fm.image || !fm.image.startsWith(`/articles/${slug}/`)) continue;
      if (isBrief(fm)) {
        const job = briefJob(slug, lang, fm);
        if (job) jobs.push(job);
        continue;
      }
      const out = path.join(PUB, 'articles', slug, lang === 'en' ? 'share.jpg' : `share-${lang}.jpg`);
      jobs.push({ out, html: articleCard({ title: fm.title, lang, rubric: TOPIC_OF[slug] ?? 'ai', date: fm.date }), w: 1200, h: 630, type: 'jpeg' });
    }
  }
  return jobs;
}

/* ---------- news briefs ---------- */

const DESK_LABEL = {
  news: COPY.rubric.news,
  ai: { en: 'AI news', hu: 'AI-hírek', sk: 'AI správy' },
  gaming: { en: 'Gaming', hu: 'Gaming', sk: 'Gaming' },
  hardware: { en: 'Hardware', hu: 'Hardver', sk: 'Hardvér' },
  maker: { en: '3D printing', hu: '3D nyomtatás', sk: '3D tlač' },
  security: { en: 'Security', hu: 'Biztonság', sk: 'Bezpečnosť' },
  linux: { en: 'Linux', hu: 'Linux', sk: 'Linux' },
  creative: { en: 'Creative', hu: 'Kreatív', sk: 'Kreatívne' },
};
// the same tags as DESK_OF_TAG in src/data/news.ts: the first English tag that names a desk wins
const DESK_OF_TAG = { gaming: 'gaming', modding: 'gaming', hardware: 'hardware', gadgets: 'hardware', maker: 'maker', '3d-printing': 'maker', security: 'security', 'reverse-engineering': 'security', linux: 'linux', 'open-source': 'linux', 'creative-tools': 'creative', 'video-production': 'creative', '3d-graphics': 'creative' };
const NEWS_TAGS = new Set(['ai-news', 'it-news', 'ai-hírek', 'it-hírek', 'ai-správy', 'it-správy', 'news', 'hírek', 'správy']);
const tagsOf = (fm) => (fm.tags ?? '').replace(/^\[|\]$/g, '').split(',').map((t) => t.trim().replace(/^(['"])(.*)\1$/, '$2').toLowerCase()).filter(Boolean);
const isBrief = (fm) => tagsOf(fm).some((t) => NEWS_TAGS.has(t));
function deskOfBrief(slug) {
  const en = path.join(ROOT, 'src/content/articles', slug, 'en.md');
  const tags = fs.existsSync(en) ? tagsOf(frontmatter(en)) : [];
  if (tags.includes('ai-news')) return 'ai';
  for (const t of tags) if (DESK_OF_TAG[t]) return DESK_OF_TAG[t];
  return 'news';
}
const shareName = (lang) => (lang === 'en' ? 'share.jpg' : `share-${lang}.jpg`);

function briefJob(slug, lang, fm) {
  const cover = fm.cover && fm.cover.startsWith('/') ? path.join(PUB, fm.cover) : null;
  const photo = cover && fs.existsSync(cover) ? pathToFileURL(cover).href : null;
  if (!photo) return null;
  return { out: path.join(PUB, 'articles', slug, shareName(lang)), html: briefCard({ title: fm.title, lang, desk: DESK_LABEL[deskOfBrief(slug)][lang], date: fm.date, photo }), w: 1200, h: 630, type: 'jpeg', quality: 72 };
}

/** share pictures for the named briefs, and `image:` in their front matter */
function briefJobs(slugs) {
  const jobs = [];
  for (const slug of slugs) {
    for (const lang of onlyLangs ?? LANGS) {
      const file = path.join(ROOT, 'src/content/articles', slug, `${lang}.md`);
      if (!fs.existsSync(file)) continue;
      const fm = frontmatter(file);
      if (!isBrief(fm)) { console.warn('skip (not a news brief)', slug, lang); continue; }
      const job = briefJob(slug, lang, fm);
      if (!job) { console.warn('skip (no cover photo yet: run cover.py auto first)', slug, lang); continue; }
      const want = `/articles/${slug}/${shareName(lang)}`;
      if (fm.image !== want) {
        const raw = fs.readFileSync(file, 'utf8');
        const end = raw.indexOf('\n---', 4);
        let head = raw.slice(0, end).replace(/\nimage:.*$/m, '');
        head += `\nimage: ${want}`;
        fs.writeFileSync(file, head + raw.slice(end));
      }
      jobs.push(job);
    }
  }
  return jobs;
}

/* ---------- case studies, industry pages, website check ---------- */

const PAGE_LABEL = {
  work: { en: 'Case study', hu: 'Esettanulmány', sk: 'Prípadová štúdia' },
  industries: { en: 'Industries', hu: 'Iparágak', sk: 'Odvetvia' },
  check: { en: 'Free tool', hu: 'Ingyenes eszköz', sk: 'Nástroj zadarmo' },
  jobs: { en: 'Jobs', hu: 'Állások', sk: 'Práca' },
};
const STATUS = {
  client: { en: 'Client work', hu: 'Ügyfélmunka', sk: 'Klientska práca' },
  clientSummary: { en: 'Client work, summary', hu: 'Ügyfélmunkák összefoglalója', sk: 'Súhrn klientskych prác' },
  service: { en: 'Service area', hu: 'Szolgáltatási terület', sk: 'Oblasť služieb' },
};
const statusOf = Object.fromEntries([...(/projectStatus[^{]*\{([\s\S]*?)\n\};/.exec(growth)[1]).matchAll(/'?([\w-]+)'?:\s*'(\w+)'/g)].map((m) => [m[1], m[2]]));
// "Title — more | site" → ["Title", "more"]
const splitSeo = (t) => {
  const [head, rest = ''] = t.replace(/\s*\|.*$/, '').split(/\s+—\s+|:\s+/);
  return [head, rest ? rest[0].toUpperCase() + rest.slice(1) : ''];
};

async function moreJobs() {
  // the data files are plain TypeScript without imports of their own: load them with type stripping
  const load = (f) => import(pathToFileURL(path.join(ROOT, 'src/data', f)).href);
  const { industries, INDUSTRIES_SEO } = await load('industries.ts');
  const { CHECK_SEO } = await load('siteCheck.ts');
  const { JOBS_SEO } = await load('jobsSeo.ts');
  const out = (base, lang) => path.join(PUB, 'og', `${base}.${lang}.png`);
  const jobs = [];
  for (const lang of LANGS) {
    for (const ind of industries) {
      const poster = ind.demo && fs.existsSync(path.join(PUB, 'landing', ind.demo, 'poster.webp')) ? pathToFileURL(path.join(PUB, 'landing', ind.demo, 'poster.webp')).href : undefined;
      jobs.push({ out: out(`industry-${ind.slug}`, lang), html: pageCard({ lang, label: PAGE_LABEL.industries[lang], kicker: ind.hero.kicker[lang], title: ind.hero.title[lang].join(' '), picture: poster }), w: 1200, h: 630 });
    }
    const [it, idek] = splitSeo(INDUSTRIES_SEO.title[lang]);
    jobs.push({ out: out('industries', lang), html: pageCard({ lang, label: PAGE_LABEL.industries[lang], kicker: PAGE_LABEL.industries[lang], title: it, dek: idek }), w: 1200, h: 630 });
    const [ct, cdek] = splitSeo(CHECK_SEO[lang].title);
    jobs.push({ out: out('website-check', lang), html: pageCard({ lang, label: PAGE_LABEL.check[lang], kicker: PAGE_LABEL.check[lang], title: ct, dek: cdek }), w: 1200, h: 630 });
    const [jt, jdek] = splitSeo(JOBS_SEO[lang].title);
    jobs.push({ out: out('jobs', lang), html: pageCard({ lang, label: PAGE_LABEL.jobs[lang], kicker: PAGE_LABEL.jobs[lang], title: jt, dek: jdek }), w: 1200, h: 630 });
  }
  return jobs;
}

/* ---------- render ---------- */

const jobs = [];
if (want('articles')) jobs.push(...articleJobs());
if (briefSlugs.length) jobs.push(...briefJobs(briefSlugs));
if (want('pages')) {
  jobs.push({ out: path.join(PUB, 'og.png'), html: frontCard('en'), w: 1200, h: 630 });
  for (const lang of LANGS) {
    jobs.push({ out: path.join(PUB, 'og', `front.${lang}.png`), html: frontCard(lang), w: 1200, h: 630 });
    jobs.push({ out: path.join(PUB, 'og', `news.${lang}.png`), html: newsCard(lang), w: 1200, h: 630 });
    jobs.push({ out: path.join(PUB, 'og', `services.${lang}.png`), html: servicesCard(lang), w: 1200, h: 630 });
  }
}
if (want('more')) jobs.push(...(await moreJobs()));
if (want('icons')) {
  jobs.push({ out: path.join(PUB, 'apple-touch-icon.png'), html: mark(180), w: 180, h: 180 });
  jobs.push({ out: path.join(PUB, 'icon-512.png'), html: mark(512), w: 512, h: 512 });
}
if (fbDir) {
  fs.mkdirSync(fbDir, { recursive: true });
  jobs.push({ out: path.join(fbDir, 'facebook-profile.png'), html: fbProfile(), w: 1080, h: 1080 });
  for (const lang of ['hu', 'en']) jobs.push({ out: path.join(fbDir, `facebook-cover-${lang}.png`), html: fbCover(lang), w: 1640, h: 624 });
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await browser.newPage({ deviceScaleFactor: 1 });
const tmp = path.join(ROOT, 'node_modules/.cache/og-newspaper.html');
fs.mkdirSync(path.dirname(tmp), { recursive: true });
for (const job of jobs) {
  await page.setViewportSize({ width: job.w, height: job.h });
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body style="width:${job.w}px;height:${job.h}px;overflow:hidden">${job.html}</body></html>`);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // shrink each headline until it fits its box
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('.fit')) {
      const box = el.parentElement;
      let size = Number(el.dataset.max);
      const min = Number(el.dataset.min);
      el.style.fontSize = `${size}px`;
      while (size > min && (box.scrollHeight > box.clientHeight || el.scrollWidth > box.clientWidth)) {
        size -= 2;
        el.style.fontSize = `${size}px`;
      }
    }
  });
  fs.mkdirSync(path.dirname(job.out), { recursive: true });
  await page.screenshot({ path: job.out, type: job.type ?? 'png', quality: job.type === 'jpeg' ? (job.quality ?? 88) : undefined, clip: { x: 0, y: 0, width: job.w, height: job.h } });
  console.log('ok', path.relative(ROOT, job.out));
}
fs.rmSync(tmp, { force: true });
await browser.close();
