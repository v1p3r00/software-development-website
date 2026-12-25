import type { L10n } from './projects';

/**
 * Interactive projects that live on this site (as opposed to the client case studies).
 * Each one is listed in the home-page section and in the "Projects" menu.
 */
export interface Lab {
  id: string;
  num: string;
  /** a few letters for the badge */
  short: string;
  /** site path without the language prefix */
  path: string;
  title: L10n;
  desc: L10n;
  /** call to action on the card */
  cta: L10n;
  /** one short line under the title in the site header */
  tagline: L10n;
  tags: string[];
}

export const labs: Lab[] = [
  {
    id: 'landing',
    tagline: { en: 'Ten landing pages, each shown full screen', hu: 'Tíz landing oldal, teljes képernyőn', sk: 'Desať landing pages, každá na celú obrazovku' },
    num: '01',
    short: 'LP',
    path: '/landing-pages/',
    title: { en: 'Landing pages', hu: 'Bemutató oldalak', sk: 'Landing pages' },
    desc: {
      en: 'Visitors decide within seconds whether a business looks worth their time. These ten landing pages show how we approach web design: each one has its own visual direction and motion, and its interactive parts do a business job, such as taking a booking, calculating a price or configuring a product.\n\nEach concept opens as a full-screen, standalone website. Open the one closest to your business and picture the same approach for your own brand.',
      hu: 'A látogatók néhány másodperc alatt eldöntik, hogy egy vállalkozás megéri-e az idejüket. Ez a tíz landing oldal azt mutatja meg, hogyan dolgozunk webdesignnal: mindegyiknek saját vizuális világa és mozgása van, az interaktív részek pedig üzleti feladatot látnak el, például foglalást vesznek fel, árat számolnak vagy terméket konfigurálnak.\n\nMindegyik oldal teljes képernyős, önálló weboldalként nyílik meg. Nyisd meg azt, amelyik a legközelebb áll a vállalkozásodhoz, és képzeld el ugyanezt a saját márkáddal.',
      sk: 'Návštevníci sa za pár sekúnd rozhodnú, či im firma stojí za čas. Týchto desať landing pages ukazuje, ako pristupujeme k webdizajnu: každá má vlastný vizuálny smer a pohyb a jej interaktívne časti plnia obchodnú úlohu, napríklad prijmú rezerváciu, vypočítajú cenu alebo nakonfigurujú produkt.\n\nKaždý koncept sa otvorí ako samostatný web na celú obrazovku. Otvorte ten, ktorý má najbližšie k vášmu podnikaniu, a predstavte si rovnaký prístup pre vašu značku.',
    },
    cta: { en: 'See the landing pages', hu: 'Nézd meg a bemutató oldalakat', sk: 'Pozrite si landing pages' },
    tags: ['Landing page', 'Conversion', 'Premium design'],
  },
  {
    id: 'modernization',
    tagline: { en: 'Dated small-business sites vs. their redesigns', hu: 'Elavult kisvállalkozói oldalak és újratervezésük', sk: 'Zastarané weby malých firiem a ich redizajn' },
    num: '02',
    short: 'UX',
    path: '/modernization/',
    title: { en: 'Website modernization', hu: 'Weboldal-modernizálás', sk: 'Modernizácia webu' },
    desc: {
      en: 'A confectionery, a law firm and a webshop: dated small-business websites and their redesigns in one frame. Drag the divider to compare. The new versions are working mockups with menus, forms and a cart.',
      hu: 'Cukrászda, ügyvédi iroda és webshop: elavult kisvállalkozói weboldalak és újratervezett változataik egy keretben. Húzd az elválasztót az összehasonlításhoz. Az új verziók működő mockupok menükkel, űrlapokkal és kosárral.',
      sk: 'Cukráreň, advokátska kancelária a e-shop: zastarané weby malých firiem a ich nové verzie v jednom rámčeku. Posuňte deliacu čiaru a porovnajte. Nové verzie sú funkčné makety s menu, formulármi a košíkom.',
    },
    cta: { en: 'Compare before & after', hu: 'Előtte–utána összehasonlítás', sk: 'Porovnajte pred a po' },
    tags: ['UI / UX', 'Redesign', 'Responsive'],
  },
  {
    id: 'garage',
    tagline: { en: 'Configure a garage in 3D, with a live estimate', hu: 'Garázs 3D-ben, élő árbecsléssel', sk: 'Garáž v 3D s cenovým odhadom v reálnom čase' },
    num: '03',
    short: '3D',
    path: '/garage-designer/',
    title: { en: 'Garage designer', hu: 'Garázstervező', sk: 'Návrhár garáže' },
    desc: {
      en: 'A 3D product configurator: set the size of the garage, then pick the roof, the door, the cladding and the colours. The model rebuilds with every change and the price estimate follows.\n\nIf you want a custom development like this for your own site, ask for a free consultation.',
      hu: '3D termékkonfigurátor: állítsd be a garázs méretét, majd válassz tetőt, kaput, burkolatot és színeket. A modell minden változtatásra újraépül, az árbecslés pedig követi.\n\nHa szeretnél egy ilyen egyedi fejlesztést a saját oldaladra, kérj ingyenes konzultációt.',
      sk: '3D produktový konfigurátor: nastavte rozmery garáže a potom vyberte strechu, bránu, obklad a farby. Model sa pri každej zmene prestavia a cenový odhad sa prispôsobí.\n\nAk chcete podobné riešenie na mieru pre svoj web, požiadajte o bezplatnú konzultáciu.',
    },
    cta: { en: 'Design a garage', hu: 'Tervezz garázst', sk: 'Navrhnite garáž' },
    tags: ['three.js', 'Configurator', 'Price calculator'],
  },
  {
    id: 'shirt',
    tagline: { en: 'Try a T-shirt, a hoodie and trousers on a body with your measurements, in 3D', hu: 'Póló, pulcsi és nadrág felpróbálása a saját méreteidre szabott alakon, 3D-ben', sk: 'Vyskúšajte tričko, mikinu a nohavice na postave s vašimi mierami, v 3D' },
    num: '04',
    short: 'TEE',
    // the page at this address forwards to the standalone app at /polotervezo/ (apps/polotervezo)
    path: '/shirt-designer/',
    title: { en: '3D T-shirt studio and fitting room', hu: '3D pólótervező és próbafülke', sk: '3D návrhár tričiek a skúšobná kabínka' },
    desc: {
      en: 'Set up a woman or a man with your own height, weight and measurements, then pick a T-shirt, a long sleeve or a hoodie and a pair of trousers in exact sizes. The app shows where the clothes are tight, loose, short or long, in several poses, in a 3D view and in a 2D view with dimension lines. You can change the shoes and print your own text or image on the top.\n\nIf you want a custom development like this for your own site, ask for a free consultation.',
      hu: 'Állíts be egy női vagy férfi alakot a saját magasságoddal, súlyoddal és méreteiddel, majd válassz pólót, hosszú ujjút vagy kapucnis pulcsit és nadrágot pontos méretben. Az alkalmazás megmutatja, hol szűk, bő, rövid vagy hosszú a ruha, több pózban, 3D nézetben és méretvonalas 2D nézetben. A cipőt is cserélheted, a felsőre pedig saját szöveget vagy képet tehetsz.\n\nHa szeretnél egy ilyen egyedi fejlesztést a saját oldaladra, kérj ingyenes konzultációt.',
      sk: 'Nastavte ženskú alebo mužskú postavu s vlastnou výškou, hmotnosťou a mierami a potom vyberte tričko, tričko s dlhým rukávom alebo mikinu s kapucňou a nohavice v presných rozmeroch. Aplikácia ukáže, kde je oblečenie tesné, voľné, krátke alebo dlhé, vo viacerých pózach, v 3D pohľade aj v 2D pohľade s kótami. Môžete zmeniť topánky a na vrchný diel dať vlastný text alebo obrázok.\n\nAk chcete podobné riešenie na mieru pre svoj web, požiadajte o bezplatnú konzultáciu.',
    },
    cta: { en: 'Design a T-shirt', hu: 'Tervezz pólót', sk: 'Navrhnite tričko' },
    tags: ['three.js', 'WebGL shader', 'Virtual fitting'],
  },
  {
    id: 'camera',
    tagline: { en: 'A cinematic camera that flies around a 3D statue', hu: 'Filmes kamera, amely egy 3D szobor körül repül', sk: 'Filmová kamera, ktorá lieta okolo 3D sochy' },
    num: '05',
    short: 'CAM',
    path: '/camera-study/',
    title: { en: '3D Model Camera Study', hu: '3D modell kamera\u00ADtanulmány', sk: 'Kamerová štúdia 3D modelu' },
    desc: {
      en: 'Navigation as a camera flight: every menu item is a destination around one Justice statue. The camera glides from her face to the scales, out to a wide shot and down to the sword, with eased flight paths and a soft depth of field, while the text appears where the camera arrives.\n\nIf you want a custom development like this for your own site, ask for a free consultation.',
      hu: 'Navigáció kamerarepülésként: minden menüpont egy úti cél egyetlen Justitia-szobor körül. A kamera az arctól a mérleghez siklik, kitávolodik egy totálra, majd a kardhoz ereszkedik, lágy gyorsulással és mélységélességgel, a szöveg pedig ott jelenik meg, ahová a kamera megérkezik.\n\nHa szeretnél egy ilyen egyedi fejlesztést a saját oldaladra, kérj ingyenes konzultációt.',
      sk: 'Navigácia ako let kamery: každá položka menu je cieľom okolo jedinej sochy Spravodlivosti. Kamera kĺže od jej tváre k váham, vzdiali sa do celku a klesne k meču, s plynulými dráhami letu a jemnou hĺbkou ostrosti, pričom text sa objaví tam, kam kamera dorazí.\n\nAk chcete podobné riešenie na mieru pre svoj web, požiadajte o bezplatnú konzultáciu.',
    },
    cta: { en: 'Take the flight', hu: 'Indulhat a repülés', sk: 'Vydajte sa na let' },
    tags: ['three.js', 'Camera paths', 'Depth of field'],
  },
  {
    id: 'cv',
    tagline: { en: 'Build an ATS-friendly CV and download it as PDF', hu: 'ATS-barát önéletrajz, letölthető PDF-ben', sk: 'Životopis vhodný pre ATS, na stiahnutie v PDF' },
    num: '06',
    short: 'CV',
    path: '/cv-maker/',
    title: { en: 'CV Maker', hu: 'Önéletrajz-készítő', sk: 'Tvorca životopisu' },
    desc: {
      en: 'Build a professional CV step by step with a live preview. 24 modern, creative and classic layouts, reorderable sections, an optional photo and a print-ready PDF, plus a practical guide to writing a CV that gets read.',
      hu: 'Készíts profi önéletrajzot lépésről lépésre, élő előnézettel. 24 modern, kreatív és klasszikus elrendezés, átrendezhető szakaszok, opcionális fotó és nyomtatásra kész PDF, valamint gyakorlati útmutató ahhoz, hogy el is olvassák.',
      sk: 'Vytvorte si profesionálny životopis krok za krokom so živým náhľadom. 24 moderných, kreatívnych a klasických rozložení, sekcie s nastaviteľným poradím, voliteľná fotografia a PDF pripravené na tlač a k tomu praktický návod, ako napísať životopis, ktorý si niekto naozaj prečíta.',
    },
    cta: { en: 'Create your CV', hu: 'Készítsd el az önéletrajzod', sk: 'Vytvorte si životopis' },
    tags: ['React', 'PDF', 'EN / HU'],
  },
  {
    id: 'course',
    tagline: { en: 'From zero to a deployed React + Spring Boot app', hu: 'Nulláról egy élesített React + Spring Boot alkalmazásig', sk: 'Od nuly po nasadenú aplikáciu v React + Spring Boot' },
    num: '07',
    short: 'EDU',
    path: '/course/',
    title: { en: 'Full-stack developer course', hu: 'Full-stack fejlesztő kurzus', sk: 'Kurz full-stack vývojára' },
    desc: {
      en: 'A free, hands-on path from the basics of the web to a deployed React + Spring Boot application, with quizzes, coding exercises that run in your browser and a progress map.',
      hu: 'Ingyenes, gyakorlatias út a web alapjaitól egy élesített React + Spring Boot alkalmazásig, kvízekkel, böngészőben futó kódolási feladatokkal és haladási térképpel.',
      sk: 'Bezplatná praktická cesta od základov webu až po nasadenú aplikáciu v React + Spring Boot, s kvízmi, programátorskými úlohami, ktoré bežia priamo v prehliadači, a mapou pokroku.',
    },
    cta: { en: 'Start learning', hu: 'Kezdd el a tanulást', sk: 'Začnite sa učiť' },
    tags: ['React', 'Spring Boot', 'EN / HU'],
  },
  {
    id: 'interview',
    tagline: { en: 'Practise technical interviews: 14 tracks, 200 questions each', hu: 'Technikai interjúgyakorlás: 14 téma, témánként 200 kérdés', sk: 'Precvičte si technické pohovory: 14 tém, v každej 200 otázok' },
    num: '08',
    short: 'SIM',
    path: '/interview/',
    title: { en: 'Interview simulator', hu: 'Interjú-szimulátor', sk: 'Simulátor pohovoru' },
    desc: {
      en: 'Technical interview practice modelled on real interviews: read code, predict output, spot bugs and explain trade-offs, then see where you stand by level and topic.',
      hu: 'Technikai interjú gyakorlás valódi interjúk mintájára: kódolvasás, output kitalálása, hibakeresés és döntések indoklása, a végén pedig szintenként és témakörönként látod, hol tartasz.',
      sk: 'Tréning technického pohovoru podľa skutočných pohovorov: čítanie kódu, odhad výstupu, hľadanie chýb a zdôvodňovanie kompromisov, potom uvidíte, kde sa nachádzate podľa úrovne a témy.',
    },
    cta: { en: 'Start practising', hu: 'Kezdd el a gyakorlást', sk: 'Začnite trénovať' },
    tags: ['React', 'TypeScript', 'EN / HU'],
  },
];

/** the interactive project a (language-stripped) path belongs to, e.g. /course/html-basics/ → course */
export function labFor(path: string): Lab | undefined {
  const p = path.endsWith('/') ? path : `${path}/`;
  return labs.find((lab) => p.startsWith(lab.path));
}
