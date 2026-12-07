import type { L10n } from './projects';

/**
 * What the home page, the article pages and the case studies point visitors to:
 * the two highlighted client projects, the three service directions, the demos
 * shown on the home page and how each article topic leads on to a service.
 * The copy that goes with it lives in src/i18n/growth.ts.
 */

/* ---------- project status ---------- */

/** what kind of work a project or demo is, shown as a small label */
export type WorkStatus = 'client' | 'clientSummary' | 'service' | 'own' | 'concept';

/** case studies (src/data/projects.ts): named client projects, summaries of several client jobs, or a service area */
export const projectStatus: Record<string, WorkStatus> = {
  '3c-tricise': 'client',
  'bank-projects': 'client',
  'refugee-management-system': 'client',
  wexo: 'client',
  'reporting-system': 'client',
  'accounting-system': 'client',
  'various-web-design': 'clientSummary',
  'custom-solutions': 'clientSummary',
  'digital-consulting': 'service',
  'brand-and-photography': 'service',
  'business-analysis': 'service',
};

/** interactive projects (src/data/labs.ts): demos with made-up brands are concepts, the free tools are own projects */
export const labStatus: Record<string, WorkStatus> = {
  landing: 'concept',
  modernization: 'concept',
  garage: 'concept',
  shirt: 'concept',
  camera: 'concept',
  cv: 'own',
  course: 'own',
  interview: 'own',
};

/* ---------- highlighted client work ---------- */

export interface FeaturedWork {
  projectId: string;
  /** which service direction it backs up */
  service: ServiceId;
  problem: L10n;
  role: L10n;
  solution: L10n;
  decision: L10n;
  outcome: L10n;
}

/**
 * Two client projects told as short case studies. Every sentence is taken from
 * the existing case-study text in projects.ts: nothing here adds a figure,
 * a quote or a result that is not already there.
 */
export const featuredWork: FeaturedWork[] = [
  {
    projectId: 'bank-projects',
    service: 'integrations',
    problem: {
      en: 'Financial systems where every figure has to be right. Most of the difficulty was in the integrations between existing platforms, not in a single application.',
      hu: 'Pénzügyi rendszerek, ahol minden számnak stimmelnie kell. A nehézség nagy része a meglévő platformok közötti integrációkban volt, nem egyetlen alkalmazásban.',
      sk: 'Finančné systémy, kde musí sedieť každé číslo. Väčšina zložitosti bola v prepojeniach medzi existujúcimi platformami, nie v jednej aplikácii.',
    },
    role: {
      en: 'Full-stack developer: Spring Boot services and Angular interfaces.',
      hu: 'Full-stack fejlesztő: Spring Boot szolgáltatások és Angular felületek.',
      sk: 'Full-stack vývojár: Spring Boot služby a Angular rozhrania.',
    },
    solution: {
      en: 'Services and interfaces built around the existing banking processes, with attention to data validation, auditability and integration contracts.',
      hu: 'A meglévő banki folyamatokra épülő szolgáltatások és felületek, kiemelt figyelemmel az adatvalidációra, az auditálhatóságra és az integrációs szerződésekre.',
      sk: 'Služby a rozhrania nadväzujúce na existujúce bankové procesy, s dôrazom na validáciu dát, auditovateľnosť a integračné kontrakty.',
    },
    decision: {
      en: 'Requirements and integration contracts were agreed with the business stakeholders before development started, so the systems on both sides knew exactly what to expect.',
      hu: 'A követelményeket és az integrációs szerződéseket a fejlesztés előtt pontosítottuk az üzleti szereplőkkel, így mindkét oldali rendszer pontosan tudta, mire számíthat.',
      sk: 'Požiadavky a integračné kontrakty sme s biznisom spresnili ešte pred vývojom, takže systémy na oboch stranách presne vedeli, čo čakať.',
    },
    outcome: {
      en: 'Integrations that passed audit, and internal tools that replaced manual, error-prone steps in daily banking operations.',
      hu: 'Auditon is megfelelő integrációk, és belső eszközök, amelyek kiváltották a napi banki működés több kézi, hibára hajlamos lépését.',
      sk: 'Integrácie, ktoré obstáli pri audite, a interné nástroje, ktoré nahradili manuálne a chybové kroky v každodennej prevádzke banky.',
    },
  },
  {
    projectId: 'reporting-system',
    service: 'apps',
    problem: {
      en: 'Operational and financial data spread across several systems, needed in a form that management could act on.',
      hu: 'Több rendszerben szétszórt üzemi és pénzügyi adatok, amelyekből a vezetésnek döntésre alkalmas riport kellett.',
      sk: 'Prevádzkové a finančné dáta roztrúsené vo viacerých systémoch, ktoré vedenie potrebovalo vo forme vhodnej na rozhodovanie.',
    },
    role: {
      en: 'Developer of the reporting and data layer inside the company’s own LIMS, with SQL.',
      hu: 'A riport- és adatréteg fejlesztője a cég saját LIMS rendszerén belül, SQL alapon.',
      sk: 'Vývojár reportingovej a dátovej vrstvy vo vlastnom LIMS spoločnosti, v SQL.',
    },
    solution: {
      en: 'ETL routines that consolidate the sources, and reporting layers built on top of them.',
      hu: 'ETL-folyamatok, amelyek egy helyre gyűjtik a forrásokat, és erre épülő riportrétegek.',
      sk: 'ETL procesy, ktoré zjednotia zdroje, a reportingové vrstvy postavené nad nimi.',
    },
    decision: {
      en: 'Reproducibility came first: the same report run twice has to give the same numbers, and every figure has to be traceable to its source.',
      hu: 'Az első szempont a reprodukálhatóság volt: ugyanaz a riport kétszer futtatva ugyanazt az eredményt adja, és minden szám forrása visszakövethető.',
      sk: 'Na prvom mieste bola reprodukovateľnosť: ten istý report spustený dvakrát musí dať rovnaké čísla a každé číslo sa dá vystopovať k zdroju.',
    },
    outcome: {
      en: 'Automated reporting that removed recurring manual spreadsheet work and shortened the path from raw data to decision.',
      hu: 'Automatizált riportok, amelyek kiváltották az ismétlődő kézi táblázatkezelést, és lerövidítették az utat a nyers adattól a döntésig.',
      sk: 'Automatizované reporty, ktoré odstránili opakovanú ručnú prácu v tabuľkách a skrátili cestu od surových dát k rozhodnutiu.',
    },
  },
];

/* ---------- the three service directions ---------- */

export type ServiceId = 'websites' | 'apps' | 'integrations';

export interface ServiceGroup {
  id: ServiceId;
  num: string;
  title: L10n;
  /** the business situation it starts from */
  situation: L10n;
  /** what I build for it */
  offer: L10n;
  points: Record<'en' | 'hu' | 'sk', string[]>;
  /** proof: a case study, a demo and an article */
  projectId: string;
  labId?: string;
  articleSlug: string;
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'websites',
    num: '01',
    title: { en: 'Business websites and webshops', hu: 'Céges weboldalak és webshopok', sk: 'Firemné weby a e-shopy' },
    situation: {
      en: 'Your website is dated, slow on phones, or simply does not bring enquiries.',
      hu: 'A weboldalad elavult, mobilon lassú, vagy egyszerűen nem hoz megkereséseket.',
      sk: 'Váš web je zastaraný, na mobile pomalý alebo jednoducho neprináša dopyty.',
    },
    offer: {
      en: 'A company site, landing page or webshop, designed and built from scratch, with clear contact paths and technical SEO.',
      hu: 'Bemutatkozó oldal, landing oldal vagy webshop egyedi tervezéssel és fejlesztéssel, egyértelmű kapcsolatfelvétellel és technikai SEO-val.',
      sk: 'Firemný web, landing page alebo e-shop navrhnutý a postavený na mieru, s jasnou cestou ku kontaktu a technickým SEO.',
    },
    points: {
      en: ['Fast and mobile-first', 'Found on Google and in AI search', 'Easy to edit after handover'],
      hu: ['Gyors és mobilra tervezett', 'Megtalálható a Google-ben és az AI-keresőkben', 'Átadás után is könnyen szerkeszthető'],
      sk: ['Rýchly a navrhnutý najprv pre mobil', 'Nájditeľný na Google aj v AI vyhľadávaní', 'Po odovzdaní ľahko upraviteľný'],
    },
    projectId: 'various-web-design',
    labId: 'modernization',
    articleSlug: 'why-my-website-brings-no-customers',
  },
  {
    id: 'apps',
    num: '02',
    title: { en: 'Custom web apps and internal systems', hu: 'Egyedi webalkalmazások és belső rendszerek', sk: 'Webové aplikácie a interné systémy na mieru' },
    situation: {
      en: 'The team tracks work in spreadsheets, email and paper, and it costs more time and causes more errors every month.',
      hu: 'A csapat táblázatokban, e-mailben és papíron követi a munkát, és ez hónapról hónapra több időt és hibát okoz.',
      sk: 'Tím sleduje prácu v tabuľkách, e-mailoch a na papieri a každý mesiac to stojí viac času a chýb.',
    },
    offer: {
      en: 'Customer portals, booking and admin systems, dashboards and internal tools shaped around how your team works.',
      hu: 'Ügyfélportál, foglalási és adminrendszer, riportfelület vagy belső eszköz, a csapatod munkamenetére szabva.',
      sk: 'Zákaznícke portály, rezervačné a administračné systémy, dashboardy a interné nástroje prispôsobené tomu, ako váš tím pracuje.',
    },
    points: {
      en: ['From data model to interface', 'Roles, permissions, audit trail', 'Built to be extended later'],
      hu: ['Az adatmodelltől a felületig', 'Szerepkörök, jogosultságok, naplózás', 'Később is bővíthető felépítés'],
      sk: ['Od dátového modelu po rozhranie', 'Roly, oprávnenia, auditná stopa', 'Navrhnuté na neskoršie rozšírenie'],
    },
    projectId: 'reporting-system',
    labId: 'garage',
    articleSlug: 'from-excel-to-a-business-system',
  },
  {
    id: 'integrations',
    num: '03',
    title: { en: 'Integrations and modernising existing systems', hu: 'Integrációk és meglévő rendszerek modernizálása', sk: 'Integrácie a modernizácia existujúcich systémov' },
    situation: {
      en: 'The same data is typed into several systems by hand, or an old system holds back every change.',
      hu: 'Ugyanazt az adatot kézzel viszitek fel több rendszerbe, vagy egy régi rendszer minden változtatást lelassít.',
      sk: 'Rovnaké údaje ručne zadávate do viacerých systémov alebo starý systém brzdí každú zmenu.',
    },
    offer: {
      en: 'Connections between your CRM, ERP, webshop and invoicing, and step-by-step moves off legacy software while daily work goes on.',
      hu: 'Adatkapcsolat a CRM, az ERP, a webshop és a számlázó között, illetve régi szoftverek lépésenkénti kiváltása a napi munka mellett.',
      sk: 'Prepojenie CRM, ERP, e-shopu a fakturácie a postupný prechod zo starého softvéru popri bežnej prevádzke.',
    },
    points: {
      en: ['APIs, webhooks, data sync', 'Clear integration contracts', 'Gradual replacement, not a big bang'],
      hu: ['API, webhook, adatszinkron', 'Pontos integrációs szerződések', 'Fokozatos kiváltás egyszerre váltás helyett'],
      sk: ['API, webhooky, synchronizácia dát', 'Presné integračné kontrakty', 'Postupná náhrada namiesto veľkého skoku'],
    },
    projectId: 'bank-projects',
    articleSlug: 'how-to-connect-two-business-systems',
  },
];

export const serviceById = (id: ServiceId) => serviceGroups.find((s) => s.id === id)!;

/* ---------- demos and articles shown on the home page ---------- */

/** three demos a business visitor can try in a minute */
export const featuredLabIds = ['modernization', 'garage', 'landing'];
/** the demo collection is split for the two kinds of visitor */
export const businessLabIds = ['landing', 'modernization', 'garage', 'shirt', 'camera'];
export const developerLabIds = ['course', 'interview', 'cv'];

/** three real articles that answer questions clients ask before a project, one per service */
export const featuredArticleSlugs = [
  'why-my-website-brings-no-customers',
  'from-excel-to-a-business-system',
  'how-to-connect-two-business-systems',
];

/* ---------- article topics ---------- */

export type TopicId = 'websites' | 'software' | 'integration' | 'ai';

/** business topics lead to a service, the AI topic is for technical readers */
export const topicAudience: Record<TopicId, 'business' | 'tech'> = {
  websites: 'business',
  software: 'business',
  integration: 'business',
  ai: 'tech',
};

export const topicService: Record<TopicId, ServiceId> = {
  websites: 'websites',
  software: 'apps',
  integration: 'integrations',
  ai: 'integrations',
};

/** a demo that fits the topic, shown at the end of an article */
export const topicLab: Partial<Record<TopicId, string>> = {
  websites: 'modernization',
  software: 'garage',
};

/** a case study that fits the topic */
export const topicProject: Record<TopicId, string> = {
  websites: 'various-web-design',
  software: 'reporting-system',
  integration: 'bank-projects',
  ai: 'custom-solutions',
};

const TOPIC_OF: Record<string, TopicId> = {
  'does-a-business-need-a-website-2026': 'websites',
  'how-much-does-a-website-cost-2026': 'websites',
  'custom-website-vs-ready-made-platform': 'websites',
  'website-webshop-or-web-application': 'websites',
  'why-my-website-brings-no-customers': 'websites',
  'when-to-redesign-an-old-website': 'websites',
  'why-is-my-website-slow': 'websites',
  'why-a-mobile-friendly-website-matters': 'websites',
  'seo-or-google-ads': 'websites',
  'what-a-modern-website-can-do-2026': 'websites',
  'geo-and-aeo': 'websites',
  'ai-native-websites': 'websites',
  'from-excel-to-a-business-system': 'software',
  'how-much-does-custom-software-cost': 'software',
  'why-custom-software-costs-more': 'software',
  'when-to-build-a-customer-portal': 'software',
  'digital-transformation-for-smes': 'software',
  'which-workflows-to-automate': 'software',
  'cloud-or-own-server': 'software',
  'ai-for-business': 'software',
  'ai-chatbot-or-ai-assistant': 'software',
  'what-is-an-api': 'integration',
  'how-to-connect-two-business-systems': 'integration',
  'legacy-software-modernization': 'integration',
};

/** the topic group of an article; anything not listed (AI explainers, news) is the technical AI topic */
export const topicOf = (slug: string): TopicId => TOPIC_OF[slug] ?? 'ai';

export const TOPICS: TopicId[] = ['websites', 'software', 'integration', 'ai'];
