/**
 * Prerender every page the SEO step wrote into dist (runs after both builds).
 *
 * For each dist/**\/index.html the app is rendered for that address and the
 * markup goes into <div id="root">, so the first paint needs no JavaScript;
 * main.tsx then hydrates it. The page's data (the articles it shows, see
 * src/data/pageData.ts) goes in as <script id="page-data">, and the page's own
 * code is preloaded next to the main script. The rules the page needs above the fold
 * go into a small shared stylesheet (assets/critical-<hash>.css, one per distinct set of
 * rules) and the full one loads without blocking the render.
 *
 * A page that fails to render keeps its empty root and simply renders in the
 * browser, as before.
 *
 * The pages are shared out over worker threads (one per CPU core, at most 8): with
 * a few thousand articles this is most of the build's time.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = path.join(root, 'node_modules/.prerender/entry-server.js');

function* pagesIn(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'assets') yield* pagesIn(file);
    } else if (entry.name === 'index.html') yield file;
  }
}

if (isMainThread) {
  const started = Date.now();
  const files = [...pagesIn(dist)];
  const threads = Math.max(1, Math.min(8, Number(process.env.PRERENDER_THREADS) || os.availableParallelism(), Math.ceil(files.length / 50)));
  const shares = Array.from({ length: threads }, (_, i) => files.filter((_, n) => n % threads === i));
  const results = await Promise.all(
    shares.map(
      (share) =>
        new Promise((resolve, reject) => {
          const worker = new Worker(fileURLToPath(import.meta.url), { workerData: { files: share } });
          worker.once('message', resolve);
          worker.once('error', reject);
          worker.once('exit', (code) => code && reject(new Error(`prerender worker exited with ${code}`)));
        }),
    ),
  );
  const done = results.reduce((n, r) => n + r.done, 0);
  const failed = results.flatMap((r) => r.failed);
  // the manifest was only for the preload links: it is not part of the site
  fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });
  console.log(`[prerender] ${done} pages in ${((Date.now() - started) / 1000).toFixed(1)}s on ${threads} threads`);
  if (failed.length) console.warn(`[prerender] ${failed.length} left to the browser:\n  ${failed.slice(0, 20).join('\n  ')}`);
} else {
  parentPort.postMessage(await renderPages(workerData.files));
}

async function renderPages(files) {
  // the app touches a few browser globals while rendering; give it inert stand-ins
  const noop = () => {};
  const storage = { getItem: () => null, setItem: noop, removeItem: noop };
  globalThis.localStorage ??= storage;
  globalThis.sessionStorage ??= storage;

  const { render, routeFile } = await import(pathToFileURL(server).href);

  // which files each page's code needs, from the browser build's manifest
  const manifestFile = path.join(dist, '.vite/manifest.json');
  const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
  const closure = (key, seen = new Set()) => {
    const entry = manifest[key];
    if (!entry || seen.has(key)) return seen;
    seen.add(key);
    for (const k of entry.imports ?? []) closure(k, seen);
    return seen;
  };
  const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
  const inEntry = entryKey ? closure(entryKey) : new Set();
  const preloadCache = new Map();
  /** <link rel="modulepreload"> for the page's own chunk and what it imports beyond the main script */
  function preloadLinks(url) {
    const file = routeFile(url);
    if (!file || !manifest[file]) return '';
    let links = preloadCache.get(file);
    if (links === undefined) {
      links = [...closure(file)]
        .filter((k) => !inEntry.has(k))
        .map((k) => `<link rel="modulepreload" crossorigin href="/${manifest[k].file}">`)
        .join('');
      preloadCache.set(file, links);
    }
    return links;
  }

  let Beasties = null;
  try {
    ({ default: Beasties } = await import('beasties'));
  } catch {
    console.warn('[prerender] beasties is not installed: the stylesheet stays render-blocking');
  }
  const beasties =
    Beasties &&
    new Beasties({
      path: dist,
      publicPath: '/',
      preload: 'swap',
      pruneSource: false,
      inlineFonts: false,
      preloadFonts: false,
      reduceInlineStyles: false,
      logLevel: 'silent',
    });

  /** removes each <tag>…</tag> block (nesting-aware) for which keep(index) is false */
  function dropBlocks(html, tag, keep) {
    const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    let out = '';
    let at = 0;
    let depth = 0;
    let start = -1;
    let n = 0;
    for (const m of html.matchAll(re)) {
      if (!m[1]) {
        if (depth === 0) start = m.index;
        depth++;
      } else if (depth > 0) {
        depth--;
        if (depth === 0) {
          if (!keep(n++)) {
            out += html.slice(at, start);
            at = m.index + m[0].length;
          }
        }
      }
    }
    return out + html.slice(at);
  }

  /**
   * Critical CSS covers the first screen only: beasties reads a copy of the page that keeps
   * the header and the first section, and its result (critical styles + async stylesheet) is
   * put in front of the full page. Taking the rules of every section made the critical
   * part tens of kilobytes heavier for no visible gain.
   */
  /** hover, focus and other interaction states can wait for the full stylesheet */
  const INTERACTIVE = /:(hover|focus|focus-visible|focus-within|active)\b|::placeholder|::selection/;
  let postcss = null;
  try {
    ({ default: postcss } = await import('postcss'));
  } catch {
    /* optional: without it the critical CSS keeps its interaction rules */
  }
  function dropInteractive(head) {
    if (!postcss) return head;
    return head.replace(/<style>([\s\S]*?)<\/style>/, (whole, css) => {
      try {
        const root = postcss.parse(css);
        root.walkRules((rule) => {
          if (rule.parent?.type === 'atrule' && /keyframes/i.test(rule.parent.name)) return;
          const keep = rule.selectors.filter((sel) => !INTERACTIVE.test(sel));
          if (!keep.length) rule.remove();
          else if (keep.length !== rule.selectors.length) rule.selectors = keep;
        });
        root.walkAtRules((at) => {
          if (at.nodes && !at.nodes.length) at.remove();
        });
        return `<style>${root.toString()}</style>`;
      } catch {
        return whole;
      }
    });
  }

  /**
   * The scrollbar's own rules (::-webkit-scrollbar) match no element, so beasties leaves
   * them out. Without them the first paint has the browser's wider scrollbar, and when the
   * full stylesheet arrives every centred block moves sideways (a layout shift).
   */
  const scrollbarCss = new Map();
  function scrollbarRules(html) {
    const href = /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"/.exec(html)?.[1];
    if (!href || !postcss) return '';
    if (!scrollbarCss.has(href)) {
      let out = '';
      try {
        postcss.parse(fs.readFileSync(path.join(dist, href), 'utf8')).walkRules((rule) => {
          if (rule.parent?.type !== 'root') return;
          const sel = rule.selectors.filter((x) => /::-webkit-scrollbar/.test(x) && !INTERACTIVE.test(x));
          if (sel.length) out += `${sel.join(',')}{${rule.nodes.map(String).join(';')}}`;
        });
      } catch {
        /* the page keeps working without them */
      }
      scrollbarCss.set(href, out);
    }
    return scrollbarCss.get(href);
  }

  /**
   * The critical rules come out the same for thousands of pages (about 70 different sets for
   * 7000 pages), so they are linked, not inlined: inline they took 19 KB of every page, and
   * the host caps the whole site at 1 GB. The link stays where the <style> was, before the
   * full stylesheet, so the cascade does not change.
   */
  const criticalFiles = new Set();
  function linkCritical(head) {
    return head.replace(/<style>([\s\S]*?)<\/style>/, (_, css) => {
      const name = `critical-${createHash('sha256').update(css).digest('hex').slice(0, 10)}.css`;
      if (!criticalFiles.has(name)) {
        fs.writeFileSync(path.join(dist, 'assets', name), css);
        criticalFiles.add(name);
      }
      return `<link rel="stylesheet" href="/assets/${name}">`;
    });
  }

  async function addCritical(html) {
    const cut = html.indexOf('<body');
    if (cut < 0) return beasties.process(html);
    const firstScreen = dropBlocks(dropBlocks(html, 'section', (i) => i === 0), 'footer', () => false);
    const processed = await beasties.process(firstScreen);
    const headEnd = processed.indexOf('<body');
    if (headEnd < 0) return beasties.process(html);
    const extra = scrollbarRules(html);
    const head = dropInteractive(processed.slice(0, headEnd));
    return linkCritical(extra ? head.replace('</style>', () => `${extra}</style>`) : head) + html.slice(cut);
  }

  let done = 0;
  const failed = [];
  for (const file of files) {
    const rel = path.relative(dist, path.dirname(file)).split(path.sep).join('/');
    const url = rel ? `/${rel}/` : '/';
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes('<div id="root"></div>')) continue;
    try {
      const { html: app, json } = await render(url);
      let out = html
        .replace('<div id="root"></div>', () => `<div id="root">${app}</div><script type="application/json" id="page-data">${json}</script>`)
        .replace('</head>', () => `${preloadLinks(url)}</head>`);
      if (beasties) out = await addCritical(out);
      fs.writeFileSync(file, out);
      done++;
    } catch (err) {
      failed.push(`${url}: ${String(err?.message ?? err).split('\n')[0]}`);
    }
  }
  return { done, failed };
}
