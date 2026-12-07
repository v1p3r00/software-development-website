// Share pictures, icons and Facebook images in the newspaper look (paper white, serif
// headlines, one editorial blue). Rendered from HTML with Playwright and the site's own fonts.
//
//   node scripts/og-images/newspaper.mjs [what…] [--facebook <dir>]
//
// what: articles | pages | more | icons | all (default: all)
//   articles  public/articles/<slug>/share.jpg, share-hu.jpg, share-sk.jpg for every article
//             whose frontmatter sets `image:` (the title, the rubric and the byline)
//   pages     public/og.png, public/og/{front,portfolio,news}.{en,hu,sk}.png
//   more      public/og/project-<id>, industry-<slug>, industries and website-check .{en,hu,sk}.png
//   icons     public/apple-touch-icon.png, public/icon-512.png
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
const what = new Set(args.filter((a, i) => !a.startsWith('--') && i !== fbAt + 1));
const want = (k) => what.size === 0 || what.has('all') || what.has(k);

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
const portrait = pathToFileURL(path.join(PUB, 'portrait-480.webp')).href;

const COPY = {
  author: { en: 'David Mészáros', hu: 'Mészáros Dávid', sk: 'David Mészáros' },
  role: { en: 'Full-stack developer, Budapest', hu: 'Full-stack fejlesztő, Budapest', sk: 'Full-stack vývojár, Budapešť' },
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
  // the Facebook cover names the news desks, since the page now mostly shares news
  fbRubrics: {
    en: ['News', 'AI', 'Hardware', 'Gaming', 'Security', 'Linux', 'Software'],
    hu: ['Hírek', 'AI', 'Hardver', 'Gaming', 'Biztonság', 'Linux', 'Szoftver'],
  },
  fbTagline: {
    en: 'IT news every day: software, AI, hardware, games, security and open source',
    hu: 'IT hírek minden nap: szoftver, AI, hardver, játékok, biztonság és nyílt forrás',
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
  hero: {
    en: ['Websites and business applications,', 'from design to launch.'],
    hu: ['Weboldalak és üzleti alkalmazások,', 'a tervezéstől az élesítésig.'],
    sk: ['Weby a biznis aplikácie,', 'od návrhu po spustenie.'],
  },
  heroEyebrow: { en: 'David Mészáros · Full-stack developer', hu: 'Mészáros Dávid · Full-stack fejlesztő', sk: 'David Mészáros · Full-stack vývojár' },
  heroLine: {
    en: 'Company websites, customer portals and internal systems. Front end and back end in one hand.',
    hu: 'Céges weboldalak, ügyfélportálok és belső rendszerek. A felület és a háttérrendszer egy kézben.',
    sk: 'Firemné weby, zákaznícke portály a interné systémy. Rozhranie aj backend v jedných rukách.',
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
      <img src="${portrait}" style="width:50px;height:50px;border-radius:50%;object-fit:cover;filter:grayscale(1)">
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

function portfolioCard(lang) {
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden;display:grid;grid-template-columns:1fr 400px">
    <div style="position:relative;padding:0 0 0 64px">
      <div style="height:10px;background:${C.blue};margin-left:-64px"></div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:34px">${mark(44)}${wordmark(27)}</div>
      <div class="kicker" style="font-size:16px;margin-top:62px;color:${C.dim}">${esc(COPY.heroEyebrow[lang])}</div>
      <h1 class="serif" style="font-size:60px;font-weight:640;line-height:1.05;letter-spacing:-0.015em;margin-top:16px;padding-right:40px">${esc(COPY.hero[lang][0])}<br><span style="color:${C.blue}">${esc(COPY.hero[lang][1])}</span></h1>
      <p style="font-size:21px;line-height:1.5;color:${C.muted};margin-top:24px;padding-right:56px">${esc(COPY.heroLine[lang])}</p>
    </div>
    <div style="position:relative;background:${C.grey}">
      <div style="height:10px;background:${C.blue}"></div>
      <img src="${pathToFileURL(path.join(PUB, 'portrait.jpg')).href}" style="position:absolute;inset:10px 0 0 0;width:100%;height:calc(100% - 10px);object-fit:cover;object-position:50% 30%;filter:grayscale(1) contrast(1.02)">
    </div>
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
      <div class="kicker" style="font-size:25px;margin-top:28px;display:flex;justify-content:center;gap:40px;color:${C.ink}">${COPY.fbRubrics[lang].map((r) => `<span>${esc(r)}</span>`).join('')}</div>
      <p class="serif" style="font-size:36px;line-height:1.3;margin:34px auto 0;max-width:1000px;color:${C.muted};font-weight:420">${esc(COPY.fbTagline[lang])}</p>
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
      // only articles that already have a share picture of their own; news briefs use og/news
      if (!fm.image || !fm.image.startsWith(`/articles/${slug}/`)) continue;
      const out = path.join(PUB, 'articles', slug, lang === 'en' ? 'share.jpg' : `share-${lang}.jpg`);
      jobs.push({ out, html: articleCard({ title: fm.title, lang, rubric: TOPIC_OF[slug] ?? 'ai', date: fm.date }), w: 1200, h: 630, type: 'jpeg' });
    }
  }
  return jobs;
}

/* ---------- case studies, industry pages, website check ---------- */

const PAGE_LABEL = {
  work: { en: 'Case study', hu: 'Esettanulmány', sk: 'Prípadová štúdia' },
  industries: { en: 'Industries', hu: 'Iparágak', sk: 'Odvetvia' },
  check: { en: 'Free tool', hu: 'Ingyenes eszköz', sk: 'Nástroj zadarmo' },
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
  const { projects } = await load('projects.ts');
  const { industries, INDUSTRIES_SEO } = await load('industries.ts');
  const { CHECK_SEO } = await load('siteCheck.ts');
  const out = (base, lang) => path.join(PUB, 'og', `${base}.${lang}.png`);
  const jobs = [];
  for (const lang of LANGS) {
    for (const p of projects) {
      const status = STATUS[statusOf[p.id]]?.[lang] ?? PAGE_LABEL.work[lang];
      const dek = [p.kind?.[lang], p.client].filter(Boolean).join(' · ');
      jobs.push({ out: out(`project-${p.id}`, lang), html: pageCard({ lang, label: PAGE_LABEL.work[lang], kicker: status, title: p.title, dek }), w: 1200, h: 630 });
    }
    for (const ind of industries) {
      const poster = ind.demo && fs.existsSync(path.join(PUB, 'landing', ind.demo, 'poster.webp')) ? pathToFileURL(path.join(PUB, 'landing', ind.demo, 'poster.webp')).href : undefined;
      jobs.push({ out: out(`industry-${ind.slug}`, lang), html: pageCard({ lang, label: PAGE_LABEL.industries[lang], kicker: ind.hero.kicker[lang], title: ind.hero.title[lang].join(' '), picture: poster }), w: 1200, h: 630 });
    }
    const [it, idek] = splitSeo(INDUSTRIES_SEO.title[lang]);
    jobs.push({ out: out('industries', lang), html: pageCard({ lang, label: PAGE_LABEL.industries[lang], kicker: PAGE_LABEL.industries[lang], title: it, dek: idek }), w: 1200, h: 630 });
    const [ct, cdek] = splitSeo(CHECK_SEO[lang].title);
    jobs.push({ out: out('website-check', lang), html: pageCard({ lang, label: PAGE_LABEL.check[lang], kicker: PAGE_LABEL.check[lang], title: ct, dek: cdek }), w: 1200, h: 630 });
  }
  return jobs;
}

/* ---------- render ---------- */

const jobs = [];
if (want('articles')) jobs.push(...articleJobs());
if (want('pages')) {
  jobs.push({ out: path.join(PUB, 'og.png'), html: frontCard('en'), w: 1200, h: 630 });
  for (const lang of LANGS) {
    jobs.push({ out: path.join(PUB, 'og', `front.${lang}.png`), html: frontCard(lang), w: 1200, h: 630 });
    jobs.push({ out: path.join(PUB, 'og', `news.${lang}.png`), html: newsCard(lang), w: 1200, h: 630 });
    jobs.push({ out: path.join(PUB, 'og', `portfolio.${lang}.png`), html: portfolioCard(lang), w: 1200, h: 630 });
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
  await page.screenshot({ path: job.out, type: job.type ?? 'png', quality: job.type === 'jpeg' ? 88 : undefined, clip: { x: 0, y: 0, width: job.w, height: job.h } });
  console.log('ok', path.relative(ROOT, job.out));
}
fs.rmSync(tmp, { force: true });
await browser.close();
