import { Link } from 'react-router-dom';
import type { Article } from '../../data/articles';
import { BUILD_NOW, formatDate, inLang, loadBody } from '../../data/articles';
import { useHydrated } from '../../hooks/useHydrated';
import { isoDate, nowIso } from '../../content/frontmatter';
import { coverOf, isDesk, isNews, rubricOf, timeOf } from '../../data/news';
import type { Rubric } from '../../data/news';
import { useI18n } from '../../i18n';
import { useGrowth } from '../../i18n/growth';
import { usePageTransition } from '../../lib/pageTransition';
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

/** "today 08:00", "yesterday 14:00" or the date */
export function useWhen() {
  const g = useGrowth();
  const { lang } = useI18n();
  // the build's clock until hydration, so the prerendered labels match
  const now = useHydrated() ? nowIso() : BUILD_NOW;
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

type Variant = 'lead' | 'feature' | 'card' | 'compact' | 'line' | 'row';

/**
 * One article on a listing: the lead story, a feature with a picture, a card,
 * a compact headline with its standfirst, or a single headline line.
 */
export default function Teaser({ article, variant = 'card', showImage = true, className = '', headingLevel = 3 }: { article: Article; variant?: Variant; showImage?: boolean; className?: string; headingLevel?: 2 | 3 }) {
  const { lang, lp } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const when = useWhen();
  const { link } = usePageTransition();
  const v = inLang(article, lang);
  const to = lp(`/articles/${article.slug}/`);
  const cover = showImage ? coverOf(article, lang) : undefined;
  const image = cover?.src;
  // how wide the picture is shown, so the browser picks the 800 px or the 1600 px file
  const sizes = { lead: '(min-width: 1024px) 680px, 100vw', feature: '(min-width: 768px) 360px, 100vw', card: '(min-width: 768px) 300px, 100vw', compact: '(min-width: 1280px) 220px, (min-width: 640px) 45vw, 100vw', row: '(min-width: 640px) 220px, 100vw', line: '1px' }[variant];
  const img = (eager = false) =>
    cover && <img src={cover.src} srcSet={cover.srcSet} sizes={cover.srcSet ? sizes : undefined} alt="" width={1280} height={720} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  const rubric = rubricOf(article);
  const open = link(to, 'slide', { prepare: () => Promise.all([ArticlePage.preload(), loadBody(article.slug, lang)]) });
  const H = headingLevel === 2 ? 'h2' : 'h3';

  const kicker = (
    <div className="nw-kicker">
      <span className="nw-rubric">{rubricName(rubric)}</span>
      <span aria-hidden>·</span>
      <time dateTime={isoDate(article.date)}>{when(article.date)}</time>
      {!isNews(article) && variant !== 'line' && (
        <>
          <span aria-hidden>·</span>
          <span>
            {v.minutes} {g.front.min}
          </span>
        </>
      )}
    </div>
  );

  if (variant === 'row') {
    return (
      <Link to={to} onClick={open} className={cx('group grid gap-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6', !image && 'sm:grid-cols-1', className)}>
        {image && (
          <div className="nw-media">{img()}</div>
        )}
        <div>
          {kicker}
          <H className="nw-h-feature">{v.title}</H>
          {v.description && <p className="nw-dek nw-dek-sm">{v.description}</p>}
        </div>
      </Link>
    );
  }

  if (variant === 'line') {
    return (
      <Link to={to} onClick={open} className={cx('nw-line group', className)}>
        {kicker}
        <H className="nw-h-line">{v.title}</H>
      </Link>
    );
  }

  return (
    <Link to={to} onClick={open} className={cx('group block', `nw-${variant}`, className)}>
      {image && (
        <div className="nw-media">{img(variant === 'lead')}</div>
      )}
      <div className="nw-body">
        {kicker}
        <H className={`nw-h-${variant}`}>{v.title}</H>
        {v.description && variant !== 'compact' && <p className="nw-dek">{v.description}</p>}
        {v.description && variant === 'compact' && <p className="nw-dek nw-dek-sm">{v.description}</p>}
      </div>
    </Link>
  );
}
