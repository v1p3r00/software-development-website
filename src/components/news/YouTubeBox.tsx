import { useState } from 'react';
import { useI18n } from '../../i18n';
import { track } from '../../lib/track';
import youtube from '../../data/youtube.json';
import { cx } from '../ui';

const TEXT = {
  en: {
    title: 'Recommended',
    lede: 'A YouTube channel of true stories, animated: con men, rock stars, gurus and forgotten people. New videos almost every day.',
    newest: 'Newest video',
    play: 'Play video',
    note: 'The video loads from YouTube when you start it.',
    subscribe: 'Subscribe',
    all: 'All videos',
  },
  hu: {
    title: 'Ajánlott tartalom',
    lede: 'YouTube-csatorna igaz történetekről, animálva: szélhámosok, rocksztárok, guruk és elfeledett emberek. Angol nyelven, szinte minden nap új videóval.',
    newest: 'Legújabb videó',
    play: 'Videó lejátszása',
    note: 'A videó a YouTube-ról töltődik be, amikor elindítod.',
    subscribe: 'Feliratkozom',
    all: 'Összes videó',
  },
  sk: {
    title: 'Odporúčaný obsah',
    lede: 'Kanál na YouTube so skutočnými príbehmi v animácii: podvodníci, rockové hviezdy, guruovia a zabudnuté osudy. V angličtine, nové videá takmer každý deň.',
    newest: 'Najnovšie video',
    play: 'Prehrať video',
    note: 'Video sa načíta z YouTube, keď ho spustíte.',
    subscribe: 'Odoberať',
    all: 'Všetky videá',
  },
} as const;

const CHANNEL = `https://www.youtube.com/${youtube.handle}`;

/** the newest full-length video (the channel posts mostly Shorts, which are tall), else the newest one */
const video = youtube.videos.find((v) => !v.short) ?? youtube.videos[0];

function YouTubeIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden>
      <path fill="#ff0033" d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5c.6-2.2.6-6.9.6-6.9s0-4.7-.6-6.9z" />
      <path fill="#fff" d="M11.2 14.3 18.4 10l-7.2-4.3z" />
    </svg>
  );
}

/**
 * A recommended YouTube channel (shown as recommended content, not as the site's own): what the channel is, its newest video and a
 * subscribe button. The video is a preview picture until it is clicked, then YouTube's
 * player (youtube-nocookie.com) loads in its place, as with the embeds in articles.
 * The video list is src/data/youtube.json, refreshed by every build (scripts/youtube/latest.mjs).
 * `side`: stacked, for side columns. `wide`: picture beside the text from small screens up.
 */
export default function YouTubeBox({ place, variant = 'side', className = '' }: { place: string; variant?: 'side' | 'wide'; className?: string }) {
  const { lang } = useI18n();
  const tx = TEXT[lang];
  const [playing, setPlaying] = useState(false);
  const wide = variant === 'wide';
  const click = (what: string) => () => track('youtube_click', { place, what });

  const player = video && (
    <div className="relative aspect-video overflow-hidden bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          onClick={(e) => {
            e.preventDefault();
            click('play')();
            setPlaying(true);
          }}
          aria-label={`${tx.play}: ${video.title}`}
          title={tx.note}
          className="group absolute inset-0 block"
        >
          <img
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            // no broken-picture icon if the preview cannot load: the black frame with the play button stays
            onError={(e) => {
              e.currentTarget.style.visibility = 'hidden';
            }}
            className="h-full w-full object-cover transition-opacity group-hover:opacity-90"
          />
          <span className="absolute left-1/2 top-1/2 h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-black/70 transition-colors group-hover:bg-[#e00] group-focus-visible:bg-[#e00]">
            <span className="absolute left-[27px] top-[14px] border-y-[10px] border-l-[17px] border-y-transparent border-l-white" />
          </span>
        </a>
      )}
    </div>
  );

  return (
    <aside aria-labelledby={`yt-${place}`} className={cx('nw-box', className)}>
      <h2 id={`yt-${place}`} className="nw-box-title flex items-center gap-2">
        <YouTubeIcon className="h-[14px] w-[20px] shrink-0" />
        {tx.title}
      </h2>
      <div className={cx('mt-4 grid gap-4', wide && 'sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:gap-6')}>
        <div className={cx(wide && 'sm:order-2')}>
          {player}
          {video && (
            <p className="mt-2 text-[13px] leading-snug text-muted">
              <span className="font-semibold text-text/80">{tx.newest}:</span> {video.title}
            </p>
          )}
        </div>
        <div className={cx(wide && 'sm:order-1 sm:flex sm:flex-col')}>
          <div className="font-serif text-lg font-semibold leading-tight text-text">{youtube.channel}</div>
          <p className="mt-2 text-[14.5px] leading-relaxed text-text/85">{tx.lede}</p>
          <div className={cx('mt-4 grid gap-2', wide && 'sm:mt-auto sm:grid-cols-2 sm:pt-4')}>
            <a href={`${CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" onClick={click('subscribe')} className="nw-btn">
              {tx.subscribe}
            </a>
            <a href={`${CHANNEL}/videos`} target="_blank" rel="noopener noreferrer" onClick={click('channel')} className="nw-btn-ghost">
              {tx.all} →
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
