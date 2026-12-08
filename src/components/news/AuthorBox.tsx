import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { useServicesCopy } from '../../i18n/servicesPage';
import { useGoToSection } from '../../hooks/useGoToSection';
import { SERVICES } from '../../lib/routes';
import { track } from '../../lib/track';
import { cx } from '../ui';

/**
 * The services on the side of the news pages: the four things we build, and the two
 * ways on (the services page and the contact form). No person, no portrait.
 */
export default function AuthorBox({ place, className = '' }: { place: string; className?: string }) {
  const { lp } = useI18n();
  const c = useServicesCopy();
  const goTo = useGoToSection();
  return (
    <aside aria-labelledby={`services-${place}`} className={cx('nw-box', className)}>
      <h2 id={`services-${place}`} className="nw-box-title">
        {c.kicker}
      </h2>
      <p className="mt-3 text-[14.5px] leading-relaxed text-text/85">{c.boxText}</p>
      <ul className="mt-3">
        {c.services.map((s) => (
          <li key={s.id}>
            <Link to={`${lp(SERVICES)}#service-${s.id}`} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 font-serif text-[1.05rem] font-semibold leading-tight text-text transition-colors hover:text-accent">
              {s.title}
              <span aria-hidden className="text-[13px] text-dim">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5 grid gap-2">
        <a
          href={`${lp(SERVICES)}#contact`}
          onClick={(e) => {
            track('contact_cta_click', { place });
            goTo('contact')(e);
          }}
          className="nw-btn"
        >
          {c.primary}
        </a>
        <Link to={lp(SERVICES)} className="nw-btn-ghost">
          {c.boxAll} →
        </Link>
      </div>
    </aside>
  );
}
