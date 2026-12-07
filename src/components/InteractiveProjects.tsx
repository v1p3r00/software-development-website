import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { SwipeDots } from '../landing/appKit';
import { useNearViewport } from '../hooks/useNearViewport';
import { labs } from '../data/labs';
import type { Lab } from '../data/labs';
import { readyTracks } from '../data/interview';
import { allLessons, modules } from '../data/course';
import { useProgress } from './course/progress';
import { useI18n } from '../i18n';
import { usePageTransition } from '../lib/pageTransition';
import { CourseLessonPage, labPreload } from '../pages/lazy';
import LabIcon from './LabIcon';
import { Cake } from './modernization/art';
import LandingCover from './LandingCover';
import { landings, readyLandings } from '../data/landings';
import { Arrow, CornerMarks, Section, SectionHeader, cx } from './ui';
import { site } from '../data/site';
import { businessLabIds, developerLabIds, labStatus } from '../data/growth';
import { useGrowth } from '../i18n/growth';
import StatusBadge from './StatusBadge';
import type { Lang } from '../data/projects';

/** a generic person silhouette for the sample CV photos */
function Avatar({ className = '', hue = '#c9b8a6' }: { className?: string; hue?: string }) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden>
      <rect width="40" height="48" fill={hue} />
      <circle cx="20" cy="18" r="8.5" fill="#f3e6da" />
      <path d="M20 9c-6 0-9 4-9 9 0 1 .2 2 .5 3 1-4 4-6 8.5-6s7.5 2 8.5 6c.3-1 .5-2 .5-3 0-5-3-9-9-9z" fill="#5a3d30" />
      <path d="M5 48c1.5-9 7.5-13 15-13s13.5 4 15 13z" fill="#2f3a4d" />
      <path d="M17 35l3 5 3-5" fill="#fff" />
    </svg>
  );
}

/** the CV maker as it feels: three real-looking printed CVs in different layouts */
function CvVisual({ lang }: { lang: Lang }) {
  const features = {
    en: ['Live preview', '24 layouts', 'PDF export', 'Writing guide'],
    hu: ['Élő előnézet', '24 elrendezés', 'PDF export', 'Útmutató'],
    sk: ['Živý náhľad', '24 rozložení', 'Export do PDF', 'Sprievodca písaním'],
  }[lang];
  const L = {
    en: {
      role: 'Product Designer',
      profile: 'Profile',
      exp: 'Experience',
      edu: 'Education',
      skills: 'Skills',
      lang: 'Languages',
      blurb: 'I design user-centred products, from research to polished interfaces.',
      analyst: 'Financial Analyst',
      marketing: 'Marketing Lead',
      contact: 'Contact',
      languages: 'English · German',
      degree: 'MOME · BA Design',
    },
    hu: {
      role: 'Termékdizájner',
      profile: 'Profil',
      exp: 'Tapasztalat',
      edu: 'Tanulmányok',
      skills: 'Készségek',
      lang: 'Nyelvek',
      blurb: 'Felhasználóközpontú termékeket tervezek, a kutatástól a kész felületig.',
      analyst: 'Pénzügyi elemző',
      marketing: 'Marketing vezető',
      contact: 'Kapcsolat',
      languages: 'Angol · Német',
      degree: 'MOME · BA Formatervezés',
    },
    sk: {
      role: 'Produktová dizajnérka',
      profile: 'Profil',
      exp: 'Prax',
      edu: 'Vzdelanie',
      skills: 'Zručnosti',
      lang: 'Jazyky',
      blurb: 'Navrhujem produkty zamerané na používateľa, od výskumu až po vyladené rozhranie.',
      analyst: 'Finančný analytik',
      marketing: 'Vedúca marketingu',
      contact: 'Kontakt',
      languages: 'Angličtina · Nemčina',
      degree: 'VŠVU · Bc. Dizajn',
    },
  }[lang];
  // the sample people: Hungarian names on the English and Hungarian pages, Slovak ones on the Slovak page
  const P =
    lang === 'sk'
      ? { back: 'PETER HORVÁTH', side: 'Eva Tóthová', name: 'Jana Nováková', email: 'jana.novakova@mail.sk', phone: '+421 905 123 456', city: 'Bratislava' }
      : { back: 'MÁRK SZABÓ', side: 'Eszter Tóth', name: 'Anna Kovács', email: 'anna.kovacs@mail.hu', phone: '+36 30 123 4567', city: 'Budapest' };
  // greyed text lines, like body copy seen from a distance
  const lines = (ws: number[], c = 'bg-[#c9ccd3]') => (
    <span className="flex flex-col gap-[3px]">
      {ws.map((w, i) => (
        <span key={i} className={cx('block h-[2px] rounded-full', c)} style={{ width: `${w}%` }} />
      ))}
    </span>
  );
  const page = 'absolute aspect-[210/297] overflow-hidden rounded-[2px] bg-white text-[#1f2430] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.55),0_2px_6px_rgb(0_0_0/0.25)] transition-transform duration-700 ease-tech';
  return (
    <div className="flex h-full flex-col">
      <div className="relative mx-auto h-64 w-full max-w-[340px] sm:h-72" aria-hidden>
        {/* back left: classic, centred header */}
        <div className={cx(page, 'left-[2%] top-8 h-[80%] -rotate-[8deg] p-[7%] group-hover/lab:-translate-x-4 group-hover/lab:-rotate-[12deg]')}>
          <div className="border-b border-[#1f2430] pb-[5%] text-center">
            <div className="font-serif text-[9px] font-semibold tracking-[0.18em]">{P.back}</div>
            <div className="mt-[2px] text-[5px] uppercase tracking-[0.2em] text-[#6b7280]">{L.analyst}</div>
          </div>
          <div className="mt-[7%] text-[5px] font-bold uppercase tracking-[0.15em]">{L.exp}</div>
          <div className="mt-[3%]">{lines([95, 88, 92, 70])}</div>
          <div className="mt-[7%] text-[5px] font-bold uppercase tracking-[0.15em]">{L.edu}</div>
          <div className="mt-[3%]">{lines([90, 60])}</div>
        </div>
        {/* back right: bold colour header */}
        <div className={cx(page, 'right-[2%] top-6 h-[80%] rotate-[8deg] group-hover/lab:translate-x-4 group-hover/lab:rotate-[12deg]')}>
          <div className="flex items-center gap-[6%] bg-[#0f766e] px-[7%] py-[8%] text-white">
            <Avatar className="h-7 w-6 rounded-full" hue="#99d5cc" />
            <div>
              <div className="text-[8px] font-bold leading-none">{P.side}</div>
              <div className="mt-[3px] text-[5px] opacity-80">{L.marketing}</div>
            </div>
          </div>
          <div className="p-[7%]">
            <div className="text-[5px] font-bold uppercase tracking-[0.12em] text-[#0f766e]">{L.exp}</div>
            <div className="mt-[3%]">{lines([92, 80, 86])}</div>
            <div className="mt-[6%] text-[5px] font-bold uppercase tracking-[0.12em] text-[#0f766e]">{L.skills}</div>
            <div className="mt-[3%] flex flex-wrap gap-[3px]">
              {[16, 22, 12, 18, 14].map((w, i) => (
                <span key={i} className="h-[5px] rounded-full bg-[#ccebe6]" style={{ width: w }} />
              ))}
            </div>
          </div>
        </div>
        {/* front: modern sidebar layout */}
        <div className={cx(page, 'left-1/2 top-0 z-10 grid h-[94%] -translate-x-1/2 grid-cols-[36%_1fr] group-hover/lab:-translate-y-2 group-hover/lab:scale-[1.03]')}>
          <div className="flex flex-col gap-[6px] bg-[#1f2a44] px-[10%] py-[12%] text-white">
            <Avatar className="mx-auto h-11 w-9 rounded-[3px]" />
            <div className="mt-1 text-[5px] font-bold uppercase tracking-[0.15em] text-[#f59e0b]">{L.contact}</div>
            <div className="space-y-[2px] text-[4.5px] leading-tight text-white/80">
              <div>{P.email}</div>
              <div>{P.phone}</div>
              <div>{P.city}</div>
            </div>
            <div className="mt-1 text-[5px] font-bold uppercase tracking-[0.15em] text-[#f59e0b]">{L.skills}</div>
            {[90, 75, 82, 60].map((w, i) => (
              <span key={i} className="block h-[3px] w-full rounded-full bg-white/15">
                <span className="block h-full rounded-full bg-[#f59e0b]" style={{ width: `${w}%` }} />
              </span>
            ))}
            <div className="mt-1 text-[5px] font-bold uppercase tracking-[0.15em] text-[#f59e0b]">{L.lang}</div>
            <div className="text-[4.5px] text-white/80">{L.languages}</div>
          </div>
          <div className="px-[9%] py-[10%]">
            <div className="text-[11px] font-extrabold leading-none tracking-tight">{P.name}</div>
            <div className="mt-[3px] text-[6px] font-semibold text-[#b45309]">{L.role}</div>
            <div className="mt-[8%] text-[5px] font-bold uppercase tracking-[0.15em] text-[#1f2a44]">{L.profile}</div>
            <p className="mt-[3px] text-[4.5px] leading-[1.35] text-[#4b5563]">{L.blurb}</p>
            <div className="mt-[8%] text-[5px] font-bold uppercase tracking-[0.15em] text-[#1f2a44]">{L.exp}</div>
            {[
              ['Senior UX Designer', 'Nordlight · 2021–'],
              ['UI Designer', 'Brightwave · 2018–21'],
            ].map(([r, c]) => (
              <div key={r} className="mt-[5px]">
                <div className="flex items-baseline justify-between">
                  <span className="text-[5px] font-semibold">{r}</span>
                  <span className="text-[4px] text-[#6b7280]">{c}</span>
                </div>
                <div className="mt-[2px]">{lines([96, 84, 90])}</div>
              </div>
            ))}
            <div className="mt-[8%] text-[5px] font-bold uppercase tracking-[0.15em] text-[#1f2a44]">{L.edu}</div>
            <div className="mt-[3px] text-[4.5px] text-[#4b5563]">{L.degree}</div>
          </div>
        </div>
        {/* export badge */}
        <span className="absolute -bottom-1 right-[10%] z-20 flex items-center gap-1.5 bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-tech text-onaccent shadow-lg transition-transform duration-500 ease-tech group-hover/lab:-translate-y-1">
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 1v7M3 5l3 3 3-3M2 11h8" /></svg>
          PDF
        </span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 bg-surface px-3 py-2.5 font-mono text-2xs uppercase tracking-tech text-muted">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** the course as a compact route of its ten modules */
function CourseVisual({ lang }: { lang: Lang }) {
  const { t, lp } = useI18n();
  const { link } = usePageTransition();
  const { progress } = useProgress();
  const last = progress.last ? allLessons.find((l) => l.slug === progress.last) : undefined;
  const done = Object.keys(progress.done).length;
  return (
    <div>
      {last && (
        <Link
          to={lp(`/course/${last.slug}/`)}
          onClick={link(lp(`/course/${last.slug}/`), 'slide', { prepare: CourseLessonPage.preload })}
          data-cursor="follow"
          className="group mb-4 flex items-center gap-4 border border-accent bg-accent/10 px-4 py-3 transition-colors hover:bg-accent/20"
        >
          <span className="min-w-0 flex-1">
            <span className="label-a block">
              {t.ux.continueCourse} · {done}/{allLessons.length}
            </span>
            <span className="mt-1 block truncate text-[15px] font-semibold text-text">
              {Number(last.module.num)}.{last.module.lessons.findIndex((l) => l.slug === last.slug) + 1} {last.title[lang]}
            </span>
          </span>
          <Arrow className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
      {/* the course as it looks: module list on the left, a passing exercise on the right */}
      <div className="relative flex aspect-[16/10] w-full flex-col overflow-hidden border border-line-strong bg-bg" aria-hidden>
        <div className="flex items-center justify-between border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-tech text-dim">
          <span>
            <span className="text-accent">04</span> / React / useState
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-16 bg-line">
              <span className="block h-full w-[38%] bg-accent transition-[width] duration-700 ease-tech group-hover/lab:w-[46%]" />
            </span>
            {{ en: '18/48 lessons', hu: '18/48 lecke', sk: '18/48 lekcií' }[lang]}
          </span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[38%_1fr]">
          <ol className="flex min-h-0 flex-col overflow-hidden border-r border-line py-1">
            {modules.map((m, i) => {
              const state = i < 3 ? 'done' : i === 3 ? 'now' : 'todo';
              return (
                <li
                  key={m.id}
                  className={cx(
                    'flex min-h-0 flex-1 items-center gap-2 px-2.5 text-[10.5px] leading-none',
                    state === 'now' ? 'bg-accent/10 text-text' : state === 'done' ? 'text-muted' : 'text-dim',
                  )}
                >
                  <span
                    className={cx(
                      'grid h-3.5 w-3.5 shrink-0 place-items-center border font-mono text-[8px]',
                      state === 'done' && 'border-accent bg-accent text-onaccent',
                      state === 'now' && 'border-accent text-accent',
                      state === 'todo' && 'border-line-strong',
                    )}
                  >
                    {state === 'done' ? '✓' : Number(m.num)}
                  </span>
                  <span className="truncate">{m.title[lang]}</span>
                </li>
              );
            })}
          </ol>
          <div className="flex min-h-0 flex-col bg-[#0f1420]">
            <pre className="min-h-0 flex-1 overflow-hidden px-3 py-3 font-mono text-[10px] leading-[1.7] text-[#c9d1e4] sm:text-[11px]">
              <span className="text-[#c792ea]">function</span> <span className="text-[#82aaff]">Counter</span>() {'{'}
              {'\n'}  <span className="text-[#c792ea]">const</span> [n, setN] ={'\n'}    <span className="text-[#82aaff]">useState</span>(<span className="text-[#f78c6c]">0</span>);
              {'\n'}  <span className="text-[#c792ea]">return</span> <span className="text-[#89ddff]">&lt;button</span>{'\n'}    <span className="text-[#ffcb6b]">onClick</span>={'{'}() =&gt; <span className="text-[#82aaff]">setN</span>(n + <span className="text-[#f78c6c]">1</span>){'}'}<span className="text-[#89ddff]">&gt;</span>
              {'\n'}    {'{'}n{'}'}<span className="text-[#89ddff]">&lt;/button&gt;</span>;{'\n'}{'}'}
            </pre>
            <div className="flex items-center justify-between border-t border-white/10 bg-[#0c2a1c] px-3 py-1.5 font-mono text-[10px]">
              <span className="flex items-center gap-1.5 text-[#4ade80]">
                <span className="grid h-3.5 w-3.5 place-items-center bg-[#22c55e] text-[8px] text-[#052e16]">✓</span>
                {{ en: '3/3 tests', hu: '3/3 teszt', sk: '3/3 testy' }[lang]}
              </span>
              <span className="bg-accent px-1.5 py-0.5 font-bold text-onaccent transition-transform duration-500 ease-tech group-hover/lab:scale-110">+20 XP</span>
            </div>
          </div>
        </div>
      </div>
      <FeatureGrid
        items={
          {
            en: [`${modules.length} modules`, 'Quizzes', 'In-browser exercises', site.showPatreon ? 'Sample projects' : 'Progress map'],
            hu: [`${modules.length} modul`, 'Kvízek', 'Böngészős gyakorlatok', site.showPatreon ? 'Mintaprojektek' : 'Haladási térkép'],
            sk: [`${modules.length} modulov`, 'Kvízy', 'Cvičenia v prehliadači', site.showPatreon ? 'Ukážkové projekty' : 'Mapa pokroku'],
          }[lang]
        }
      />
    </div>
  );
}

/** the four-up feature box every project card ends with */
function FeatureGrid({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
      {items.map((f) => (
        <li key={f} className="flex items-center gap-2 bg-surface px-3 py-2.5 font-mono text-2xs uppercase tracking-tech text-muted">
          <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

/** a question as the simulator shows it, framed like the other project previews */
function InterviewVisual() {
  const { lang } = useI18n();
  const L = {
    en: { question: 'Question 7 / 20', ask: 'What does this print?', level: 'Mid-level' },
    hu: { question: '7. kérdés / 20', ask: 'Mit ír ki ez a kód?', level: 'Medior' },
    sk: { question: 'Otázka 7 / 20', ask: 'Čo vypíše tento kód?', level: 'Medior' },
  }[lang];
  const options = ['"null"', '"object"', '"undefined"', '"number"'];
  return (
    <div className="flex h-full flex-col">
      <div className="relative flex aspect-[16/10] w-full flex-col overflow-hidden border border-line-strong bg-bg" aria-hidden>
        <div className="flex items-center justify-between border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-tech text-dim">
          <span className="flex items-center gap-2">
            <span className="bg-[#f7df1e] px-1 py-px font-bold text-black">JS</span>
            {L.question}
          </span>
          <span className="flex items-center gap-1.5 text-accent">
            <span className="h-1.5 w-1.5 animate-pulse bg-accent" />
            00:42
          </span>
        </div>
        <div className="h-1 bg-line">
          <span className="block h-full w-[35%] bg-accent transition-[width] duration-700 ease-tech group-hover/lab:w-[40%]" />
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-center gap-3 px-4 py-3 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div className="text-[13px] font-semibold text-text sm:text-[15px]">{L.ask}</div>
            <div className="flex shrink-0 items-center gap-2 border border-line-strong bg-surface py-1 pl-1 pr-2.5">
              <svg viewBox="0 0 36 36" className="h-7 w-7 -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(var(--c-line))" strokeWidth="4" />
                <circle cx="18" cy="18" r="15" fill="none" stroke="#22c55e" strokeWidth="4" strokeDasharray="94.2" strokeDashoffset="17" />
              </svg>
              <span className="font-mono text-[10px] leading-tight">
                <span className="block font-bold text-text">82%</span>
                <span className="block text-dim">{L.level}</span>
              </span>
            </div>
          </div>
          <pre className="bg-[#0f1420] px-3 py-2.5 font-mono text-[11.5px] text-[#c9d1e4] sm:text-[13px]">
            <span className="text-[#82aaff]">console</span>.<span className="text-[#82aaff]">log</span>(<span className="text-[#c792ea]">typeof</span> <span className="text-[#f78c6c]">null</span>);
          </pre>
          <ul className="grid grid-cols-2 gap-1.5">
            {options.map((o, i) => (
              <li
                key={o}
                className={cx(
                  'flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-500 sm:py-2 sm:text-[12px]',
                  i === 1
                    ? 'border-line-strong text-text group-hover/lab:border-[#22c55e] group-hover/lab:bg-[#22c55e]/15 group-hover/lab:text-[#4ade80]'
                    : 'border-line text-muted',
                )}
              >
                <span className="grid h-3.5 w-3.5 shrink-0 place-items-center border border-current text-[8px]">{'ABCD'[i]}</span>
                {o}
                {i === 1 && <span className="ml-auto opacity-0 transition-opacity duration-500 group-hover/lab:opacity-100">✓</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FeatureGrid
        items={
          {
            en: [`${readyTracks.length} tracks`, `${(readyTracks.length * 200).toLocaleString('en')} questions`, 'Level & score', 'Code reading & bugs'],
            hu: [`${readyTracks.length} téma`, `${(readyTracks.length * 200).toLocaleString('hu')} kérdés`, 'Szint és pontszám', 'Kódolvasás, hibakeresés'],
            sk: [`${readyTracks.length} tém`, `${(readyTracks.length * 200).toLocaleString('sk')} otázok`, 'Úroveň a skóre', 'Čítanie kódu a hľadanie chýb'],
          }[lang]
        }
      />
    </div>
  );
}

/** the modernization showcase in miniature: an old and a new page split by a divider */
function ModernVisual({ lang }: { lang: Lang }) {
  const points =
    {
      en: ['3 live demos', 'Desktop + mobile', 'Working cart', 'Booking & forms'],
      hu: ['3 élő demó', 'Asztali + mobil', 'Működő kosár', 'Foglalás, űrlapok'],
      sk: ['3 živé ukážky', 'Desktop + mobil', 'Funkčný košík', 'Rezervácie a formuláre'],
    }[lang];
  return (
    <div className="flex h-full flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-line-strong bg-[#fff4f7]" aria-hidden>
        {/* after */}
        <div className="absolute inset-x-0 top-0 flex h-[13%] items-center justify-between border-b border-[#f4d5e0] bg-[#fffafc] px-[5%]">
          <span className="font-serif text-[clamp(7px,1.1vw,11px)] tracking-[0.22em] text-[#b4245d]">MÁLNAVIRÁG</span>
          <span className="h-[46%] w-[20%] rounded-full bg-[#b4245d]" />
        </div>
        <div className="absolute left-[6%] top-[30%] w-[40%] space-y-[6%]">
          <span className="block h-2 w-full rounded-full bg-[#3a1a28]/80" />
          <span className="block h-2 w-3/4 rounded-full bg-[#3a1a28]/80" />
          <span className="block h-1.5 w-2/3 rounded-full bg-[#7c5967]/40" />
          <span className="mt-3 block h-4 w-1/2 rounded-full bg-[#b4245d]" />
        </div>
        <Cake className="absolute bottom-[4%] right-[2%] w-[52%]" body="#f6c4d0" cream="#fff5f8" top="berries" accent="#e0245e" tiers={2} />
        {/* before, clipped */}
        <div className="absolute inset-0 bg-[#d63384] transition-[clip-path] duration-700 ease-tech [clip-path:inset(0_50%_0_0)] group-hover/lab:[clip-path:inset(0_78%_0_0)]">
          <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle,rgb(255_255_255/0.35)_0_2px,transparent_3px)_0_0/14px_14px]" />
          <div className="absolute inset-x-[12%] top-[6%] h-[34%] overflow-hidden rounded-t-[50%] border-2 border-[#ffb3d6] bg-[#ffd6ea]">
            <Cake className="mx-auto h-full [filter:saturate(1.7)_contrast(1.15)]" body="#4a2c22" cream="#f3d9c4" drip="#2c1712" top="candles" accent="#ff4fa3" plate={false} />
          </div>
          <div className="absolute inset-x-[12%] top-[40%] h-[8%] bg-gradient-to-b from-white via-[#ff9cc9] to-[#ffc4df]" />
          <div className="absolute inset-x-[12%] bottom-0 top-[48%] bg-[#fff0f6] px-[6%] pt-[5%] text-center font-serif text-[clamp(7px,1.05vw,11px)] italic leading-tight text-[#e6007e]">
            Üdvözöljük a honlapunkon!
            <br />
            <span className="text-black">Házi készítésű finomságok…</span>
          </div>
        </div>
        {/* divider */}
        <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white transition-[left] duration-700 ease-tech group-hover/lab:left-[22%]">
          <span className="absolute left-1/2 top-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/60 text-[11px] text-white">
            ⇆
          </span>
        </div>
        <span className="absolute bottom-2 left-2 bg-black/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-tech text-white">
          {{ en: 'Before', hu: 'Előtte', sk: 'Predtým' }[lang]}
        </span>
        <span className="absolute bottom-2 right-2 bg-white/85 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-tech text-black">
          {{ en: 'After', hu: 'Utána', sk: 'Potom' }[lang]}
        </span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
        {points.map((f) => (
          <li key={f} className="flex items-center gap-2 bg-surface px-3 py-2.5 font-mono text-2xs uppercase tracking-tech text-muted">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** a fan of brand covers that spreads out on hover */
function LandingVisual({ lang }: { lang: Lang }) {
  const fan = [landings[3], landings[1], landings[4], landings[0]];
  const points =
    {
      en: [`${landings.length} brands`, 'Full screen', 'Live interactions', 'Light animation'],
      hu: [`${landings.length} márka`, 'Teljes képernyő', 'Élő interakciók', 'Könnyed animáció'],
      sk: [`${landings.length} značiek`, 'Celá obrazovka', 'Živé interakcie', 'Jemná animácia'],
    }[lang];
  return (
    <div className="flex h-full flex-col">
      <div className="relative aspect-[16/10] w-full" aria-hidden>
        {fan.map((l, i) => (
          <div
            key={l.slug}
            className="absolute inset-[8%] shadow-2xl transition-transform duration-700 ease-tech"
            style={{
              transform: `translateX(${(i - 3) * 7}%) rotate(${(i - 3) * 4}deg)`,
              zIndex: i,
            }}
          >
            <div
              className="h-full w-full transition-transform duration-700 ease-tech group-hover/lab:[transform:translateX(var(--fx))_rotate(var(--fr))]"
              style={{ '--fx': `${(i - 3) * 9}%`, '--fr': `${(i - 3) * 3}deg` } as React.CSSProperties}
            >
              <LandingCover l={l} className="h-full w-full" />
            </div>
          </div>
        ))}
        <span className="absolute bottom-2 right-2 z-10 bg-black/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-tech text-white">
          {readyLandings.length} / {landings.length} live
        </span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
        {points.map((f) => (
          <li key={f} className="flex items-center gap-2 bg-surface px-3 py-2.5 font-mono text-2xs uppercase tracking-tech text-muted">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

const TOOL_ALT = {
  garage: { en: '3D garage designer: a configurable garage model with roof, door and cladding options', hu: '3D garázstervező: konfigurálható garázsmodell tető-, kapu- és burkolatválasztással', sk: '3D návrhár garáže: konfigurovateľný model garáže s výberom strechy, brány a obkladu' },
  shirt: { en: '3D T-shirt and hoodie designer with a custom print on the model', hu: '3D póló- és pulóvertervező egyedi mintával a modellen', sk: '3D návrhár tričiek a mikín s vlastnou potlačou na modeli' },
  camera: { en: '3D camera study: a statue scene filmed along curved camera paths', hu: '3D kameratanulmány: szoborjelenet íves kamerapályákon', sk: '3D kamerová štúdia: scéna so sochou snímaná po oblúkových dráhach kamery' },
};

/** a still from a 3D configurator, framed like the other previews */
function ToolVisual({ id, lang }: { id: 'garage' | 'shirt' | 'camera'; lang: Lang }) {
  const points =
    id === 'camera'
      ? {
          en: ['Face → scales → wide → sword', 'Curved camera paths', 'Depth of field', 'Text placed in the scene'],
          hu: ['Arc → mérleg → totál → kard', 'Íves kamerapályák', 'Mélységélesség', 'Szöveg a jelenetben'],
          sk: ['Tvár → váhy → celok → meč', 'Oblúkové dráhy kamery', 'Hĺbka ostrosti', 'Text priamo v scéne'],
        }[lang]
      : id === 'garage'
      ? {
          en: ['Live 3D model', 'Roof, door, cladding', 'Colours & extras', 'Price estimate'],
          hu: ['Élő 3D modell', 'Tető, kapu, burkolat', 'Szín és extrák', 'Árbecslés'],
          sk: ['Živý 3D model', 'Strecha, brána, obklad', 'Farby a doplnky', 'Odhad ceny'],
        }[lang]
      : {
          en: ['T-shirt & hoodie', 'Your text or image', 'Studio lighting', 'Mockup download'],
          hu: ['Póló és kapucnis pulóver', 'Saját szöveg vagy kép', 'Stúdióvilágítás', 'Mockup letöltés'],
          sk: ['Tričko a mikina', 'Vlastný text alebo obrázok', 'Štúdiové osvetlenie', 'Stiahnutie mockupu'],
        }[lang];
  return (
    <div className="flex h-full flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-line-strong bg-bg" aria-hidden>
        <img
          src={`/labs/${id}.webp`}
          srcSet={`/labs/${id}-640.webp 640w, /labs/${id}.webp 960w`}
          sizes="(min-width: 1024px) 36vw, 80vw"
          alt={TOOL_ALT[id][lang]}
          loading="lazy"
          decoding="async"
          width={960}
          height={600}
          className="h-full w-full object-cover transition-transform duration-700 ease-tech group-hover/lab:scale-[1.04]"
        />
        <span className="absolute bottom-2 right-2 bg-black/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-tech text-white">3D · WebGL</span>
      </div>
      <FeatureGrid items={points} />
    </div>
  );
}

function LabCard({ lab }: { lab: Lab }) {
  const { t, lp, lang } = useI18n();
  const { link } = usePageTransition();
  const tl = t.labs;
  const to = lp(lab.path);
  const preload = labPreload[lab.id];
  const open = link(to, 'slide', preload ? { prepare: preload } : {});
  const [visRef, near] = useNearViewport<HTMLDivElement>();

  return (
    <li className="group/lab lab">
      <CornerMarks />
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="hp-lab-body flex flex-col p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-line">
          <div className="lab-top">
            <span>
              <span className="text-accent">{lab.num}</span>
              <span className="mx-2">/</span>
              {tl.live}
            </span>
            <StatusBadge status={labStatus[lab.id]} />
          </div>
          <div className="mt-6 flex items-start gap-4">
            <span className="lab-icon">
              <LabIcon id={lab.id} />
            </span>
            <h3 className="lab-title">{lab.title[lang]}</h3>
          </div>
          <p className="lab-desc">{lab.desc[lang]}</p>


          <div className="hp-lab-foot mt-auto flex flex-wrap items-center gap-4 pt-8">
            <Link
              to={to}
              onClick={open}
              onMouseEnter={preload ? () => void preload() : undefined}
              data-cursor="follow"
              className="group btn-a"
            >
              {lab.cta[lang]}
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <div className="hp-lab-tags flex flex-wrap gap-1.5">
              {lab.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div ref={visRef} className="hp-lab-vis border-t border-line p-6 sm:p-8 lg:col-span-5 lg:border-t-0">
          {/* the previews are decorative mockups: built only when scrolled near, to keep the initial load light */}
          {!near ? (
            <div className="aspect-[16/10] w-full border border-line bg-surface2" aria-hidden />
          ) : lab.id === 'cv' ? (
            <CvVisual lang={lang} />
          ) : lab.id === 'course' ? (
            <CourseVisual lang={lang} />
          ) : lab.id === 'modernization' ? (
            <ModernVisual lang={lang} />
          ) : lab.id === 'landing' ? (
            <LandingVisual lang={lang} />
          ) : lab.id === 'garage' || lab.id === 'shirt' || lab.id === 'camera' ? (
            <ToolVisual id={lab.id} lang={lang} />
          ) : (
            <InterviewVisual />
          )}
        </div>
      </div>
    </li>
  );
}

/** Home-page section listing the interactive projects that run on this site. */
export default function InteractiveProjects() {
  const { t } = useI18n();
  const g = useGrowth();
  const tl = t.labs;
  const groups = [
    { id: 'business', title: g.demos.business, text: g.demos.businessText, ids: businessLabIds },
    { id: 'dev', title: g.demos.dev, text: g.demos.devText, ids: developerLabIds },
  ];
  return (
    <Section id="interactive">
      <SectionHeader
        index={tl.index}
        title={g.demos.pageTitle}
        subtitle={g.demos.subtitle}
        right={<p className="max-w-[46ch] text-sm leading-relaxed text-muted sm:text-right">{g.demos.intro}</p>}
      />
      {groups.map((group) => (
        <LabGroup key={group.id} title={group.title} text={group.text} ids={group.ids} />
      ))}
    </Section>
  );
}

function LabGroup({ title, text, ids }: { title: string; text: string; ids: string[] }) {
  const row = useRef<HTMLUListElement>(null);
  const list = ids.map((id) => labs.find((l) => l.id === id)).filter((l): l is Lab => !!l);
  return (
    <div className="mb-14 last:mb-0">
      <div className="mb-5 flex flex-col gap-1 border-t-[3px] border-text pt-3 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-serif text-2xl font-semibold">{title}</h3>
        <p className="text-[14px] text-muted">{text}</p>
      </div>
      {/* phones: a sideways swipe row of compact cards (homeApp.css) */}
      <ul ref={row} className="hp-labs lp-swipe grid grid-cols-1 gap-5">
        {list.map((lab) => (
          <LabCard key={lab.id} lab={lab} />
        ))}
      </ul>
      <SwipeDots row={row} count={list.length} />
    </div>
  );
}
