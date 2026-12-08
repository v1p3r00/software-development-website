/**
 * Collects IT job listings for the Jobs page from sources that allow it:
 *
 *  - company career pages, read through the public job-board APIs of their
 *    applicant tracking systems (Greenhouse, Lever, Workable, Recruitee,
 *    SmartRecruiters). These APIs exist so the jobs can be shown elsewhere.
 *  - Remotive's public API (remote jobs). Its terms ask for a link to the job's
 *    Remotive page and a "via Remotive" credit, and forbid passing the jobs on to
 *    Google Jobs or other job boards: so no JobPosting markup on our page.
 *
 * Big job portals that forbid automated collection (profession.hu, LinkedIn …) are
 * never read. We keep only the title, company, place and the link to the original
 * job page, never the job description.
 *
 *   node scripts/jobs/fetch-jobs.mjs [--today YYYY-MM-DD]
 *
 * Writes src/data/jobs/jobs.json (the page), src/data/jobs/facebook.json (the daily
 * digest post in HU/EN/SK) and src/data/jobs/status.json (what each source answered).
 *
 * Expiry: a job that its source no longer lists is gone on the next run. A source that
 * fails keeps yesterday's jobs for up to 3 days. Jobs older than MAX_AGE_DAYS go.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'src/data/jobs');
const SOURCES = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/jobs/sources.json'), 'utf8'));
const SITE = 'https://softwaredevelopment.hu';

const MAX_AGE_DAYS = 60;
const PER_COMPANY = 25;
const MAX_JOBS = 600;
const KEEP_FAILED_DAYS = 3;

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const budapestDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Budapest' }).format(d);
const TODAY = arg('--today') ?? budapestDate();
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

/* ---------- what counts as an IT job, and where ---------- */

const IT_TITLE = new RegExp(
  [
    'develop', 'engineer', 'software', 'programm', 'devops', '\\bsre\\b', 'site reliability', 'front[- ]?end', 'back[- ]?end', 'full[- ]?stack',
    '\\bdata\\b', 'machine learning', '\\bml\\b', '\\bai\\b', '\\bllm', '\\bqa\\b', 'quality assurance', 'tester', '\\btest', 'architect',
    'security', 'cyber', 'cloud', 'android', '\\bios\\b', 'mobile', 'web develop', 'webfejleszt', 'php', 'java', 'python', 'golang', '\\bgo\\b', '\\.net', 'c\\+\\+', 'c#',
    'react', 'angular', 'node', 'typescript', 'kotlin', 'swift', 'rust', 'scala', 'sysadmin', 'system administrator', 'network', 'database', '\\bdba\\b',
    'scrum', 'product owner', '\\bit\\b', '\\bux\\b', 'ui designer', 'game designer', 'embedded', 'firmware', 'sap', 'salesforce', '(data|business|system|bi|it) analyst', 'kubernetes', '\\bict\\b', '\\bplc\\b',
    // Hungarian and Slovak
    'fejleszt', 'programoz', 'szoftver', 'tesztel', 'rendszergazda', 'üzemeltet', 'informatik', 'adatbázis', 'adatelemz',
    'vývojár', 'programátor', 'softvér', 'testovač', 'správca', 'informatik', 'analytik',
  ].join('|'),
  'i',
);
// engineer / analyst jobs outside IT
const NOT_IT = /business develop|content (operations|writer|manager|specialist)|corporate analyst|mechanical|electrical engineer|civil engineer|process engineer|manufacturing|production engineer|quality engineer(?!.*software)|chemical|hvac|construction|sales(?! engineer)|account (executive|manager)|recruit|accountant|financial analyst|credit analyst|legal|marketing (manager|specialist)|warehouse|driver|nurse|technician(?!.*it)|gépész|villamos/i;

const HU = /hungary|magyarorsz|budapest|debrecen|szeged|pécs|pecs|győr|gyor|miskolc|kecskemét|kecskemet|székesfehérvár|szekesfehervar|veszprém|veszprem|\bhu\b/i;
const SK = /slovakia|slovensk|bratislava|košice|kosice|žilina|zilina|banská bystrica|banska bystrica|nitra|trnava|prešov|presov|trenčín|trencin|\bsk\b/i;
const EUROPE = /europe|emea|\beu\b|cet|anywhere|worldwide|global|remote/i;

function countryOf(location, home, remote) {
  if (HU.test(location)) return 'HU';
  if (SK.test(location)) return 'SK';
  if (remote && home && EUROPE.test(location || 'remote')) return 'REMOTE';
  return null;
}

/** a rough job family, for the filter on the page */
function categoryOf(title) {
  const t = title.toLowerCase();
  if (/secur|cyber|pentest|soc\b|biztonság|bezpečnos/.test(t)) return 'security';
  if (/\bqa\b|quality assurance|test|tesztel|testovač/.test(t)) return 'qa';
  if (/devops|\bsre\b|site reliability|platform|infrastructure|infrastruktúra|cloud|kubernetes|sysadmin|system admin|network|\bict\b|vmware|citrix|sharepoint|support engineer|rendszergazda|üzemeltet|správca/.test(t)) return 'devops';
  if (/data|machine learning|\bml\b|\bai\b|\bllm|analyst|analytics|\bbi\b|adat|analytik/.test(t)) return 'data';
  if (/android|\bios\b|mobile|flutter|react native|swift|kotlin|mobil/.test(t)) return 'mobile';
  if (/full[- ]?stack/.test(t)) return 'fullstack';
  if (/front[- ]?end|react|angular|vue|\bui\b|\bweb\b/.test(t)) return 'frontend';
  if (/back[- ]?end|java|python|golang|\bgo\b|\.net|c#|php|node|ruby|scala|rust|c\+\+|embedded|firmware/.test(t)) return 'backend';
  if (/ux|designer|dizájn/.test(t)) return 'design';
  if (/architect|product owner|product manager|business process owner|scrum|agile coach|project manager|engineering manager|operation manager|team lead|head of|cto|vp /.test(t)) return 'lead';
  // a developer or engineer job that names no stack
  if (/develop|engineer|programm|fejleszt|programoz|vývoj|plc/.test(t)) return 'dev';
  return 'other';
}

/* ---------- the sources ---------- */

const UA = { 'User-Agent': 'softwaredevelopment.hu-jobs/1.0 (+https://softwaredevelopment.hu/jobs/)', Accept: 'application/json' };

async function getJson(url) {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(25000) });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

const iso = (v) => {
  if (v == null || v === '') return null;
  const d = new Date(typeof v === 'number' ? v : String(v));
  return Number.isNaN(d.getTime()) ? null : budapestDate(d);
};

const ADAPTERS = {
  async greenhouse({ token }) {
    const data = await getJson(`https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(token)}/jobs`);
    return (data.jobs ?? []).map((j) => ({
      id: String(j.id),
      title: j.title,
      location: j.location?.name ?? '',
      remote: /remote/i.test(j.location?.name ?? ''),
      url: j.absolute_url,
      posted: iso(j.first_published ?? j.updated_at),
    }));
  },
  async lever({ token }) {
    const data = await getJson(`https://api.lever.co/v0/postings/${encodeURIComponent(token)}?mode=json`);
    return (Array.isArray(data) ? data : []).map((j) => {
      const all = j.categories?.allLocations?.length ? j.categories.allLocations.join(' / ') : (j.categories?.location ?? '');
      return {
        id: j.id,
        title: j.text,
        location: [all, j.country].filter(Boolean).join(', '),
        remote: j.workplaceType === 'remote' || /remote/i.test(all),
        url: j.hostedUrl,
        posted: iso(j.createdAt),
      };
    });
  },
  async workable({ token }) {
    const data = await getJson(`https://apply.workable.com/api/v1/widget/accounts/${encodeURIComponent(token)}`);
    return (data.jobs ?? []).map((j) => ({
      id: j.shortcode ?? j.id,
      title: j.title,
      location: [j.city, j.state, j.country].filter(Boolean).join(', ') || (j.locations ?? []).map((l) => [l.city, l.country].filter(Boolean).join(', ')).join(' / '),
      remote: Boolean(j.telecommuting),
      url: j.url || j.application_url || `https://apply.workable.com/${token}/j/${j.shortcode}/`,
      posted: iso(j.published_on ?? j.created_at),
    }));
  },
  async recruitee({ token }) {
    const data = await getJson(`https://${encodeURIComponent(token)}.recruitee.com/api/offers/`);
    return (data.offers ?? []).map((j) => ({
      id: String(j.id),
      title: j.title,
      location: j.location || [j.city, j.country].filter(Boolean).join(', '),
      remote: Boolean(j.remote),
      url: j.careers_url,
      posted: iso(j.published_at ?? j.created_at),
    }));
  },
  async smartrecruiters({ token }) {
    const out = [];
    for (const country of ['hu', 'sk']) {
      for (let offset = 0; offset < 1000; offset += 100) {
        const data = await getJson(`https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(token)}/postings?country=${country}&limit=100&offset=${offset}`);
        for (const j of data.content ?? []) {
          // big employers list factory and office jobs too: keep the IT function only
          if (j.function?.id && j.function.id !== 'information_technology') continue;
          const loc = j.location ?? {};
          out.push({
            id: j.id,
            title: j.name,
            location: (loc.fullLocation || [loc.city, loc.country].filter(Boolean).join(', ')).replace(/(,\s*)+/g, ', '),
            remote: Boolean(loc.remote),
            url: `https://jobs.smartrecruiters.com/${encodeURIComponent(token)}/${j.id}`,
            posted: iso(j.releasedDate),
            company: j.company?.name,
          });
        }
        if ((data.content ?? []).length < 100 || offset + 100 >= (data.totalFound ?? 0)) break;
      }
    }
    return out;
  },
};

/** Remotive: remote IT jobs open to people in Europe (one call a day, as its terms ask) */
async function remotive() {
  const data = await getJson('https://remotive.com/api/remote-jobs');
  const IT_CATS = /software|devops|sysadmin|data|qa|design|product/i;
  return (data.jobs ?? [])
    .filter((j) => IT_CATS.test(j.category ?? '') && /worldwide|europe|emea|hungary|slovakia|cet|anywhere/i.test(j.candidate_required_location ?? ''))
    .map((j) => ({
      id: String(j.id),
      title: j.title,
      company: j.company_name,
      location: j.candidate_required_location || 'Remote',
      remote: true,
      country: 'REMOTE',
      url: j.url,
      posted: iso(j.publication_date),
    }));
}

/* ---------- run ---------- */

const read = (file, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(path.join(OUT, file), 'utf8'));
  } catch {
    return fallback;
  }
};
const previous = read('jobs.json', { jobs: [] });
const prevById = new Map(previous.jobs.map((j) => [j.id, j]));

async function pool(items, size, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]);
      }
    }),
  );
  return results;
}

const status = [];
const collected = [];

function clean(s) {
  return String(s ?? '').replace(/\s+/g, ' ').trim();
}

function keep(raw, { source, sourceKey, company, home, via }) {
  const title = clean(raw.title);
  if (!title || !raw.url || !/^https:\/\//.test(raw.url)) return null;
  if (!IT_TITLE.test(title) || NOT_IT.test(title)) return null;
  const location = clean(raw.location);
  const country = raw.country ?? countryOf(location, home, raw.remote);
  if (!country) return null;
  if (raw.posted && daysBetween(raw.posted, TODAY) > MAX_AGE_DAYS) return null;
  const id = `${sourceKey}:${raw.id}`;
  return {
    id,
    title,
    company: clean(raw.company || company),
    location: location || (raw.remote ? 'Remote' : ''),
    country,
    remote: Boolean(raw.remote),
    cat: categoryOf(title),
    url: raw.url,
    source,
    ...(via ? { via } : {}),
    posted: raw.posted ?? null,
    seen: prevById.get(id)?.seen ?? TODAY,
    // carried jobs of a failed source keep their old date
    checked: TODAY,
  };
}

await pool(SOURCES.companies, 6, async (c) => {
  const sourceKey = `${c.ats}/${c.token}`;
  try {
    const raw = await ADAPTERS[c.ats](c);
    const kept = raw.map((r) => keep(r, { source: c.ats, sourceKey, company: c.name, home: c.home })).filter(Boolean);
    collected.push(...kept);
    status.push({ source: sourceKey, ok: true, total: raw.length, kept: kept.length });
  } catch (err) {
    // a board that is down keeps yesterday's jobs for a few days; a board that does not exist has none
    const carried = err.status === 404 ? [] : previous.jobs.filter((j) => j.id.startsWith(`${sourceKey}:`) && daysBetween(j.checked ?? j.seen, TODAY) <= KEEP_FAILED_DAYS);
    collected.push(...carried);
    status.push({ source: sourceKey, ok: false, error: String(err.message ?? err), carried: carried.length });
  }
});

try {
  const raw = await remotive();
  const kept = raw.map((r) => keep(r, { source: 'remotive', sourceKey: 'remotive', via: 'Remotive' })).filter(Boolean);
  collected.push(...kept);
  status.push({ source: 'remotive', ok: true, total: raw.length, kept: kept.length });
} catch (err) {
  const carried = previous.jobs.filter((j) => j.source === 'remotive' && daysBetween(j.checked ?? j.seen, TODAY) <= KEEP_FAILED_DAYS);
  collected.push(...carried);
  status.push({ source: 'remotive', ok: false, error: String(err.message ?? err), carried: carried.length });
}

// the same job from two boards of one company (e.g. Lever and Workable): keep one
const byKey = new Map();
for (const j of collected) {
  const k = `${j.company.toLowerCase()}|${j.title.toLowerCase()}|${j.country}`;
  if (!byKey.has(k)) byKey.set(k, j);
}

const sortDate = (j) => j.posted ?? j.seen;
let jobs = [...byKey.values()].sort((a, b) => sortDate(b).localeCompare(sortDate(a)) || a.company.localeCompare(b.company) || a.title.localeCompare(b.title));
// no single big employer fills the page
const perCompany = new Map();
jobs = jobs.filter((j) => {
  const n = (perCompany.get(j.company) ?? 0) + 1;
  perCompany.set(j.company, n);
  return j.country === 'REMOTE' || n <= PER_COMPANY;
});
// local jobs first in the cap, then remote ones
const local = jobs.filter((j) => j.country !== 'REMOTE');
const remote = jobs.filter((j) => j.country === 'REMOTE').slice(0, Math.max(0, MAX_JOBS - local.length, 150));
jobs = [...local, ...remote].slice(0, MAX_JOBS).sort((a, b) => sortDate(b).localeCompare(sortDate(a)));

// safety net: if almost everything failed, do not empty the page
const okSources = status.filter((s) => s.ok).length;
if (okSources === 0 && previous.jobs.length) {
  console.error('[jobs] every source failed: keeping the previous list');
  process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'jobs.json'), `${JSON.stringify({ updated: TODAY, jobs }, null, 0).replace(/\},\{/g, '},\n{')}\n`);
fs.writeFileSync(
  path.join(OUT, 'status.json'),
  `${JSON.stringify({ updated: TODAY, sources: status.sort((a, b) => a.source.localeCompare(b.source)) }, null, 2)}\n`,
);

/* ---------- the daily Facebook digest ---------- */

const fresh = jobs.filter((j) => j.seen === TODAY && j.country !== 'REMOTE');
const freshRemote = jobs.filter((j) => j.seen === TODAY && j.country === 'REMOTE');
const PLACE = {
  hu: { HU: 'Magyarország', SK: 'Szlovákia' },
  en: { HU: 'Hungary', SK: 'Slovakia' },
  sk: { HU: 'Maďarsko', SK: 'Slovensko' },
};
const DAY = { hu: 'hu-HU', en: 'en-GB', sk: 'sk-SK' };
const fmtDay = (lang) => new Date(`${TODAY}T12:00:00Z`).toLocaleDateString(DAY[lang], { month: 'long', day: 'numeric' });
// local jobs first (Hungary before Slovakia), then remote ones
const pick = [...fresh.sort((a, b) => (a.country === b.country ? 0 : a.country === 'HU' ? -1 : 1)), ...freshRemote].slice(0, 8);
const where = (j, lang) => (j.country === 'REMOTE' ? { hu: 'távmunka', en: 'remote', sk: 'na diaľku' }[lang] : j.location.split(/\s*[,/]\s*/)[0] || PLACE[lang][j.country]);
const line = (j, lang) => `• ${j.title}, ${j.company} (${where(j, lang)})`;
const link = (lang) => `${SITE}${lang === 'en' ? '' : `/${lang}`}/jobs/`;
const skN = (n, one, few, many) => `${n} ${n === 1 ? one : n < 5 ? few : many}`;

function digest(lang) {
  const a = fresh.length;
  const r = freshRemote.length;
  if (!a && !r) return null;
  const more = a + r - pick.length;
  const head = {
    hu: `Friss IT-állások, ${fmtDay('hu')}: ${[a && `${a} új hirdetés Magyarországról és Szlovákiából`, r && `${r} új távmunka`].filter(Boolean).join(', plusz ')}.`,
    en: `New IT jobs, ${fmtDay('en')}: ${[a && `${a} new ${a === 1 ? 'opening' : 'openings'} in Hungary and Slovakia`, r && `${r} new remote ${r === 1 ? 'job' : 'jobs'}`].filter(Boolean).join(', plus ')}.`,
    sk: `Nové IT pracovné ponuky, ${fmtDay('sk')}: ${[a && `${skN(a, 'nová ponuka', 'nové ponuky', 'nových ponúk')} zo Slovenska a Maďarska`, r && `${skN(r, 'nová ponuka', 'nové ponuky', 'nových ponúk')} na diaľku`].filter(Boolean).join(', k tomu ')}.`,
  }[lang];
  const tail = {
    hu: `${more > 0 ? `És még ${more} másik. ` : ''}Mindegyiknél a cég saját oldalán lehet jelentkezni. Az összes állás itt van: ${link('hu')}`,
    en: `${more > 0 ? `Plus ${more} more. ` : ''}You apply on each company's own page. All jobs: ${link('en')}`,
    sk: `${more > 0 ? `A ďalších ${more}. ` : ''}Prihlásiť sa dá na stránke firmy. Všetky ponuky: ${link('sk')}`,
  }[lang];
  return [head, '', ...pick.map((j) => line(j, lang)), '', tail].join('\n');
}

fs.writeFileSync(
  path.join(OUT, 'facebook.json'),
  `${JSON.stringify({ date: TODAY, newLocal: fresh.length, newRemote: freshRemote.length, hu: digest('hu'), en: digest('en'), sk: digest('sk') }, null, 2)}\n`,
);

const failed = status.filter((s) => !s.ok).length;
console.log(`[jobs] ${jobs.length} jobs (${local.length} HU/SK, ${jobs.length - local.length} remote), ${fresh.length + freshRemote.length} new today. Sources: ${okSources} ok, ${failed} failed.`);
