import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n';
import { stripLang } from '../i18n/paths';
import { site } from '../data/site';
import { track } from '../lib/track';
import { floatingHidden } from './support/SupportBot';

const TEXT = {
  en: 'Follow us on Facebook',
  hu: 'Kövess minket a Facebookon',
  sk: 'Sledujte nás na Facebooku',
} as const;

/**
 * The button in the bottom-right corner: follow the site's Facebook page, where the
 * day's news is posted. A plain link (no Facebook script), so it costs the page nothing
 * and tells Facebook nothing until it is clicked. On phones it is the round icon only.
 */
export default function FacebookFollow() {
  const { lang } = useI18n();
  const path = stripLang(useLocation().pathname);
  if (floatingHidden(path)) return null;
  const label = TEXT[lang];
  return (
    <a
      href={site.facebook}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('facebook_follow_click', { place: 'floating' })}
      title={label}
      data-cursor="follow"
      className="fixed bottom-5 right-5 z-[45] inline-flex h-14 items-center gap-2.5 rounded-full bg-[#0866ff] px-5 text-[14.5px] font-semibold text-white shadow-lg transition-[transform,background-color] duration-300 ease-tech hover:-translate-y-0.5 hover:bg-[#0654d6] max-sm:w-14 max-sm:justify-center max-sm:px-0 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden>
        <path d="M13.5 21.9v-7h2.4l.4-2.9h-2.8v-1.8c0-.8.3-1.4 1.5-1.4h1.4V6.2c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6V12H8.4v2.9h2.4v7A10 10 0 1 1 22 12a10 10 0 0 1-8.5 9.9z" />
      </svg>
      <span className="max-sm:sr-only">{label}</span>
    </a>
  );
}
