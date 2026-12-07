import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { SEARCH } from '../../lib/routes';
import { SearchPage } from '../../pages/lazy';
import { loadSearchIndex } from '../../data/searchIndex';
import { useGrowth } from '../../i18n/growth';

/**
 * The search field of the news pages. On a list page it sends the query to the search
 * page; on the search page it is bound to the query in the address. Without JavaScript
 * it is a plain form that opens /search/?q=…
 */
export default function SearchBox({ value, onChange, autoFocus = false }: { value?: string; onChange?: (q: string) => void; autoFocus?: boolean }) {
  const { t, lp, lang } = useI18n();
  const g = useGrowth();
  const navigate = useNavigate();
  const [own, setOwn] = useState('');
  const q = value ?? own;
  // the search page and its index start loading as soon as the field is used
  const warm = () => {
    void SearchPage.preload();
    void loadSearchIndex(lang).catch(() => undefined);
  };
  return (
    <form
      role="search"
      action={lp(SEARCH)}
      method="get"
      onSubmit={(e) => {
        e.preventDefault();
        if (onChange) return;
        navigate(q.trim() ? `${lp(SEARCH)}?q=${encodeURIComponent(q.trim())}` : lp(SEARCH));
      }}
    >
      <label className="relative block">
        <span className="sr-only">{t.articles.search}</span>
        <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4.5 4.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          name="q"
          value={q}
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus={autoFocus}
          onFocus={warm}
          onChange={(e) => (onChange ? onChange(e.target.value) : setOwn(e.target.value))}
          placeholder={onChange ? t.articles.searchPlaceholder : g.hub.searchShort}
          enterKeyHint="search"
          autoComplete="off"
          className="w-full border border-line-strong bg-surface py-3 pl-10 pr-4 text-[16px] text-text outline-none transition-colors placeholder:text-dim focus:border-accent"
        />
      </label>
    </form>
  );
}
