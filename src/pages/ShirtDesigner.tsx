import { useEffect } from 'react';
import { useI18n } from '../i18n';

/**
 * The T-shirt designer is an app of its own now (apps/polotervezo, served at /polotervezo/).
 * This page stays only so that links inside the site still lead somewhere: it sends the
 * visitor on to the app, in the language they were reading.
 */
const T = {
  en: { lead: 'The T-shirt designer has moved to its own app.', open: 'Open the T-shirt studio' },
  hu: { lead: 'A pólótervező külön alkalmazásba költözött.', open: 'Pólótervező megnyitása' },
  sk: { lead: 'Návrhár tričiek sa presťahoval do vlastnej aplikácie.', open: 'Otvoriť návrhár tričiek' },
};

export default function ShirtDesigner() {
  const { lang } = useI18n();
  const to = `/polotervezo/?lang=${lang}`;
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return (
    <main className="mx-auto max-w-xl px-6 py-40 text-center">
      <p className="mb-6 text-lg">{T[lang].lead}</p>
      <a className="font-semibold underline underline-offset-4" href={to}>
        {T[lang].open}
      </a>
    </main>
  );
}
