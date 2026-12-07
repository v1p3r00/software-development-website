import { Link } from 'react-router-dom';
import { BUILD_NOW, formatDate } from '../../data/articles';
import { useHydrated } from '../../hooks/useHydrated';
import { isoDate, nowIso } from '../../content/frontmatter';
import { isDesk, srcSetOf, timeOf } from '../../data/news';
import type { Rubric } from '../../data/news';
import { prefetchPage } from '../../data/pageData';
import type { Card } from '../../data/pageData';
import { useI18n } from '../../i18n';
import { useGrowth } from '../../i18n/growth';
import { usePageTransition } from '../../lib/pageTransition';
import { articleHref } from '../../lib/routes';
import { ArticlePage } from '../../pages/lazy';
import { cx } from '../ui';

export function useRubricName() {
  const g = useGrowth();
  return (r: Rubric, short = false) => {
    if (r === 'news') return g.front.news;
    const n = isDesk(r) ? g.desks[r] : g.topics[r];
    return short ? n.short : n.name;
  };
}

/** the site clock: the build's until hydration (so the prerendered labels match), then the reader's */
export function useNow() {
  return useHydrated() ? nowIso() : BUILD_NOW;
}

/** "today 08:00", "yesterday 14:00" or the date */
export function useWhen() {
  const g = useGrowth();
  const { lang } = useI18n();
  const now = useNow();
  return (date: string) => {
    const day = isoDate(date).slice(0, 10);
    const today = now.slice(0, 10);
    const y = new Date(`${today}T12:00:00`);
    y.setDate(y.getDate() - 1);
    const yesterday = y.toISOString().slice(0, 10);
    const time = timeOf(date);
    if (day === today) return `${g.front.today}${time ? ` ${time}` : ''}`;
    if (day === yesterday) return `${g.front.yesterday}${time ? ` ${time}` : ''}`;
    return formatDate(date, lang);
  };
}

/** loads an article page's code and data ahead of the click (hover, focus, touch) */
export function warmArticle(to: string) {
  void ArticlePage.preload();
  void prefetchPage(to);
}

type Variant = 'lead' | 'feature' | 'card' | 'compact' | 'line' | 'row';

/** how wide the picture is shown, so the browser picks the 640 px or the 1280 px file */
const SIZES: Record<Variant, string> = {
  lead: '(min-width: 1024px) 680px, 100vw',
  feature: '(min-width: 768px) 360px, 100vw',
  card: '(min-width: 768px) 300px, 100vw',
  compact: '(min-width: 1280px) 220px, (min-width: 640px) 45vw, 100vw',
  row: '(min-width: 640px) 220px, 100vw',
  line: '1px',
};

/**
 * One article on a listing: the lead story, a feature with a picture, a card,
 * a compact headline with its standfirst, a row of a list, or a single headline line.
 */
export default function Teaser({
  card,
  variant = 'card',
  showImage = true,
  className = '',
  headingLevel = 3,
  eager = false,
}: {
  card: Card;
  variant?: Variant;
  showImage?: boolean;
  className?: string;
  headingLevel?: 2 | 3;
  /** load the picture straight away (the first one on the screen) */
  eager?: boolean;
}) {
  const { lp } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const when = useWhen();
  const { link } = usePageTransition();
  const to = lp(articleHref(card.slug));
  const cover = showImage ? card.cover : undefined;
  const srcSet = cover ? srcSetOf(cover) : undefined;
  const img = cover && (
    <img
      src={cover}
      srcSet={srcSet}
      sizes={srcSet ? SIZES[variant] : undefined}
      alt=""
      width={1280}
      height={720}
      loading={eager || variant === 'lead' ? 'eager' : 'lazy'}
      fetchPriority={variant === 'lead' ? 'high' : undefined}
      decoding="async"
    />
  );
  const open = link(to, 'slide', { prepare: () => Promise.all([ArticlePage.preload(), prefetchPage(to)]) });
  const warm = () => warmArticle(to);
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const linkProps = { to, onClick: open, onMouseEnter: warm, onFocus: warm, onTouchStart: warm };

  const kicker = (
    <div className="nw-kicker">
      <span className="nw-rubric">{rubricName(card.rubric)}</span>
      <span aria-hidden>·</span>
      <time dateTime={isoDate(card.date)}>{when(card.date)}</time>
      {!card.news && variant !== 'line' && (
        <>
          <span aria-hidden>·</span>
          <span>
            {card.minutes} {g.front.min}
          </span>
        </>
      )}
    </div>
  );

  if (variant === 'row') {
    return (
      <Link {...linkProps} className={cx('group grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6', !cover && 'sm:grid-cols-1', className)}>
        {cover && <div className="nw-media">{img}</div>}
        <div className="min-w-0">
          {kicker}
          <H className="nw-h-feature">{card.title}</H>
          {card.description && <p className="nw-dek nw-dek-sm">{card.description}</p>}
        </div>
      </Link>
    );
  }

  if (variant === 'line') {
    return (
      <Link {...linkProps} className={cx('nw-line group', className)}>
        {kicker}
        <H className="nw-h-line">{card.title}</H>
      </Link>
    );
  }

  return (
    <Link {...linkProps} className={cx('group block', `nw-${variant}`, className)}>
      {cover && <div className="nw-media">{img}</div>}
      <div className="nw-body">
        {kicker}
        <H className={`nw-h-${variant}`}>{card.title}</H>
        {card.description && <p className={cx('nw-dek', variant === 'compact' && 'nw-dek-sm')}>{card.description}</p>}
      </div>
    </Link>
  );
}
