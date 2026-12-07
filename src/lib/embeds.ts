/**
 * Starts an embed that the build wrote as a stand-in (src/content/embeds.ts): on a
 * click, the YouTube preview becomes the player (from youtube-nocookie.com) and the X
 * card becomes the post (X's widget script is loaded then, once). Returns true when the
 * click was on an embed, so the caller does not treat it as a link.
 */

interface Twttr {
  ready: (cb: () => void) => void;
  widgets: { createTweet: (id: string, el: HTMLElement, opts: Record<string, unknown>) => Promise<HTMLElement | undefined> };
}

let xScript: Promise<Twttr> | null = null;
function loadX(): Promise<Twttr> {
  xScript ??= new Promise<Twttr>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://platform.twitter.com/widgets.js';
    s.async = true;
    s.charset = 'utf-8';
    s.onload = () => {
      const t = (window as unknown as { twttr?: Twttr }).twttr;
      if (t) t.ready(() => resolve(t));
      else reject(new Error('no twttr'));
    };
    s.onerror = () => {
      xScript = null;
      reject(new Error('X script failed'));
    };
    document.head.appendChild(s);
  });
  return xScript;
}

function playYouTube(a: HTMLAnchorElement) {
  const { id, start, title } = a.dataset;
  if (!id) return;
  const frame = document.createElement('iframe');
  const params = new URLSearchParams({ autoplay: '1', rel: '0', playsinline: '1' });
  if (start) params.set('start', start);
  frame.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
  frame.title = title || 'YouTube';
  frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true;
  // YouTube's player needs to know which site embeds it
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const box = document.createElement('div');
  box.className = 'embed-yt-frame';
  box.appendChild(frame);
  a.replaceWith(box);
  frame.focus();
}

async function showPost(fig: HTMLElement, button: HTMLButtonElement) {
  const id = fig.dataset.id;
  if (!id || fig.dataset.state === 'loading') return;
  fig.dataset.state = 'loading';
  button.disabled = true;
  try {
    const twttr = await loadX();
    const holder = document.createElement('div');
    holder.className = 'embed-x-post';
    fig.appendChild(holder);
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const el = await twttr.widgets.createTweet(id, holder, { dnt: true, theme, lang: document.documentElement.lang || 'en', align: 'center', conversation: 'none' });
    if (!el) throw new Error('post not available');
    fig.querySelector('.embed-x-card')?.remove();
    fig.dataset.state = 'shown';
  } catch {
    // blocked or deleted: the card with its "Open on X" link stays
    fig.querySelector('.embed-x-post')?.remove();
    fig.dataset.state = 'failed';
    button.disabled = false;
  }
}

export function startEmbed(target: EventTarget | null, e: { preventDefault: () => void; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean }): boolean {
  const el = target as HTMLElement | null;
  if (!el?.closest) return false;
  const yt = el.closest<HTMLAnchorElement>('a[data-embed="youtube"]');
  if (yt) {
    // a modified click opens the video on YouTube in a new tab, as a link does
    if (e.metaKey || e.ctrlKey || e.shiftKey) return true;
    e.preventDefault();
    playYouTube(yt);
    return true;
  }
  const load = el.closest<HTMLButtonElement>('[data-embed-load]');
  const fig = load?.closest<HTMLElement>('[data-embed="x"]');
  if (load && fig) {
    e.preventDefault();
    void showPost(fig, load);
    return true;
  }
  return false;
}
