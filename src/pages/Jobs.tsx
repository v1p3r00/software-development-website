import { useDeferredValue, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { JOB_CATS, JOB_COUNTRIES, VIA_URL, jobs, jobsUpdated } from '../data/jobs';
import type { JobCat, JobCountry } from '../data/jobs';
import { JOBS_SEO } from '../data/jobsSeo';
import { LOCALE } from '../data/articles';
import { SERVICES } from '../lib/routes';
import { useGoToSection } from '../hooks/useGoToSection';
import { useI18n } from '../i18n';
import { useSeo } from '../hooks/useSeo';
import { track } from '../lib/track';
import { cx } from '../components/ui';

const PAGE = 40;

const L = {
  en: {
    h1: 'IT jobs',
    intro: 'Developer, DevOps, data and QA jobs in Hungary and Slovakia, from the companies’ own career pages, plus remote jobs open to people in Europe. The list is refreshed every morning. You apply on the company’s page.',
    updated: 'Updated',
    jobs: 'jobs',
    search: 'Search jobs',
    searchPh: 'Job title, company or city',
    all: 'All',
    country: { HU: 'Hungary', SK: 'Slovakia', REMOTE: 'Remote' } as Record<JobCountry, string>,
    cat: { frontend: 'Frontend', backend: 'Backend', fullstack: 'Full-stack', mobile: 'Mobile', devops: 'DevOps and cloud', data: 'Data and AI', qa: 'Testing', security: 'Security', design: 'UX and design', lead: 'Lead, architect, product', dev: 'Other development', other: 'Other IT' } as Record<JobCat, string>,
    onlyNew: 'New today',
    new: 'New',
    remote: 'Remote',
    via: 'via',
    posted: 'Posted',
    apply: 'View and apply',
    none: 'No job matches these filters.',
    clear: 'Clear filters',
    more: 'More jobs',
    empty: 'The first list arrives with the next morning refresh.',
    aboutTitle: 'Where the jobs come from',
    about: [
      'We read the public job feeds of company career pages (Greenhouse, Lever, Workable, Recruitee, SmartRecruiters) and the Remotive remote job board. We do not copy job portals that forbid it.',
      'Each listing links to the original job page. A job the company takes down disappears here the next morning.',
    ],
    hireTitle: 'Hiring?',
    hire: 'If your company is hiring IT people in Hungary or Slovakia, send us the link of your career page and we add it to the daily refresh.',
    hireCta: 'Send your career page',
  },
  hu: {
    h1: 'IT-állások',
    intro: 'Fejlesztői, DevOps, adatos és tesztelői állások Magyarországon és Szlovákiában, a cégek saját karrieroldalairól, plusz Európából is végezhető távmunkák. A lista minden reggel frissül. Jelentkezni a cég oldalán lehet.',
    updated: 'Frissítve',
    jobs: 'állás',
    search: 'Keresés az állások között',
    searchPh: 'Munkakör, cég vagy város',
    all: 'Mind',
    country: { HU: 'Magyarország', SK: 'Szlovákia', REMOTE: 'Távmunka' } as Record<JobCountry, string>,
    cat: { frontend: 'Frontend', backend: 'Backend', fullstack: 'Full-stack', mobile: 'Mobil', devops: 'DevOps és felhő', data: 'Adat és AI', qa: 'Tesztelés', security: 'Biztonság', design: 'UX és dizájn', lead: 'Vezető, architekt, termék', dev: 'Egyéb fejlesztés', other: 'Egyéb IT' } as Record<JobCat, string>,
    onlyNew: 'Csak a mai újak',
    new: 'Új',
    remote: 'Távmunka',
    via: 'forrás:',
    posted: 'Feladva',
    apply: 'Megnézem és jelentkezem',
    none: 'Ezekkel a szűrőkkel nincs találat.',
    clear: 'Szűrők törlése',
    more: 'További állások',
    empty: 'Az első lista a következő reggeli frissítéssel érkezik.',
    aboutTitle: 'Honnan jönnek az állások',
    about: [
      'A cégek karrieroldalainak nyilvános állásfeedjeit olvassuk (Greenhouse, Lever, Workable, Recruitee, SmartRecruiters), valamint a Remotive távmunka-oldalt. Olyan állásportálról, amely ezt tiltja, nem veszünk át semmit.',
      'Minden hirdetés az eredeti álláshirdetésre mutat. Ha a cég leveszi, nálunk is eltűnik másnap reggel.',
    ],
    hireTitle: 'Felvételt hirdetnél?',
    hire: 'Ha a céged IT-sokat keres Magyarországon vagy Szlovákiában, küldd el a karrieroldalad linkjét, és felvesszük a napi frissítésbe.',
    hireCta: 'Karrieroldal beküldése',
  },
  sk: {
    h1: 'IT pracovné ponuky',
    intro: 'Ponuky pre vývojárov, DevOps, dáta a QA na Slovensku a v Maďarsku, priamo z kariérnych stránok firiem, k tomu práca na diaľku otvorená pre Európu. Zoznam sa obnovuje každé ráno. Prihlásite sa na stránke firmy.',
    updated: 'Aktualizované',
    jobs: 'ponúk',
    search: 'Hľadať v ponukách',
    searchPh: 'Pozícia, firma alebo mesto',
    all: 'Všetko',
    country: { HU: 'Maďarsko', SK: 'Slovensko', REMOTE: 'Na diaľku' } as Record<JobCountry, string>,
    cat: { frontend: 'Frontend', backend: 'Backend', fullstack: 'Full-stack', mobile: 'Mobil', devops: 'DevOps a cloud', data: 'Dáta a AI', qa: 'Testovanie', security: 'Bezpečnosť', design: 'UX a dizajn', lead: 'Vedenie, architekt, produkt', dev: 'Iný vývoj', other: 'Iné IT' } as Record<JobCat, string>,
    onlyNew: 'Len dnešné nové',
    new: 'Nové',
    remote: 'Na diaľku',
    via: 'cez',
    posted: 'Zverejnené',
    apply: 'Pozrieť a prihlásiť sa',
    none: 'Týmto filtrom nezodpovedá žiadna ponuka.',
    clear: 'Zrušiť filtre',
    more: 'Ďalšie ponuky',
    empty: 'Prvý zoznam príde s najbližšou rannou aktualizáciou.',
    aboutTitle: 'Odkiaľ sú ponuky',
    about: [
      'Čítame verejné feedy kariérnych stránok firiem (Greenhouse, Lever, Workable, Recruitee, SmartRecruiters) a portál Remotive s prácou na diaľku. Z portálov, ktoré to zakazujú, nepreberáme nič.',
      'Každá ponuka vedie na pôvodný inzerát. Keď ho firma stiahne, zmizne aj u nás na druhý deň ráno.',
    ],
    hireTitle: 'Hľadáte ľudí?',
    hire: 'Ak vaša firma hľadá IT ľudí na Slovensku alebo v Maďarsku, pošlite nám odkaz na kariérnu stránku a pridáme ju do dennej aktualizácie.',
    hireCta: 'Poslať kariérnu stránku',
  },
};

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * The Jobs page: IT job listings collected each morning (scripts/jobs/fetch-jobs.mjs).
 * Filters live in the URL (?q=, ?where=, ?cat=, ?new=1). Every listing links out to the
 * company's own job page. No JobPosting markup: we show only a short summary of jobs
 * published elsewhere, and Remotive's terms rule out passing its jobs to Google Jobs.
 */
export default function Jobs() {
  const { lang, lp } = useI18n();
  const goTo = useGoToSection();
  const l = L[lang];
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const whereParam = params.get('where') ?? '';
  const where = (JOB_COUNTRIES as string[]).includes(whereParam) ? (whereParam as JobCountry) : null;
  const catParam = params.get('cat') ?? '';
  const cat = (JOB_CATS as string[]).includes(catParam) ? (catParam as JobCat) : null;
  const onlyNew = params.get('new') === '1';
  const [shownCount, setShownCount] = useState(PAGE);
  const query = useDeferredValue(q);

  useSeo({ title: JOBS_SEO[lang].title, description: JOBS_SEO[lang].description, path: '/jobs/', noindex: jobs.length === 0 });

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
    setShownCount(PAGE);
  };
  const clearAll = () => {
    setParams(new URLSearchParams(), { replace: true, preventScrollReset: true });
    setShownCount(PAGE);
  };

  const indexed = useMemo(() => jobs.map((job) => ({ job, text: norm(`${job.title} ${job.company} ${job.location}`) })), []);
  const words = norm(query).split(/\s+/).filter(Boolean);
  const base = indexed.filter(({ job, text }) => (!onlyNew || job.seen === jobsUpdated) && words.every((w) => text.includes(w)));
  const countBy = (pred: (c: { job: (typeof jobs)[number] }) => boolean) => base.filter(pred).length;
  const shown = base.filter(({ job }) => (!where || job.country === where) && (!cat || job.cat === cat));
  const cats = JOB_CATS.filter((c) => base.some(({ job }) => job.cat === c && (!where || job.country === where)));
  const newCount = jobs.filter((j) => j.seen === jobsUpdated).length;

  const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString(LOCALE[lang], { year: 'numeric', month: 'short', day: 'numeric' });
  const chip = (on: boolean) =>
    cx('border px-3 py-2 text-[13.5px] font-medium transition-colors', on ? 'border-accent bg-accent text-onaccent' : 'border-line-strong text-muted hover:border-accent hover:text-text');

  return (
    <div className="news-page mx-auto w-full max-w-[1320px] px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36">
      <header className="border-b-[3px] border-text pb-5">
        <h1 className="font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.015em]">{l.h1}</h1>
        <p className="mt-3 max-w-[70ch] text-[16.5px] leading-relaxed text-muted">{l.intro}</p>
        {jobsUpdated && (
          <p className="mt-3 text-[13.5px] text-dim">
            {l.updated}: {fmt(jobsUpdated)} · {jobs.length} {l.jobs}
            {newCount > 0 && (
              <>
                {' '}
                · <span className="font-semibold text-accent">{newCount} {l.new.toLowerCase()}</span>
              </>
            )}
          </p>
        )}
      </header>

      <div className="mt-8 grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <label className="relative block">
            <span className="sr-only">{l.search}</span>
            <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4.5 4.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder={l.searchPh}
              className="w-full border border-line-strong bg-surface py-3 pl-10 pr-4 text-[15px] text-text outline-none transition-colors placeholder:text-dim focus:border-accent"
            />
          </label>

          <div role="group" aria-label={l.h1} className="mt-3 flex flex-wrap gap-1.5">
            <button type="button" aria-pressed={!where} onClick={() => setParam('where', '')} className={chip(!where)}>
              {l.all} <span className="opacity-70">{base.length}</span>
            </button>
            {JOB_COUNTRIES.map((c) => (
              <button key={c} type="button" aria-pressed={where === c} onClick={() => setParam('where', where === c ? '' : c)} className={chip(where === c)}>
                {l.country[c]} <span className="opacity-70">{countBy(({ job }) => job.country === c)}</span>
              </button>
            ))}
            {newCount > 0 && (
              <button type="button" aria-pressed={onlyNew} onClick={() => setParam('new', onlyNew ? '' : '1')} className={chip(onlyNew)}>
                {l.onlyNew}
              </button>
            )}
          </div>

          {cats.length > 1 && (
            <div role="group" className="mt-2 flex flex-wrap gap-1.5">
              {cats.map((c) => {
                const on = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setParam('cat', on ? '' : c)}
                    className={cx('border px-2.5 py-1 text-[13px] transition-colors', on ? 'border-accent bg-accent text-onaccent' : 'border-line text-muted hover:border-accent hover:text-text')}
                  >
                    {l.cat[c]}
                  </button>
                );
              })}
            </div>
          )}

          <p className="sr-only" role="status" aria-live="polite">
            {shown.length} {l.jobs}
          </p>

          <section className="mt-8">
            {jobs.length === 0 ? (
              <p className="border border-dashed border-line-strong p-10 text-center text-base text-muted">{l.empty}</p>
            ) : shown.length === 0 ? (
              <div className="border border-dashed border-line-strong p-10 text-center">
                <p className="text-base text-muted">{l.none}</p>
                <button type="button" onClick={clearAll} className="mt-4 text-[14px] font-medium text-accent hover:underline">
                  ✕ {l.clear}
                </button>
              </div>
            ) : (
              <>
                <ol className="divide-y divide-line border-t border-line">
                  {shown.slice(0, shownCount).map(({ job }) => (
                    <li key={job.id} className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold uppercase tracking-wider text-accent">
                          {l.cat[job.cat]}
                          {job.seen === jobsUpdated && <span className="ml-2 bg-accent px-1.5 py-px text-[11px] text-onaccent">{l.new}</span>}
                        </p>
                        <h2 className="mt-1 font-serif text-[1.2rem] font-semibold leading-snug">
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noopener nofollow"
                            onClick={() => track('job_click', { company: job.company, source: job.source })}
                            className="hover:text-accent hover:underline"
                          >
                            {job.title}
                          </a>
                        </h2>
                        <p className="mt-1 text-[14.5px] text-muted">
                          <span className="font-medium text-text">{job.company}</span>
                          {job.location && <> · {job.location}</>}
                          {job.remote && job.country !== 'REMOTE' && <> · {l.remote}</>}
                        </p>
                      </div>
                      <div className="shrink-0 text-[13px] text-dim sm:text-right">
                        {job.posted && (
                          <p>
                            {l.posted}: {fmt(job.posted)}
                          </p>
                        )}
                        {job.via && (
                          <p>
                            {l.via}{' '}
                            <a href={VIA_URL[job.via] ?? job.url} target="_blank" rel="noopener" className="underline hover:text-accent">
                              {job.via}
                            </a>
                          </p>
                        )}
                        <a href={job.url} target="_blank" rel="noopener nofollow" className="mt-1 inline-block font-medium text-accent hover:underline">
                          {l.apply} ↗
                        </a>
                      </div>
                    </li>
                  ))}
                </ol>
                {shown.length > shownCount && (
                  <div className="mt-8 flex justify-center">
                    <button type="button" onClick={() => setShownCount((n) => n + PAGE)} className="nw-btn-ghost px-8">
                      {l.more} ({shown.length - shownCount})
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        <aside className="mt-12 flex flex-col gap-6 lg:mt-0">
          <div className="nw-box">
            <p className="nw-box-title">{l.aboutTitle}</p>
            {l.about.map((p) => (
              <p key={p} className="mt-3 text-[14.5px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="nw-box">
            <p className="nw-box-title">{l.hireTitle}</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{l.hire}</p>
            <a href={`${lp(SERVICES)}#contact`} onClick={(e) => { track('jobs_hire_click', {}); goTo('contact')(e); }} className="nw-btn mt-4 w-full">
              {l.hireCta}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
