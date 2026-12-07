/**
 * Embedded YouTube videos and X (Twitter) posts in articles.
 *
 * In an article's markdown, a YouTube or X link that stands alone in its own paragraph
 * becomes an embed:
 *
 *   https://www.youtube.com/watch?v=dQw4w9WgXcQ
 *   [The keynote in 90 seconds](https://youtu.be/dQw4w9WgXcQ?t=95)
 *   https://x.com/nasa/status/1234567890123456789
 *   [NASA on the launch window](https://x.com/nasa/status/1234567890123456789)
 *
 * Link text other than the address becomes the caption (for X, the quoted text on the
 * card). A link inside a sentence stays a plain link.
 *
 * The build writes a light stand-in, not the player: the video's preview picture with a
 * play button, or a card for the post. YouTube's player (youtube-nocookie.com) or X's
 * script loads only when the reader clicks (src/lib/embeds.ts), so the page stays fast
 * and nothing is sent to YouTube or X before that, apart from the preview picture.
 * Without JavaScript the stand-in is a link to the video or post.
 */

type Lang = 'en' | 'hu' | 'sk';

const TEXT: Record<Lang, { play: string; ytNote: string; xLoad: string; xOpen: string; xNote: string }> = {
  en: {
    play: 'Play video',
    ytNote: 'The video loads from YouTube when you start it.',
    xLoad: 'Show the post',
    xOpen: 'Open on X',
    xNote: 'The post loads from X when you click.',
  },
  hu: {
    play: 'Videó lejátszása',
    ytNote: 'A videó a YouTube-ról töltődik be, amikor elindítod.',
    xLoad: 'Poszt megjelenítése',
    xOpen: 'Megnyitás az X-en',
    xNote: 'A poszt az X-ről töltődik be, ha rákattintasz.',
  },
  sk: {
    play: 'Prehrať video',
    ytNote: 'Video sa načíta z YouTube, keď ho spustíte.',
    xLoad: 'Zobraziť príspevok',
    xOpen: 'Otvoriť na X',
    xNote: 'Príspevok sa načíta z X, keď kliknete.',
  },
};

const unescape = (s: string) => s.replace(/&amp;/g, '&');
const stripTags = (s: string) => s.replace(/<[^>]+>/g, '');

/** "95", "95s", "1m35s", "1h2m3s" → seconds */
function seconds(t: string): number | undefined {
  if (/^\d+$/.test(t)) return Number(t);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
  if (!m || !(m[1] || m[2] || m[3])) return undefined;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}

export function youtubeOf(href: string): { id: string; start?: number; short: boolean } | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m|music)\./, '');
  let id: string | null = null;
  let short = false;
  if (host === 'youtu.be') id = url.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    else {
      const m = /^\/(embed|shorts|live|v)\/([^/]+)/.exec(url.pathname);
      if (m) {
        id = m[2];
        short = m[1] === 'shorts';
      }
    }
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return null;
  const t = url.searchParams.get('t') ?? url.searchParams.get('start');
  const start = t ? seconds(t) : undefined;
  return { id, short, ...(start ? { start } : {}) };
}

export function xPostOf(href: string): { user: string; id: string } | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|mobile)\./, '');
  if (host !== 'x.com' && host !== 'twitter.com') return null;
  const m = /^\/(\w{1,15})\/status(?:es)?\/(\d{5,25})(?:\/|$)/.exec(url.pathname);
  return m ? { user: m[1], id: m[2] } : null;
}

function youtubeEmbed(v: { id: string; start?: number; short: boolean }, caption: string, lang: Lang) {
  const T = TEXT[lang];
  const watch = `https://www.youtube.com/watch?v=${v.id}${v.start ? `&amp;t=${v.start}s` : ''}`;
  const label = stripTags(caption) || 'YouTube';
  return (
    `<figure class="embed embed-yt${v.short ? ' is-short' : ''}">` +
    `<a class="embed-yt-frame" href="${watch}" target="_blank" rel="noopener noreferrer" data-embed="youtube" data-id="${v.id}"${v.start ? ` data-start="${v.start}"` : ''} data-title="${label.replace(/"/g, '&quot;')}">` +
    `<img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
    `<span class="embed-yt-play" aria-hidden="true"></span>` +
    `<span class="sr-only">${T.play}: ${label}</span>` +
    `</a>` +
    `<figcaption>${caption ? `<span class="embed-caption">${caption}</span>` : ''}<span class="embed-note">${T.ytNote}</span></figcaption>` +
    `</figure>`
  );
}

const X_LOGO =
  '<svg class="embed-x-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.3L6.4 22H3.3l7.3-8.3L1 2h6.3l4.4 5.8zm-1.1 18.1h1.7L6.3 3.8H4.5z"/></svg>';

function xEmbed(p: { user: string; id: string }, caption: string, lang: Lang) {
  const T = TEXT[lang];
  const href = `https://x.com/${p.user}/status/${p.id}`;
  return (
    `<figure class="embed embed-x" data-embed="x" data-id="${p.id}">` +
    `<div class="embed-x-card">` +
    `<div class="embed-x-head">${X_LOGO}<span>@${p.user}</span></div>` +
    (caption ? `<blockquote class="embed-x-text">${caption}</blockquote>` : '') +
    `<div class="embed-x-actions">` +
    `<button type="button" class="embed-x-load" data-embed-load>${T.xLoad}</button>` +
    `<a class="embed-x-open" href="${href}" target="_blank" rel="noopener noreferrer">${T.xOpen}</a>` +
    `</div>` +
    `<p class="embed-note">${T.xNote}</p>` +
    `</div>` +
    `</figure>`
  );
}

/** turns the paragraphs that hold only a YouTube or X link into embeds (marked's HTML in, HTML out) */
export function embedLinks(html: string, lang: Lang): string {
  return html.replace(/<p><a href="([^"]+)"[^>]*>([\s\S]*?)<\/a><\/p>/g, (whole, rawHref: string, text: string) => {
    const href = unescape(rawHref);
    // the address itself as the text (a bare link) means no caption
    const caption = unescape(stripTags(text)).trim() === href ? '' : text.trim();
    const yt = youtubeOf(href);
    if (yt) return youtubeEmbed(yt, caption, lang);
    const x = xPostOf(href);
    if (x) return xEmbed(x, caption, lang);
    return whole;
  });
}
