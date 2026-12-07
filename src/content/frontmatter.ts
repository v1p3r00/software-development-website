/**
 * Minimal frontmatter reader for the articles, shared by the app and the
 * build-time SEO step (so it must stay free of DOM and Vite APIs).
 *
 *   ---
 *   title: How long does a custom web app take?
 *   description: One or two sentences for search results and link previews.
 *   date: 2026-10-15           (or 2026-10-15 14:30, to order articles published the same day)
 *   updated: 2026-11-02        (optional)
 *   tags: [web apps, planning]  (optional)
 *   image: /articles/<slug>/share.jpg  (optional; 1200×630 link-preview picture in public/)
 *   cover: /articles/<slug>/cover.webp  (optional; a photo without text, shown on the site's listings and article page)
 *   coverAlt: What the photo shows      (optional; alt text in this language, else the title)
 *   coverCredit: Photo: Jane Doe / Pexels (optional; shown under the photo on the article page)
 *   coverSource: https://…              (optional; the photo's page at its source, linked from the credit)
 *   draft: true                 (optional; drafts only show in `npm run dev`)
 *
 * A date in the future schedules the article: its page is live at its URL straight
 * away (so posts can link to it), but it only appears on /articles and in the
 * sitemap once that time has passed (Budapest time).
 *   ---
 */
export interface ArticleMeta {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  /** link-preview picture (1200×630), a path under public/ */
  image?: string;
  /** photo for the site's own pages (listings, top of the article): a picture without text in it */
  cover?: string;
  coverAlt?: string;
  coverCredit?: string;
  coverSource?: string;
  draft: boolean;
}

export interface ParsedArticle {
  meta: ArticleMeta;
  body: string;
}

const unquote = (v: string) => v.trim().replace(/^(['"])(.*)\1$/, '$2');

export function parseArticle(raw: string): ParsedArticle {
  const text = raw.replace(/\r\n/g, '\n');
  const fields: Record<string, string> = {};
  let body = text;

  if (text.startsWith('---\n')) {
    const end = text.indexOf('\n---', 4);
    if (end !== -1) {
      for (const line of text.slice(4, end).split('\n')) {
        const i = line.indexOf(':');
        if (i > 0) fields[line.slice(0, i).trim()] = line.slice(i + 1).trim();
      }
      body = text.slice(end + 4).replace(/^\n+/, '');
    }
  }

  const tags = (fields.tags ?? '')
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map(unquote)
    .filter(Boolean);

  return {
    meta: {
      title: unquote(fields.title ?? 'Untitled'),
      description: unquote(fields.description ?? ''),
      date: unquote(fields.date ?? ''),
      updated: fields.updated ? unquote(fields.updated) : undefined,
      tags,
      image: fields.image ? unquote(fields.image) : undefined,
      cover: fields.cover ? unquote(fields.cover) : undefined,
      coverAlt: fields.coverAlt ? unquote(fields.coverAlt) : undefined,
      coverCredit: fields.coverCredit ? unquote(fields.coverCredit) : undefined,
      coverSource: fields.coverSource ? unquote(fields.coverSource) : undefined,
      draft: unquote(fields.draft ?? '') === 'true',
    },
    body,
  };
}

/** `…/articles/<slug>/<lang>.md` → { slug, lang } */
export function articlePath(path: string): { slug: string; lang: 'en' | 'hu' | 'sk' } | null {
  const m = /articles\/([^/]+)\/(en|hu|sk)\.md$/.exec(path);
  return m && !m[1].startsWith('_') ? { slug: m[1], lang: m[2] as 'en' | 'hu' | 'sk' } : null;
}

/** `2026-10-15` or `2026-10-15 14:30` → ISO 8601 (`2026-10-15T14:30:00`), for <time> and schema.org */
export function isoDate(value: string) {
  const m = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}))?/.exec(value.trim());
  if (!m) return value;
  return m[2] ? `${m[1]}T${m[2]}:00` : m[1];
}

/** the last Sunday of a month (0-based), as a UTC day number */
const lastSunday = (year: number, month: number) => {
  const d = new Date(Date.UTC(year, month + 1, 0));
  return d.getUTCDate() - d.getUTCDay();
};

/**
 * `2026-10-15 14:30` (Budapest time) → `2026-10-15T14:30:00+02:00`: a full timestamp with
 * the offset of that day (CEST from the last Sunday of March, CET from the last Sunday of
 * October), for structured data, feeds and the news sitemap.
 */
export function isoWithZone(value: string) {
  const local = isoDate(value);
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(local);
  if (!m) return local;
  const [y, mo, d, h = '00', mi = '00'] = m.slice(1);
  const year = Number(y);
  const month = Number(mo) - 1;
  const day = Number(d);
  const hour = Number(h);
  // the switch happens at 02:00 local time in spring (03:00 in autumn): close enough at the hour
  const summer =
    (month > 2 && month < 9) ||
    (month === 2 && (day > lastSunday(year, 2) || (day === lastSunday(year, 2) && hour >= 2))) ||
    (month === 9 && (day < lastSunday(year, 9) || (day === lastSunday(year, 9) && hour < 3)));
  return `${y}-${mo}-${d}T${h}:${mi}:00${summer ? '+02:00' : '+01:00'}`;
}

const siteClock = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Budapest',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

/** the current time on the site's clock (Budapest), shaped like isoDate(): `2026-10-01T08:00:00` */
export function nowIso(date = new Date()) {
  const p = Object.fromEntries(siteClock.formatToParts(date).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
}

/** listed once its publication time has passed; a date without a time counts from the start of that day */
export const isPublished = (date: string, now = nowIso()) => isoDate(date) <= now;

export const readingMinutes = (body: string) =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
