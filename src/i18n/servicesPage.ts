import { useI18n } from '.';
import type { Lang } from '../data/lang';

/**
 * Copy of the services page (/services/): the four services, how the work goes,
 * what every project includes, and the demos to try. The site speaks as a brand
 * ("we"), never as a person: no names, photos or email addresses.
 * Style: plain and concrete, no em dashes, no semicolons, no hype words.
 */
export type ServiceId = 'website' | 'webapp' | 'mobile' | 'brand';

export interface ServiceCopy {
  id: ServiceId;
  title: string;
  /** one sentence: what it is */
  summary: string;
  /** who it is for */
  forWho: string;
  /** what you get */
  points: string[];
  /** the contact form's project type it preselects */
  type: string;
}

export interface ServicesPageCopy {
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  title: string;
  intro: string;
  primary: string;
  secondary: string;
  glance: string;
  /** the services box beside the news */
  boxText: string;
  boxAll: string;
  listTitle: string;
  listKicker: string;
  forWho: string;
  includes: string;
  ask: string;
  services: ServiceCopy[];
  processKicker: string;
  processTitle: string;
  processIntro: string;
  steps: { title: string; text: string }[];
  alwaysTitle: string;
  always: { title: string; text: string }[];
  demosKicker: string;
  demosTitle: string;
  demosIntro: string;
  demosAll: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

const hu: ServicesPageCopy = {
  seoTitle: 'Szolgáltatások: weboldal, webalkalmazás, mobilalkalmazás, arculattervezés | SoftwareDevelopment.hu',
  seoDescription:
    'Weboldal, webshop, webalkalmazás, iOS és Android mobilalkalmazás és arculattervezés cégeknek. Írásos terv és árajánlat, rövid szakaszok, kipróbálható verziók.',
  kicker: 'Szolgáltatások',
  title: 'Weboldal, webalkalmazás, mobilalkalmazás és arculat egy helyről',
  intro:
    'Megtervezzük és elkészítjük, amire a cégednek szüksége van: a logótól és az arculattól a weboldalon át a napi munkát segítő alkalmazásig. A design és a fejlesztés ugyanabban a kézben van, ezért ami a tervben szerepel, az el is készül.',
  primary: 'Ajánlatot kérek',
  secondary: 'Így dolgozunk',
  glance: 'Amivel foglalkozunk',
  boxText: 'A hírek mellett weboldalakat, alkalmazásokat és arculatot is készítünk cégeknek.',
  boxAll: 'Összes szolgáltatás',
  listTitle: 'Mit készítünk',
  listKicker: 'Négy szolgáltatás',
  forWho: 'Kinek szól',
  includes: 'Mit kapsz',
  ask: 'Erről kérek ajánlatot',
  services: [
    {
      id: 'website',
      title: 'Weboldal',
      summary: 'Céges weboldal, landing oldal vagy webshop, amely gyorsan betölt, mobilon is jól használható, és megtalálják a keresőkben.',
      forWho: 'Vállalkozásoknak, amelyeknek most készül az első oldaluk, vagy a régi már nem hoz érdeklődőt.',
      points: [
        'Saját tervezésű oldal, nem sablon',
        'Mobilra tervezve, gyors betöltéssel',
        'Technikai SEO és mérhető érdeklődések',
        'Tartalomkezelő, ha magad szerkesztenéd',
        'Webshop fizetéssel és szállítással',
      ],
      type: 'Weboldal',
    },
    {
      id: 'webapp',
      title: 'Webalkalmazás',
      summary: 'Ügyfélportál, foglalási rendszer, admin felület vagy belső eszköz, amely a böngészőben fut, és kiváltja a táblázatokat meg a kézi adatmásolást.',
      forWho: 'Cégeknek, amelyek kinőtték az Excelt, vagy a meglévő rendszereiket szeretnék összekötni.',
      points: [
        'A munkafolyamat feltérképezése a fejlesztés előtt',
        'Jogosultságok, űrlapok, táblázatok, riportok',
        'Összekötés számlázóval, CRM-mel, ERP-vel',
        'Biztonságos tárhely és mentések',
        'Továbbfejlesztés és karbantartás',
      ],
      type: 'Webalkalmazás',
    },
    {
      id: 'mobile',
      title: 'Mobilalkalmazás',
      summary: 'iOS és Android alkalmazás egy közös kódbázisból, a mögé tartozó szerverrel és admin felülettel együtt.',
      forWho: 'Cégeknek, akiknek az ügyfelei vagy a kollégái telefonról intéznék, amit ma papíron vagy telefonon.',
      points: [
        'iOS és Android egy közös kódbázisból',
        'Push értesítések, offline működés, kamera, térkép',
        'Szerver és admin felület az app mögé',
        'Megjelenés az App Store-ban és a Google Playen',
        'Frissítések az új telefonos rendszerekhez',
      ],
      type: 'Mobilalkalmazás',
    },
    {
      id: 'brand',
      title: 'Arculattervezés',
      summary: 'Logó, színek, betűk és a használatuk szabályai, hogy a céged a weboldalon, a közösségi médiában és nyomtatásban is felismerhető legyen.',
      forWho: 'Induló cégeknek, és azoknak, akiknek a mostani megjelenése már nem illik ahhoz, ahol tartanak.',
      points: [
        'Logó több változatban, kicsi és nagy méretre',
        'Színpaletta és betűtípusok',
        'Arculati kézikönyv a használat szabályaival',
        'Névjegy, levélpapír, közösségi média sablonok',
        'Webes elemkészlet, ha weboldal is készül',
      ],
      type: 'Arculattervezés',
    },
  ],
  processKicker: 'Folyamat',
  processTitle: 'Így dolgozunk',
  processIntro: 'Minden munka ugyanígy indul, a méretétől függetlenül. Az első egyeztetés ingyenes.',
  steps: [
    { title: 'Egyeztetés', text: 'Megismerjük, mit kell megoldani, kinek készül, és mi számít sikernek.' },
    { title: 'Ajánlat', text: 'Írásos tervet kapsz ütemezéssel és árral. A kockázatokat is leírjuk.' },
    { title: 'Tervezés és fejlesztés', text: 'Rövid szakaszokban haladunk, és mindegyik végén kipróbálható verziót mutatunk.' },
    { title: 'Indulás és támogatás', text: 'Élesítés, átadás és dokumentáció. Ha kell, utána is gondozzuk.' },
  ],
  alwaysTitle: 'Minden munkában benne van',
  always: [
    { title: 'Egy kézben', text: 'A design és a fejlesztés nem válik el egymástól, nincs elveszett részlet az átadásnál.' },
    { title: 'Átlátható ár', text: 'Az ajánlatban szereplő ár nem nő menet közben szó nélkül.' },
    { title: 'A tiéd marad', text: 'A domain, a tárhely és a fiókok a te nevedre szólnak.' },
    { title: 'Válasz egy munkanapon belül', text: 'Az üzenetekre egy munkanapon belül válaszolunk.' },
  ],
  demosKicker: 'Kipróbálható példák',
  demosTitle: 'Nézd meg működés közben',
  demosIntro: 'Ezek a bemutatók az oldalon futnak. A márkák kitaláltak, a funkciók működnek.',
  demosAll: 'Összes demó és eszköz',
  ctaTitle: 'Van egy ötleted vagy egy elakadt projekted?',
  ctaText: 'Írd le pár mondatban az űrlapon. Egy munkanapon belül válaszolunk, és megírjuk, hogyan kezdenénk.',
  ctaButton: 'Írj nekünk',
};

const en: ServicesPageCopy = {
  seoTitle: 'Services: websites, web apps, mobile apps and brand identity | SoftwareDevelopment.hu',
  seoDescription:
    'Websites, webshops, web applications, iOS and Android apps and brand identity design for companies. A written plan and quote, short stages, versions you can try.',
  kicker: 'Services',
  title: 'Websites, web apps, mobile apps and brand identity in one place',
  intro:
    'We design and build what your company needs: from the logo and identity to the website and the apps your team uses every day. Design and development stay in the same hands, so what is in the plan is what gets built.',
  primary: 'Request a quote',
  secondary: 'How we work',
  glance: 'What we do',
  boxText: 'Besides the news, we build websites, apps and brand identities for companies.',
  boxAll: 'All services',
  listTitle: 'What we build',
  listKicker: 'Four services',
  forWho: 'Who it is for',
  includes: 'What you get',
  ask: 'Request a quote for this',
  services: [
    {
      id: 'website',
      title: 'Website',
      summary: 'A company website, landing page or webshop that loads fast, works well on phones and can be found in search.',
      forWho: 'Businesses getting their first site, or whose current site no longer brings enquiries.',
      points: [
        'Designed for you, not a template',
        'Mobile-first and fast to load',
        'Technical SEO and enquiries you can measure',
        'A content editor if you want to update it yourself',
        'Webshops with payment and shipping',
      ],
      type: 'Website',
    },
    {
      id: 'webapp',
      title: 'Web application',
      summary: 'A customer portal, booking system, admin panel or internal tool that runs in the browser and replaces spreadsheets and copying data by hand.',
      forWho: 'Companies that have outgrown Excel, or want their existing systems to talk to each other.',
      points: [
        'The workflow mapped before any code is written',
        'Permissions, forms, tables and reports',
        'Connections to invoicing, CRM and ERP',
        'Secure hosting and backups',
        'Further development and maintenance',
      ],
      type: 'Web app',
    },
    {
      id: 'mobile',
      title: 'Mobile app',
      summary: 'An iOS and Android app from one shared code base, together with the server and admin panel behind it.',
      forWho: 'Companies whose customers or staff would rather do on a phone what they now do on paper or by calling.',
      points: [
        'iOS and Android from one code base',
        'Push notifications, offline use, camera, maps',
        'The server and admin panel behind the app',
        'Publishing on the App Store and Google Play',
        'Updates for new phone operating systems',
      ],
      type: 'Mobile app',
    },
    {
      id: 'brand',
      title: 'Brand identity',
      summary: 'Logo, colours, type and the rules for using them, so your company is recognisable on the web, on social media and in print.',
      forWho: 'New companies, and companies whose look no longer fits where they are now.',
      points: [
        'A logo in several versions, for small and large sizes',
        'Colour palette and typefaces',
        'A brand guide with the rules of use',
        'Business cards, letterhead, social media templates',
        'A web component kit if a website is also planned',
      ],
      type: 'Brand identity',
    },
  ],
  processKicker: 'Process',
  processTitle: 'How we work',
  processIntro: 'Every project starts the same way, whatever its size. The first consultation is free.',
  steps: [
    { title: 'Conversation', text: 'We learn what has to be solved, who it is for and what success looks like.' },
    { title: 'Proposal', text: 'You get a written plan with a schedule and a price. The risks are written down too.' },
    { title: 'Design and build', text: 'We work in short stages and show a version you can try at the end of each one.' },
    { title: 'Launch and support', text: 'Launch, handover and documentation. Ongoing care if you need it.' },
  ],
  alwaysTitle: 'Included in every project',
  always: [
    { title: 'One team', text: 'Design and development are not split, so no detail gets lost in a handover.' },
    { title: 'A clear price', text: 'The price in the proposal does not grow along the way without a word.' },
    { title: 'It stays yours', text: 'The domain, hosting and accounts are in your name.' },
    { title: 'A reply within a working day', text: 'We answer messages within one working day.' },
  ],
  demosKicker: 'Demos to try',
  demosTitle: 'See it working',
  demosIntro: 'These demos run on this site. The brands are made up, the features work.',
  demosAll: 'All demos and tools',
  ctaTitle: 'Have an idea or a stalled project?',
  ctaText: 'Describe it in a few sentences on the form. We reply within one working day and tell you how we would start.',
  ctaButton: 'Write to us',
};

const sk: ServicesPageCopy = {
  seoTitle: 'Služby: weby, webové aplikácie, mobilné aplikácie a vizuálna identita | SoftwareDevelopment.hu',
  seoDescription:
    'Weby, e-shopy, webové aplikácie, aplikácie pre iOS a Android a návrh vizuálnej identity pre firmy. Písomný plán a cenová ponuka, krátke etapy, verzie na vyskúšanie.',
  kicker: 'Služby',
  title: 'Weby, webové aplikácie, mobilné aplikácie a vizuálna identita z jedného miesta',
  intro:
    'Navrhneme a postavíme to, čo vaša firma potrebuje: od loga a vizuálnej identity cez web až po aplikácie, s ktorými váš tím pracuje každý deň. Dizajn aj vývoj sú v rovnakých rukách, takže čo je v pláne, to sa aj postaví.',
  primary: 'Chcem cenovú ponuku',
  secondary: 'Ako pracujeme',
  glance: 'Čomu sa venujeme',
  boxText: 'Okrem správ robíme pre firmy weby, aplikácie a vizuálnu identitu.',
  boxAll: 'Všetky služby',
  listTitle: 'Čo robíme',
  listKicker: 'Štyri služby',
  forWho: 'Pre koho',
  includes: 'Čo dostanete',
  ask: 'Chcem ponuku na toto',
  services: [
    {
      id: 'website',
      title: 'Web',
      summary: 'Firemný web, landing page alebo e-shop, ktorý sa rýchlo načíta, dobre sa používa na mobile a dá sa nájsť vo vyhľadávačoch.',
      forWho: 'Firmám, ktoré robia prvý web, alebo ich súčasný web už neprináša dopyty.',
      points: [
        'Navrhnutý pre vás, nie šablóna',
        'Najprv pre mobil, s rýchlym načítaním',
        'Technické SEO a merateľné dopyty',
        'Redakčný systém, ak ho chcete upravovať sami',
        'E-shopy s platbou a dopravou',
      ],
      type: 'Web',
    },
    {
      id: 'webapp',
      title: 'Webová aplikácia',
      summary: 'Zákaznícky portál, rezervačný systém, administrácia alebo interný nástroj, ktorý beží v prehliadači a nahradí tabuľky a ručné prepisovanie údajov.',
      forWho: 'Firmám, ktoré prerástli Excel, alebo chcú prepojiť systémy, ktoré už majú.',
      points: [
        'Pracovný postup zmapovaný ešte pred vývojom',
        'Oprávnenia, formuláre, tabuľky a reporty',
        'Prepojenie s fakturáciou, CRM a ERP',
        'Bezpečný hosting a zálohy',
        'Ďalší vývoj a údržba',
      ],
      type: 'Webová aplikácia',
    },
    {
      id: 'mobile',
      title: 'Mobilná aplikácia',
      summary: 'Aplikácia pre iOS a Android z jedného spoločného kódu, spolu so serverom a administráciou, ktoré k nej patria.',
      forWho: 'Firmám, ktorých zákazníci alebo zamestnanci by radšej v telefóne vybavili to, čo dnes riešia na papieri alebo telefonátom.',
      points: [
        'iOS aj Android z jedného kódu',
        'Notifikácie, práca offline, fotoaparát, mapy',
        'Server a administrácia za aplikáciou',
        'Zverejnenie v App Store a na Google Play',
        'Aktualizácie pre nové verzie systémov',
      ],
      type: 'Mobilná aplikácia',
    },
    {
      id: 'brand',
      title: 'Vizuálna identita',
      summary: 'Logo, farby, písmo a pravidlá ich použitia, aby bola vaša firma rozpoznateľná na webe, na sociálnych sieťach aj v tlači.',
      forWho: 'Novým firmám a tým, ktorým súčasný vzhľad už nezodpovedá tomu, kde sú dnes.',
      points: [
        'Logo vo viacerých verziách, pre malé aj veľké rozmery',
        'Farebná paleta a písma',
        'Dizajn manuál s pravidlami použitia',
        'Vizitky, hlavičkový papier, šablóny pre sociálne siete',
        'Sada webových prvkov, ak vzniká aj web',
      ],
      type: 'Vizuálna identita',
    },
  ],
  processKicker: 'Postup',
  processTitle: 'Ako pracujeme',
  processIntro: 'Každý projekt sa začína rovnako, bez ohľadu na veľkosť. Prvá konzultácia je zadarmo.',
  steps: [
    { title: 'Rozhovor', text: 'Zistíme, čo treba vyriešiť, pre koho to je a čo bude znamenať úspech.' },
    { title: 'Ponuka', text: 'Dostanete písomný plán s harmonogramom a cenou. Spíšeme aj riziká.' },
    { title: 'Návrh a vývoj', text: 'Pracujeme v krátkych etapách a na konci každej ukážeme verziu, ktorú si môžete vyskúšať.' },
    { title: 'Spustenie a podpora', text: 'Spustenie, odovzdanie a dokumentácia. Ak treba, staráme sa o to aj potom.' },
  ],
  alwaysTitle: 'Súčasť každého projektu',
  always: [
    { title: 'Jeden tím', text: 'Dizajn a vývoj sa nedelia, takže sa pri odovzdávaní nič nestratí.' },
    { title: 'Jasná cena', text: 'Cena z ponuky počas práce bez slova nerastie.' },
    { title: 'Zostáva vaše', text: 'Doména, hosting aj účty sú na vaše meno.' },
    { title: 'Odpoveď do jedného pracovného dňa', text: 'Na správy odpovedáme do jedného pracovného dňa.' },
  ],
  demosKicker: 'Ukážky na vyskúšanie',
  demosTitle: 'Pozrite si to v praxi',
  demosIntro: 'Tieto ukážky bežia priamo na tomto webe. Značky sú vymyslené, funkcie fungujú.',
  demosAll: 'Všetky ukážky a nástroje',
  ctaTitle: 'Máte nápad alebo projekt, ktorý uviazol?',
  ctaText: 'Opíšte ho v pár vetách vo formulári. Odpovieme do jedného pracovného dňa a napíšeme, ako by sme začali.',
  ctaButton: 'Napíšte nám',
};

export const SERVICES_PAGE: Record<Lang, ServicesPageCopy> = { en, hu, sk };

export function useServicesCopy() {
  return SERVICES_PAGE[useI18n().lang];
}
