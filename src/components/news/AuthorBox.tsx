import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { useGrowth } from '../../i18n/growth';
import { useGoToSection } from '../../hooks/useGoToSection';
import { PORTFOLIO } from '../../lib/routes';
import { track } from '../../lib/track';
import { cx } from '../ui';

/** small square portrait, used in bylines and the author box */
export function Avatar({ size = 56, className = '' }: { size?: number; className?: string }) {
  return (
    <img
      src="/portrait-480.webp"
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={cx('shrink-0 rounded-full object-cover object-[50%_22%] grayscale-[0.2]', className)}
      style={{ width: size, height: size }}
    />
  );
}

/**
 * The portfolio on the side of the news pages: who writes here, what he builds,
 * and the two ways on (the portfolio page and the contact form).
 */
export default function AuthorBox({ place, className = '' }: { place: string; className?: string }) {
  const { t, lp } = useI18n();
  const g = useGrowth();
  const goTo = useGoToSection();
  return (
    <aside aria-labelledby={`author-${place}`} className={cx('nw-box', className)}>
      <h2 id={`author-${place}`} className="nw-box-title">
        {g.front.authorTitle}
      </h2>
      <div className="mt-4 flex items-center gap-3.5">
        <Avatar size={64} />
        <div className="min-w-0">
          <div className="font-serif text-lg font-semibold leading-tight text-text">{t.ui.fullName}</div>
          <div className="mt-0.5 text-[13.5px] leading-snug text-muted">{g.article.role}</div>
        </div>
      </div>
      <p className="mt-4 text-[14.5px] leading-relaxed text-text/85">{g.hero.intro}</p>
      <div className="mt-5 grid gap-2">
        <a
          href={`${lp(PORTFOLIO)}#contact`}
          onClick={(e) => {
            track('contact_cta_click', { place });
            goTo('contact')(e);
          }}
          className="nw-btn"
        >
          {g.hero.primary}
        </a>
        <Link to={lp(PORTFOLIO)} className="nw-btn-ghost">
          {g.front.portfolio} →
        </Link>
      </div>
    </aside>
  );
}
