// kept free of imports: the share-picture script (scripts/og-images/newspaper.mjs) loads it too
type Lang = 'en' | 'hu' | 'sk';

/** title and description of the Jobs page (/jobs/), used by the page, the build-time SEO step and its share picture */
export const JOBS_SEO: Record<Lang, { title: string; description: string; label: string }> = {
  en: {
    title: 'IT jobs in Hungary and Slovakia, updated daily | softwaredevelopment.hu',
    description: 'Developer, DevOps, data and QA jobs from company career pages in Hungary and Slovakia, plus remote jobs open to Europe. Updated every morning, you apply on the company page.',
    label: 'Jobs',
  },
  hu: {
    title: 'IT-állások Magyarországon és Szlovákiában, naponta frissítve | softwaredevelopment.hu',
    description: 'Fejlesztői, DevOps, adatos és tesztelői állások a cégek saját karrieroldalairól, Magyarországról és Szlovákiából, plusz Európából is végezhető távmunkák. Minden reggel frissül, jelentkezni a cég oldalán lehet.',
    label: 'Állások',
  },
  sk: {
    title: 'IT pracovné ponuky na Slovensku a v Maďarsku, denne aktualizované | softwaredevelopment.hu',
    description: 'Ponuky pre vývojárov, DevOps, dáta a QA z kariérnych stránok firiem na Slovensku a v Maďarsku, k tomu práca na diaľku pre Európu. Aktualizuje sa každé ráno, prihlásite sa na stránke firmy.',
    label: 'Práca',
  },
};
