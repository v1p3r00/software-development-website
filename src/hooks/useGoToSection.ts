import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { stripLang } from '../i18n/paths';
import { scrollToSection } from '../lib/scrollToSection';
import { PORTFOLIO } from '../lib/routes';

/**
 * Anchor navigation to a section of the portfolio page (#projects, #contact …):
 * from any other page it routes there first, then scrolls to the section.
 */
export function useGoToSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { lp } = useI18n();

  return useCallback(
    (id: string) => (e: React.MouseEvent) => {
      e.preventDefault();
      const here = stripLang(pathname);
      if (here === PORTFOLIO || here === PORTFOLIO.slice(0, -1)) {
        scrollToSection(id);
        history.replaceState(null, '', id === 'home' ? lp(PORTFOLIO) : `#${id}`);
      } else {
        // from another page (e.g. an article): go to the portfolio page, then to the section
        navigate(id === 'home' ? lp(PORTFOLIO) : `${lp(PORTFOLIO)}#${id}`);
        scrollToSection(id, false);
      }
    },
    [navigate, pathname, lp],
  );
}
