import { useI18n } from '.';
import type { Lang } from '../data/lang';
import type { TopicId, WorkStatus } from '../data/growth';
import type { Desk } from '../data/news';

/**
 * Copy for the client-facing parts of the site: hero, navigation, highlighted work,
 * services, demos, the article hub and the article endings, and the contact form.
 * Kept apart from the main dictionaries so these sections can be edited in one place.
 * Style: plain and concrete, no em dashes, no semicolons, no hype words.
 */
export interface GrowthCopy {
  hero: {
    eyebrow: string;
    title: [string, string];
    intro: string;
    primary: string;
    secondary: string;
    motto: string;
    available: string;
    years: string;
    projects: string;
  };
  nav: {
    services: string;
    work: string;
    articles: string;
    about: string;
    cta: string;
    ctaShort: string;
    featured: string;
    allCases: string;
    demosBusiness: string;
    demosDev: string;
    allDemos: string;
    websiteCheck: string;
    free: string;
    portfolio: string;
  };
  status: Record<WorkStatus, string>;
  work: {
    subtitle: string;
    title: string;
    intro: string;
    problem: string;
    role: string;
    solution: string;
    decision: string;
    outcome: string;
    open: string;
    others: string;
    illustration: string;
    ctaTitle: string;
    ctaText: string;
  };
  services: {
    subtitle: string;
    title: string;
    intro: string;
    situation: string;
    offer: string;
    proofWork: string;
    proofDemo: string;
    proofArticle: string;
    ask: string;
  };
  demos: {
    subtitle: string;
    title: string;
    intro: string;
    all: string;
    try: string;
    pageTitle: string;
    pageIntro: string;
    business: string;
    businessText: string;
    dev: string;
    devText: string;
    tools: string;
    toolsText: string;
    seoTitle: string;
    seoDescription: string;
  };
  articlesHome: {
    subtitle: string;
    title: string;
    intro: string;
    all: string;
    read: string;
  };
  topics: Record<TopicId, { name: string; short: string; desc: string }>;
  /** the news desks: short IT news briefs by field */
  desks: Record<Desk, { name: string; short: string; desc: string }>;
  /** the news front page */
  front: {
    tagline: string;
    frontPage: string;
    news: string;
    newsShort: string;
    latest: string;
    lead: string;
    allNews: string;
    more: string;
    archive: string;
    faq: string;
    faqText: string;
    authorTitle: string;
    portfolio: string;
    services: string;
    noNews: string;
    min: string;
    today: string;
    yesterday: string;
    /** the newest news at the top of the front page */
    topStories: string;
    /** the long-form articles block */
    analysis: string;
    analysisText: string;
    moreLatest: string;
  };
  audience: { business: string; tech: string };
  footer: {
    rubrics: string;
    portfolio: string;
    tools: string;
    industries: string;
    follow: string;
    editor: string;
  };
  hub: {
    intro: string;
    featured: string;
    latest: string;
    allTopics: string;
    topicsLabel: string;
    /** list pages: "Page 2 of 14" */
    pageOf: string;
    pages: string;
    newer: string;
    older: string;
    total: string;
    /** the search page */
    searchTitle: string;
    /** placeholder of the narrow search field in a side column */
    searchShort: string;
    searchIntro: string;
    searchCount: string;
    searchMore: string;
    searchLoading: string;
    searchEmpty: string;
    tag: string;
  };
  article: {
    by: string;
    role: string;
    /** side column and endings of an article page */
    moreIn: string;
    latestNews: string;
    authorBio: string;
    authorLink: string;
    answers: string;
    nextTitle: string;
    nextIntro: string;
    service: string;
    work: string;
    demo: string;
    askTitle: Record<TopicId, string>;
    askText: Record<TopicId, string>;
    askButton: string;
    alsoRead: string;
  };
  about: {
    methodTitle: string;
    steps: { title: string; text: string }[];
  };
  contact: {
    subtitle: string;
    title: string;
    intro: string;
    required: string;
    details: string;
    detailsHint: string;
    topic: string;
    removeTopic: string;
    sending: string;
    successTitle: string;
    errorTitle: string;
    direct: string;
    chat: string;
  };
}

const hu: GrowthCopy = {
  hero: {
    eyebrow: 'Mészáros Dávid · Full-stack fejlesztő',
    title: ['Weboldalak és üzleti alkalmazások,', 'a tervezéstől az élesítésig.'],
    intro:
      'Céges weboldalakat, ügyfélportálokat és egyedi belső rendszereket tervezek és fejlesztek. A felület és a háttérrendszer kialakítását is kézben tartom.',
    primary: 'Beszéljük át a projekted',
    secondary: 'Nézd meg a munkáimat',
    motto: 'Építs. Oldd meg. Fejleszd.',
    available: 'Új projektekre nyitott',
    years: 'év tapasztalat',
    projects: 'átadott projekt',
  },
  nav: {
    services: 'Szolgáltatások',
    work: 'Munkák',
    articles: 'Cikkek',
    about: 'Rólam',
    cta: 'Beszéljük át a projekted',
    ctaShort: 'Kapcsolat',
    featured: 'Kiemelt ügyfélmunkák',
    allCases: 'Minden esettanulmány',
    demosBusiness: 'Kipróbálható demók',
    demosDev: 'Fejlesztőknek',
    allDemos: 'Minden demó és eszköz',
    websiteCheck: 'Weboldal-ellenőrzés',
    free: 'Ingyenes',
    portfolio: 'Portfólió',
  },
  status: {
    client: 'Ügyfélmunka',
    clientSummary: 'Ügyfélmunkák összefoglalója',
    service: 'Szolgáltatási terület',
    own: 'Saját projekt',
    concept: 'Koncepció, kitalált márkával',
  },
  work: {
    subtitle: 'Ügyfélmunkák',
    title: 'Munkák',
    intro: 'Két projekt, ahol az üzleti cél, a saját felelősségem és a szakmai döntések is jól látszanak.',
    problem: 'Az ügyfél problémája',
    role: 'Szerepem',
    solution: 'A megoldás lényege',
    decision: 'Egy fontos döntés',
    outcome: 'Eredmény',
    open: 'Az esettanulmány elolvasása',
    others: 'További esettanulmányok',
    illustration: 'Szemléltető ábra, nem ügyfélképernyő',
    ctaTitle: 'Hasonló feladat előtt állsz?',
    ctaText: 'Írd le pár mondatban, mi a helyzet. Megírom, hogyan kezdenék neki.',
  },
  services: {
    subtitle: 'Miben segítek',
    title: 'Szolgáltatások',
    intro: 'Három irány, amelyekben a legtöbbet tudok hozzátenni egy cég működéséhez.',
    situation: 'Ha ez ismerős',
    offer: 'Amit építek',
    proofWork: 'Kapcsolódó munka',
    proofDemo: 'Kipróbálható demó',
    proofArticle: 'Olvass bele',
    ask: 'Ilyen projektem van',
  },
  demos: {
    subtitle: 'Kipróbálható',
    title: 'Demók',
    intro: 'Böngészőben futó, saját fejlesztésű demók. A márkák kitaláltak, a működés valódi.',
    all: 'Minden demó és eszköz',
    try: 'Kipróbálom',
    pageTitle: 'Demók és eszközök',
    pageIntro:
      'Itt minden kipróbálható, ami ezen az oldalon fut. Az első csoport üzleti weboldalakhoz és alkalmazásokhoz mutat példát, a második fejlesztőknek és álláskeresőknek szól.',
    business: 'Üzleti demók',
    businessText: 'Weboldal- és alkalmazásötletek kitalált márkákkal, működő interakciókkal.',
    dev: 'Fejlesztőknek',
    devText: 'Ingyenes eszközök tanuláshoz, interjúfelkészüléshez és önéletrajzíráshoz.',
    tools: 'Ingyenes eszközök cégeknek',
    toolsText: 'Gyors ellenőrzés és iparági példák a saját weboldalad átgondolásához.',
    seoTitle: 'Demók és ingyenes eszközök: weboldal-, 3D- és fejlesztői projektek | Mészáros Dávid',
    seoDescription:
      'Böngészőben kipróbálható demók: landing oldalak, előtte–utána weboldal-modernizálás, 3D konfigurátorok, valamint ingyenes fejlesztői kurzus, interjúgyakorló és önéletrajz-készítő.',
  },
  articlesHome: {
    subtitle: 'Gyakori kérdések cégvezetőktől',
    title: 'Cikkek',
    intro: 'Kérdések, amelyeket egy projekt előtt a legtöbben feltesznek, érthető válaszokkal.',
    all: 'Az összes cikk',
    read: 'Elolvasom',
  },
  topics: {
    websites: { name: 'Weboldal és láthatóság', short: 'Weboldal', desc: 'Költségek, sebesség, SEO és az, hogy miért hoz vagy nem hoz ügyfelet egy oldal.' },
    software: { name: 'Egyedi szoftver és digitalizálás', short: 'Szoftver', desc: 'Mikor éri meg saját rendszer, mennyibe kerül, és mit érdemes automatizálni.' },
    integration: { name: 'Integráció és modernizálás', short: 'Integráció', desc: 'Rendszerek összekötése, API-k és régi szoftverek fokozatos kiváltása.' },
    ai: { name: 'AI és technológia', short: 'AI', desc: 'Nyelvi modellek, ügynökök, RAG és MCP részletesebben, technikai olvasóknak.' },
  },
  desks: {
    gaming: { name: 'Gaming és modding', short: 'Gaming', desc: 'Játékok, játékipar, játékfejlesztés és rajongói modok.' },
    hardware: { name: 'Hardver és kütyük', short: 'Hardver', desc: 'Chipek, PC-alkatrészek, telefonok, mini PC-k és más eszközök.' },
    maker: { name: '3D nyomtatás és maker', short: '3D nyomtatás', desc: '3D-nyomtatás, elektronika és házi építésű projektek.' },
    security: { name: 'Biztonság és visszafejtés', short: 'Biztonság', desc: 'Támadások, sérülékenységek, adatszivárgások és hardver-visszafejtés.' },
    linux: { name: 'Linux és open source', short: 'Linux', desc: 'Kernel, disztribúciók, nyílt forrású programok és Linuxos játék.' },
    creative: { name: 'Kreatív eszközök', short: 'Kreatív', desc: 'Videóvágás, kamerák, 3D-grafika, VFX és hangtechnika.' },
  },
  front: {
    tagline: 'Hírek és elemzések weboldalakról, szoftverfejlesztésről és mesterséges intelligenciáról',
    frontPage: 'Címlap',
    news: 'Hírek',
    newsShort: 'Hír',
    latest: 'Legfrissebb',
    lead: 'Vezető cikk',
    allNews: 'Minden hír',
    more: 'További cikkek',
    archive: 'Archívum',
    faq: 'Gyakori kérdések egy projekt előtt',
    faqText: 'Cégvezetőknek, akik weboldalt, saját rendszert vagy integrációt terveznek.',
    authorTitle: 'A szerzőről',
    portfolio: 'Portfólió és munkák',
    services: 'Miben tudok segíteni',
    noNews: 'Az első hírek hamarosan érkeznek.',
    min: 'perc',
    today: 'ma',
    yesterday: 'tegnap',
    topStories: 'Vezető hírek',
    analysis: 'Elemzések és útmutatók',
    analysisText: 'Hosszabb írások weboldalakról, egyedi szoftverről, integrációról és AI-ról.',
    moreLatest: 'További hírek',
  },
  audience: { business: 'Cégvezetőknek', tech: 'Technikai olvasóknak' },
  footer: {
    rubrics: 'Rovatok',
    portfolio: 'Portfólió',
    tools: 'Ingyenes eszközök',
    industries: 'Iparágak',
    follow: 'Kövesd',
    editor: 'Írja és szerkeszti Mészáros Dávid, full-stack fejlesztő, Budapest.',
  },
  hub: {
    intro:
      'Gyakorlati írások weboldalakról, egyedi szoftverekről és rendszerintegrációról. Az első három téma cégvezetőknek szól, az AI-témák technikai mélységben haladnak.',
    featured: 'Kiemelt cikkek',
    latest: 'Friss cikkek',
    allTopics: 'Minden téma',
    topicsLabel: 'Témák',
    pageOf: '{page}. oldal / {pages}',
    pages: 'Oldalak',
    newer: 'Újabbak',
    older: 'Régebbiek',
    total: '{n} cikk',
    searchTitle: 'Keresés',
    searchShort: 'Keresés a hírek között',
    searchIntro: 'Keresés az összes cikk és hír címében, bevezetőjében és címkéiben.',
    searchCount: '{n} találat',
    searchMore: 'Továbbiak',
    searchLoading: 'A keresőindex betöltése…',
    searchEmpty: 'Írj be egy szót, például GPU, Linux vagy zsarolóvírus.',
    tag: 'Címke',
  },
  article: {
    by: 'Írta',
    role: 'Full-stack fejlesztő, Budapest',
    moreIn: 'Még a rovatból: {rubric}',
    latestNews: 'Legfrissebb hírek',
    authorBio:
      'Nyolc éve fejlesztek weboldalakat, üzleti alkalmazásokat és integrációkat cégeknek, bankoknak és közigazgatási szervezeteknek.',
    authorLink: 'Bemutatkozás',
    answers: 'Erre a kérdésre válaszol',
    nextTitle: 'Ha ez a téma most aktuális nálad',
    nextIntro: 'Így tudok segíteni a gyakorlatban.',
    service: 'Szolgáltatás',
    work: 'Esettanulmány',
    demo: 'Kipróbálható demó',
    askTitle: {
      websites: 'Átnézzem a weboldaladat?',
      software: 'Átgondoljuk, milyen rendszer kell nektek?',
      integration: 'Összekötnéd a rendszereidet?',
      ai: 'AI-t építenél a működésetekbe?',
    },
    askText: {
      websites: 'Küldd el a címét és pár mondatot arról, mit vársz tőle. Megírom, hol veszít látogatókat, és mit javítanék először.',
      software: 'Írd le röviden, hogyan dolgoztok most. Megírom, mi lenne a legkisebb hasznos első lépés.',
      integration: 'Írd le, mely rendszerek között jár kézzel az adat. Megírom, milyen megoldás jöhet szóba.',
      ai: 'Írd le, melyik folyamatban segítene. Megírom, hol van értelme, és hol nincs.',
    },
    askButton: 'Írok erről',
    alsoRead: 'Kapcsolódó olvasnivaló',
  },
  about: {
    methodTitle: 'Hogyan dolgozom',
    steps: [
      { title: 'Átbeszélés', text: 'Megértem, mit kell megoldania a rendszernek, és kik fogják használni.' },
      { title: 'Javaslat', text: 'Írásban kapsz tervet, ütemezést és költségkeretet, a kockázatokkal együtt.' },
      { title: 'Fejlesztés', text: 'Rövid szakaszokban dolgozom, és minden szakasz végén kipróbálható változatot mutatok.' },
      { title: 'Élesítés és támogatás', text: 'Élesítés, átadás, dokumentáció, és ha kell, hosszabb távú karbantartás.' },
    ],
  },
  contact: {
    subtitle: 'Kapcsolatfelvétel',
    title: 'Beszéljük át a projekted',
    intro: 'Elég pár mondat arról, mit szeretnél. Egy munkanapon belül válaszolok, és ha kell, egyeztetünk egy rövid hívást.',
    required: 'kötelező',
    details: 'További részletek',
    detailsHint: 'nem kötelező: típus, keret, határidő, telefonszám, cég',
    topic: 'Téma',
    removeTopic: 'Téma eltávolítása',
    sending: 'Küldés folyamatban…',
    successTitle: 'Köszönöm, megkaptam az üzenetedet.',
    errorTitle: 'Az üzenetet nem sikerült elküldeni.',
    direct: 'Inkább e-mailt írnál?',
    chat: 'Kérdésed van? Nyisd meg a chatet',
  },
};

const en: GrowthCopy = {
  hero: {
    eyebrow: 'David Mészáros · Full-stack developer',
    title: ['Websites and business applications,', 'from design to launch.'],
    intro:
      'I design and build company websites, customer portals and custom internal systems. I take care of both the interface and the system behind it.',
    primary: 'Let’s talk about your project',
    secondary: 'See my work',
    motto: 'Build. Solve. Improve.',
    available: 'Open to new projects',
    years: 'years of experience',
    projects: 'projects delivered',
  },
  nav: {
    services: 'Services',
    work: 'Work',
    articles: 'Articles',
    about: 'About',
    cta: 'Talk about your project',
    ctaShort: 'Contact',
    featured: 'Featured client work',
    allCases: 'All case studies',
    demosBusiness: 'Demos to try',
    demosDev: 'For developers',
    allDemos: 'All demos and tools',
    websiteCheck: 'Website check',
    free: 'Free',
    portfolio: 'Portfolio',
  },
  status: {
    client: 'Client work',
    clientSummary: 'Summary of client work',
    service: 'Service area',
    own: 'Own project',
    concept: 'Concept, made-up brand',
  },
  work: {
    subtitle: 'Client work',
    title: 'Work',
    intro: 'Two projects where the business goal, my responsibility and the technical decisions are easy to see.',
    problem: 'The client’s problem',
    role: 'My role',
    solution: 'The solution',
    decision: 'A key decision',
    outcome: 'Outcome',
    open: 'Read the case study',
    others: 'More case studies',
    illustration: 'Illustration, not a client screen',
    ctaTitle: 'Facing a similar task?',
    ctaText: 'Describe the situation in a few sentences. I will tell you how I would start.',
  },
  services: {
    subtitle: 'How I can help',
    title: 'Services',
    intro: 'Three directions where I can add the most to how a company works.',
    situation: 'If this sounds familiar',
    offer: 'What I build',
    proofWork: 'Related work',
    proofDemo: 'Demo to try',
    proofArticle: 'Read more',
    ask: 'I have a project like this',
  },
  demos: {
    subtitle: 'Try them',
    title: 'Demos',
    intro: 'Demos I built that run in your browser. The brands are made up, the features work.',
    all: 'All demos and tools',
    try: 'Try it',
    pageTitle: 'Demos and tools',
    pageIntro:
      'Everything that runs on this site, in one place. The first group shows ideas for business websites and apps, the second is for developers and job seekers.',
    business: 'Business demos',
    businessText: 'Website and app ideas with made-up brands and working interactions.',
    dev: 'For developers',
    devText: 'Free tools for learning, interview practice and writing a CV.',
    tools: 'Free tools for businesses',
    toolsText: 'A quick check and industry examples to help you think about your own site.',
    seoTitle: 'Demos and free tools: web, 3D and developer projects | David Mészáros',
    seoDescription:
      'Demos you can try in the browser: landing pages, before and after website redesigns, 3D configurators, plus a free developer course, interview practice and a CV maker.',
  },
  articlesHome: {
    subtitle: 'Questions business owners ask',
    title: 'Articles',
    intro: 'Questions most people ask before a project, with plain answers.',
    all: 'All articles',
    read: 'Read',
  },
  topics: {
    websites: { name: 'Websites and visibility', short: 'Websites', desc: 'Costs, speed, SEO and why a site does or does not bring clients.' },
    software: { name: 'Custom software and digitalisation', short: 'Software', desc: 'When your own system pays off, what it costs and what to automate.' },
    integration: { name: 'Integration and modernisation', short: 'Integration', desc: 'Connecting systems, APIs and replacing old software step by step.' },
    ai: { name: 'AI and technology', short: 'AI', desc: 'Language models, agents, RAG and MCP in more depth, for technical readers.' },
  },
  desks: {
    gaming: { name: 'Gaming and modding', short: 'Gaming', desc: 'Games, the games industry, game development and fan mods.' },
    hardware: { name: 'Hardware and gadgets', short: 'Hardware', desc: 'Chips, PC parts, phones, mini PCs and other devices.' },
    maker: { name: '3D printing and maker', short: '3D printing', desc: '3D printing, electronics and home-built projects.' },
    security: { name: 'Security and reverse engineering', short: 'Security', desc: 'Attacks, vulnerabilities, data breaches and hardware reverse engineering.' },
    linux: { name: 'Linux and open source', short: 'Linux', desc: 'The kernel, distributions, open-source software and gaming on Linux.' },
    creative: { name: 'Creative tools', short: 'Creative', desc: 'Video editing, cameras, 3D graphics, VFX and audio.' },
  },
  front: {
    tagline: 'News and analysis on websites, software development and artificial intelligence',
    frontPage: 'Front page',
    news: 'News',
    newsShort: 'News',
    latest: 'Latest',
    lead: 'Lead story',
    allNews: 'All news',
    more: 'More articles',
    archive: 'Archive',
    faq: 'Questions to ask before a project',
    faqText: 'For business owners planning a website, their own system or an integration.',
    authorTitle: 'About the author',
    portfolio: 'Portfolio and work',
    services: 'How I can help',
    noNews: 'The first news briefs are on their way.',
    min: 'min',
    today: 'today',
    yesterday: 'yesterday',
    topStories: 'Top stories',
    analysis: 'Analysis and guides',
    analysisText: 'Longer articles on websites, custom software, integration and AI.',
    moreLatest: 'More news',
  },
  audience: { business: 'For business owners', tech: 'For technical readers' },
  footer: {
    rubrics: 'Sections',
    portfolio: 'Portfolio',
    tools: 'Free tools',
    industries: 'Industries',
    follow: 'Follow',
    editor: 'Written and edited by David Mészáros, full-stack developer, Budapest.',
  },
  hub: {
    intro:
      'Practical writing about websites, custom software and system integration. The first three topics are for business owners, the AI topic goes into technical depth.',
    featured: 'Featured articles',
    latest: 'Latest articles',
    allTopics: 'All topics',
    topicsLabel: 'Topics',
    pageOf: 'Page {page} of {pages}',
    pages: 'Pages',
    newer: 'Newer',
    older: 'Older',
    total: '{n} articles',
    searchTitle: 'Search',
    searchShort: 'Search the news',
    searchIntro: 'Search every article and news brief by title, standfirst and tag.',
    searchCount: '{n} results',
    searchMore: 'Show more',
    searchLoading: 'Loading the search index…',
    searchEmpty: 'Type a word to search, for example GPU, Linux or ransomware.',
    tag: 'Tag',
  },
  article: {
    by: 'Written by',
    role: 'Full-stack developer, Budapest',
    moreIn: 'More in {rubric}',
    latestNews: 'Latest news',
    authorBio:
      'For eight years I have built websites, business applications and integrations for companies, banks and public-sector organisations.',
    authorLink: 'About me',
    answers: 'The question it answers',
    nextTitle: 'If this topic is on your desk right now',
    nextIntro: 'This is how I can help in practice.',
    service: 'Service',
    work: 'Case study',
    demo: 'Demo to try',
    askTitle: {
      websites: 'Want me to look at your website?',
      software: 'Shall we work out what system you need?',
      integration: 'Want to connect your systems?',
      ai: 'Thinking of using AI in your operations?',
    },
    askText: {
      websites: 'Send me the address and a few lines about what you expect from it. I will tell you where it loses visitors and what I would fix first.',
      software: 'Describe briefly how you work today. I will tell you what the smallest useful first step would be.',
      integration: 'Tell me which systems you copy data between by hand. I will tell you which approach could work.',
      ai: 'Tell me which process it should help with. I will tell you where it makes sense and where it does not.',
    },
    askButton: 'Write to me about this',
    alsoRead: 'Related reading',
  },
  about: {
    methodTitle: 'How I work',
    steps: [
      { title: 'Conversation', text: 'I learn what the system has to solve and who will use it.' },
      { title: 'Proposal', text: 'You get a written plan, schedule and budget, risks included.' },
      { title: 'Development', text: 'I work in short stages and show a version you can try at the end of each one.' },
      { title: 'Launch and support', text: 'Launch, handover, documentation and, if needed, long-term maintenance.' },
    ],
  },
  contact: {
    subtitle: 'Get in touch',
    title: 'Let’s talk about your project',
    intro: 'A few lines about what you need are enough. I reply within one working day and, if useful, we set up a short call.',
    required: 'required',
    details: 'More details',
    detailsHint: 'optional: type, budget, timeline, phone, company',
    topic: 'Topic',
    removeTopic: 'Remove topic',
    sending: 'Sending…',
    successTitle: 'Thank you, your message has arrived.',
    errorTitle: 'The message could not be sent.',
    direct: 'Prefer email?',
    chat: 'Have a question? Open the chat',
  },
};

const sk: GrowthCopy = {
  hero: {
    eyebrow: 'David Mészáros · Full-stack vývojár',
    title: ['Weby a biznis aplikácie,', 'od návrhu po spustenie.'],
    intro:
      'Navrhujem a vyvíjam firemné weby, zákaznícke portály a interné systémy na mieru. Mám pod kontrolou rozhranie aj systém, ktorý za ním beží.',
    primary: 'Poďme prebrať váš projekt',
    secondary: 'Pozrite si moju prácu',
    motto: 'Tvoriť. Riešiť. Zlepšovať.',
    available: 'Otvorený novým projektom',
    years: 'rokov skúseností',
    projects: 'odovzdaných projektov',
  },
  nav: {
    services: 'Služby',
    work: 'Práca',
    articles: 'Články',
    about: 'O mne',
    cta: 'Poďme prebrať projekt',
    ctaShort: 'Kontakt',
    featured: 'Vybrané klientske projekty',
    allCases: 'Všetky prípadové štúdie',
    demosBusiness: 'Ukážky na vyskúšanie',
    demosDev: 'Pre vývojárov',
    allDemos: 'Všetky ukážky a nástroje',
    websiteCheck: 'Kontrola webu',
    free: 'Zadarmo',
    portfolio: 'Portfólio',
  },
  status: {
    client: 'Klientsky projekt',
    clientSummary: 'Prehľad klientskych projektov',
    service: 'Oblasť služieb',
    own: 'Vlastný projekt',
    concept: 'Koncept s vymyslenou značkou',
  },
  work: {
    subtitle: 'Klientske projekty',
    title: 'Práca',
    intro: 'Dva projekty, na ktorých dobre vidno biznisový cieľ, moju zodpovednosť aj technické rozhodnutia.',
    problem: 'Problém klienta',
    role: 'Moja rola',
    solution: 'Riešenie',
    decision: 'Dôležité rozhodnutie',
    outcome: 'Výsledok',
    open: 'Prečítať prípadovú štúdiu',
    others: 'Ďalšie prípadové štúdie',
    illustration: 'Ilustračná schéma, nie obrazovka klienta',
    ctaTitle: 'Stojíte pred podobnou úlohou?',
    ctaText: 'Opíšte situáciu v pár vetách. Napíšem vám, ako by som začal.',
  },
  services: {
    subtitle: 'S čím pomôžem',
    title: 'Služby',
    intro: 'Tri smery, v ktorých môžem firme pomôcť najviac.',
    situation: 'Ak to poznáte',
    offer: 'Čo postavím',
    proofWork: 'Súvisiaca práca',
    proofDemo: 'Ukážka na vyskúšanie',
    proofArticle: 'Prečítajte si',
    ask: 'Mám takýto projekt',
  },
  demos: {
    subtitle: 'Na vyskúšanie',
    title: 'Ukážky',
    intro: 'Ukážky, ktoré som vyvinul a ktoré bežia v prehliadači. Značky sú vymyslené, funkcie fungujú.',
    all: 'Všetky ukážky a nástroje',
    try: 'Vyskúšať',
    pageTitle: 'Ukážky a nástroje',
    pageIntro:
      'Všetko, čo beží na tomto webe, na jednom mieste. Prvá skupina ukazuje nápady pre firemné weby a aplikácie, druhá je pre vývojárov a uchádzačov o prácu.',
    business: 'Biznis ukážky',
    businessText: 'Nápady na weby a aplikácie s vymyslenými značkami a funkčnými interakciami.',
    dev: 'Pre vývojárov',
    devText: 'Bezplatné nástroje na učenie, prípravu na pohovor a písanie životopisu.',
    tools: 'Bezplatné nástroje pre firmy',
    toolsText: 'Rýchla kontrola a príklady z odvetví, ktoré pomôžu premyslieť váš vlastný web.',
    seoTitle: 'Ukážky a bezplatné nástroje: webové, 3D a vývojárske projekty | David Mészáros',
    seoDescription:
      'Ukážky na vyskúšanie v prehliadači: landing pages, redizajn webov pred a po, 3D konfigurátory, k tomu bezplatný kurz pre vývojárov, tréning pohovorov a tvorca životopisu.',
  },
  articlesHome: {
    subtitle: 'Otázky, ktoré kladú majitelia firiem',
    title: 'Články',
    intro: 'Otázky, ktoré si väčšina ľudí kladie pred projektom, a zrozumiteľné odpovede.',
    all: 'Všetky články',
    read: 'Prečítať',
  },
  topics: {
    websites: { name: 'Web a viditeľnosť', short: 'Weby', desc: 'Náklady, rýchlosť, SEO a prečo web prináša alebo neprináša klientov.' },
    software: { name: 'Softvér na mieru a digitalizácia', short: 'Softvér', desc: 'Kedy sa oplatí vlastný systém, koľko stojí a čo automatizovať.' },
    integration: { name: 'Integrácia a modernizácia', short: 'Integrácia', desc: 'Prepájanie systémov, API a postupná náhrada starého softvéru.' },
    ai: { name: 'AI a technológie', short: 'AI', desc: 'Jazykové modely, agenti, RAG a MCP podrobnejšie, pre technických čitateľov.' },
  },
  desks: {
    gaming: { name: 'Gaming a modding', short: 'Gaming', desc: 'Hry, herný priemysel, vývoj hier a fanúšikovské módy.' },
    hardware: { name: 'Hardvér a gadgety', short: 'Hardvér', desc: 'Čipy, PC komponenty, telefóny, mini PC a ďalšie zariadenia.' },
    maker: { name: '3D tlač a maker', short: '3D tlač', desc: '3D tlač, elektronika a projekty postavené doma.' },
    security: { name: 'Bezpečnosť a reverzné inžinierstvo', short: 'Bezpečnosť', desc: 'Útoky, zraniteľnosti, úniky dát a spätná analýza hardvéru.' },
    linux: { name: 'Linux a open source', short: 'Linux', desc: 'Jadro, distribúcie, open-source softvér a hranie na Linuxe.' },
    creative: { name: 'Kreatívne nástroje', short: 'Kreatívne', desc: 'Strih videa, kamery, 3D grafika, VFX a zvuk.' },
  },
  front: {
    tagline: 'Správy a analýzy o weboch, vývoji softvéru a umelej inteligencii',
    frontPage: 'Titulná strana',
    news: 'Správy',
    newsShort: 'Správa',
    latest: 'Najnovšie',
    lead: 'Hlavný článok',
    allNews: 'Všetky správy',
    more: 'Ďalšie články',
    archive: 'Archív',
    faq: 'Otázky pred začiatkom projektu',
    faqText: 'Pre majiteľov firiem, ktorí plánujú web, vlastný systém alebo integráciu.',
    authorTitle: 'O autorovi',
    portfolio: 'Portfólio a práca',
    services: 'S čím vám pomôžem',
    noNews: 'Prvé správy sú na ceste.',
    min: 'min',
    today: 'dnes',
    yesterday: 'včera',
    topStories: 'Hlavné správy',
    analysis: 'Analýzy a návody',
    analysisText: 'Dlhšie články o weboch, softvéri na mieru, integrácii a AI.',
    moreLatest: 'Ďalšie správy',
  },
  audience: { business: 'Pre majiteľov firiem', tech: 'Pre technických čitateľov' },
  footer: {
    rubrics: 'Rubriky',
    portfolio: 'Portfólio',
    tools: 'Nástroje zadarmo',
    industries: 'Odvetvia',
    follow: 'Sledujte',
    editor: 'Píše a redaguje David Mészáros, full-stack vývojár, Budapešť.',
  },
  hub: {
    intro:
      'Praktické texty o weboch, softvéri na mieru a integrácii systémov. Prvé tri témy sú pre majiteľov firiem, téma AI ide do technickej hĺbky.',
    featured: 'Vybrané články',
    latest: 'Najnovšie články',
    allTopics: 'Všetky témy',
    topicsLabel: 'Témy',
    pageOf: 'Strana {page} z {pages}',
    pages: 'Strany',
    newer: 'Novšie',
    older: 'Staršie',
    total: '{n} článkov',
    searchTitle: 'Hľadať',
    searchShort: 'Hľadať v správach',
    searchIntro: 'Hľadanie vo všetkých článkoch a správach podľa nadpisu, úvodu a štítkov.',
    searchCount: '{n} výsledkov',
    searchMore: 'Zobraziť ďalšie',
    searchLoading: 'Načítavam vyhľadávací index…',
    searchEmpty: 'Napíšte slovo, napríklad GPU, Linux alebo ransomvér.',
    tag: 'Štítok',
  },
  article: {
    by: 'Autor',
    role: 'Full-stack vývojár, Budapešť',
    moreIn: 'Ďalšie z rubriky {rubric}',
    latestNews: 'Najnovšie správy',
    authorBio:
      'Osem rokov vyvíjam weby, biznis aplikácie a integrácie pre firmy, banky a organizácie verejnej správy.',
    authorLink: 'O mne',
    answers: 'Na akú otázku odpovedá',
    nextTitle: 'Ak je táto téma u vás práve aktuálna',
    nextIntro: 'Takto vám viem pomôcť v praxi.',
    service: 'Služba',
    work: 'Prípadová štúdia',
    demo: 'Ukážka na vyskúšanie',
    askTitle: {
      websites: 'Mám sa pozrieť na váš web?',
      software: 'Premyslíme, aký systém potrebujete?',
      integration: 'Chcete prepojiť svoje systémy?',
      ai: 'Uvažujete o AI vo vašej prevádzke?',
    },
    askText: {
      websites: 'Pošlite mi adresu a pár viet o tom, čo od webu čakáte. Napíšem vám, kde stráca návštevníkov a čo by som opravil najskôr.',
      software: 'Stručne opíšte, ako dnes pracujete. Napíšem vám, aký by bol najmenší užitočný prvý krok.',
      integration: 'Napíšte, medzi ktorými systémami prenášate dáta ručne. Napíšem vám, aké riešenie prichádza do úvahy.',
      ai: 'Napíšte, s ktorým procesom by mala pomôcť. Napíšem vám, kde to dáva zmysel a kde nie.',
    },
    askButton: 'Napísať o tejto téme',
    alsoRead: 'Súvisiace čítanie',
  },
  about: {
    methodTitle: 'Ako pracujem',
    steps: [
      { title: 'Rozhovor', text: 'Zistím, čo má systém riešiť a kto ho bude používať.' },
      { title: 'Návrh', text: 'Dostanete písomný plán, harmonogram a rozpočet aj s rizikami.' },
      { title: 'Vývoj', text: 'Pracujem v krátkych etapách a na konci každej ukážem verziu na vyskúšanie.' },
      { title: 'Spustenie a podpora', text: 'Spustenie, odovzdanie, dokumentácia a podľa potreby dlhodobá údržba.' },
    ],
  },
  contact: {
    subtitle: 'Kontakt',
    title: 'Poďme prebrať váš projekt',
    intro: 'Stačí pár viet o tom, čo potrebujete. Odpoviem do jedného pracovného dňa a ak to pomôže, dohodneme si krátky hovor.',
    required: 'povinné',
    details: 'Ďalšie podrobnosti',
    detailsHint: 'nepovinné: typ, rozpočet, termín, telefón, firma',
    topic: 'Téma',
    removeTopic: 'Odstrániť tému',
    sending: 'Odosielam…',
    successTitle: 'Ďakujem, vaša správa prišla.',
    errorTitle: 'Správu sa nepodarilo odoslať.',
    direct: 'Radšej e-mail?',
    chat: 'Máte otázku? Otvorte chat',
  },
};

export const GROWTH: Record<Lang, GrowthCopy> = { en, hu, sk };

export function useGrowth(): GrowthCopy {
  const { lang } = useI18n();
  return GROWTH[lang];
}
