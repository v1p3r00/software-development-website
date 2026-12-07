import { Link } from 'react-router-dom';
import type { Article } from '../../data/articles';
import { BUILD_NOW, formatDate, inLang, loadBody } from '../../data/articles';
import { useHydrated } from '../../hooks/useHydrated';
import { isoDate, nowIso } from '../../content/frontmatter';
import { imageOf, isDesk, isNews, rubricOf, timeOf } from '../../data/news';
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
  const image = showImage ? imageOf(article, lang) : undefined;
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
          <div className="nw-media">
            <img src={image} alt="" width={1200} height={630} loading="lazy" decoding="async" />
          </div>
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
        <div className="nw-media">
          <img src={image} alt="" width={1200} height={630} loading={variant === 'lead' ? 'eager' : 'lazy'} decoding="async" />
        </div>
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
