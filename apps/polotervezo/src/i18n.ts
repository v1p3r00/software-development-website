/** Every string of the shell and the panels, in Hungarian, English and Slovak. */
import type { FitItem, FitTone, Severity } from './engine/garment';
import type { Lang } from './engine/looks';
import type { MeasureKey } from './engine/human';
import type { PoseId } from './engine/pose';
import type { PantsCut, PantsSpec, TopCut, TopDesign, TopKind, TopSpec } from './engine/sizes';
import { PANTS_DIM_KEYS, TOP_DIM_KEYS } from './engine/sizes';

export type TabId = 'body' | 'top' | 'pants' | 'shoes' | 'print' | 'fit';
type TopDim = (typeof TOP_DIM_KEYS)[number] & keyof TopSpec;
type PantsDim = (typeof PANTS_DIM_KEYS)[number] & keyof PantsSpec;

export interface Dict {
  app: string;
  tagline: string;
  loading: string;
  noWebgl: string;
  loadError: string;
  retry: string;
  language: string;
  tabs: Record<TabId, string>;
  sheetClose: string;
  sheetOpen: string;
  view: { label: string; d3: string; front: string; back: string; frontShort: string; backShort: string };
  angle: { front: string; side: string; back: string };
  resetCam: string;
  heat: string;
  save: string;
  saveTitle: string;
  saveNote: string;
  download: string;
  close: string;
  poseLabel: string;
  poses: Record<PoseId, string>;
  topWord: string;
  pantsWord: string;
  body: {
    basics: string;
    sex: string;
    female: string;
    male: string;
    age: string;
    years: string;
    height: string;
    weight: string;
    muscle: string;
    type: string;
    build: string;
    figure: string;
    typeLocked: string;
    advanced: string;
    sexFine: string;
    heritage: string;
    african: string;
    asian: string;
    caucasian: string;
    measures: string;
    measuresHint: string;
    release: string;
    unlock: string;
    lock: string;
    offTarget: (want: string) => string;
    groups: { torso: string; arms: string; legs: string };
    derived: string;
    belly: string;
    inseam: string;
    arm: string;
    keys: Record<MeasureKey, [string, string?]>;
    shape: string;
    shapeHint: string;
    clear: string;
    cup: string;
    firmness: string;
    look: string;
    skin: string;
    hair: string;
    hairColor: string;
    eyes: string;
    reset: string;
  };
  size: {
    title: string;
    recommended: (size: string) => string;
    none: (size: string) => string;
    custom: string;
    exact: string;
    exactHint: string;
    apply: (size: string) => string;
  };
  top: {
    kind: string;
    kinds: Record<TopKind, string>;
    cut: string;
    cuts: Record<TopCut, string>;
    neck: string;
    crew: string;
    v: string;
    design: string;
    designs: Record<TopDesign, string>;
    color: string;
    color2: string;
    cords: string;
    dims: Record<TopDim, [string, string?]>;
  };
  pants: { cut: string; cuts: Record<PantsCut, string>; color: string; leg: string; legs: Record<'short' | 'regular' | 'long' | 'fit', string>; dims: Record<PantsDim, [string, string?]> };
  shoes: { style: string; color: string; sole: string; sock: string };
  fit: {
    wrong: string;
    allGood: string;
    minor: string;
    garment: string;
    yourBody: string;
    zones: Record<string, string>;
    tones: Record<FitTone, string>;
    slight: Partial<Record<FitTone, string>>;
    sentence: { less: (n: string) => string; more: (n: string) => string; over: (n: string) => string; under: (n: string) => string };
    overlap: string;
    notes: Record<string, (n: string) => string>;
    recommend: string;
    already: string;
    heatOn: string;
    legend: string;
    how: string;
    howText: string[];
  };
}

const hu: Dict = {
  app: 'Pólótervező',
  tagline: 'Próbafülke a saját méreteiddel',
  loading: 'Töltöm a figurát',
  noWebgl: 'A 3D nézethez WebGL kell, de ez a böngésző most nem adja. Kapcsold be a hardveres gyorsítást, vagy nyisd meg másik böngészőben.',
  loadError: 'Nem sikerült betölteni a figurát. Nézd meg a netkapcsolatot, aztán próbáld újra.',
  retry: 'Újra',
  language: 'Nyelv',
  tabs: { body: 'Alkat', top: 'Felső', pants: 'Nadrág', shoes: 'Cipő', print: 'Minta', fit: 'Méret' },
  sheetClose: 'Panel lecsukása',
  sheetOpen: 'Panel kinyitása',
  view: { label: 'Nézet', d3: '3D', front: '2D elöl', back: '2D hátul', frontShort: 'Elöl', backShort: 'Hátul' },
  angle: { front: 'Szemből', side: 'Oldalról', back: 'Hátulról' },
  resetCam: 'Kamera vissza',
  heat: 'Hőtérkép: hol szűk, hol bő',
  save: 'Kép mentése',
  saveTitle: 'Kész a kép',
  saveNote: 'Telefonon tartsd rajta az ujjad a képen, és válaszd a mentést.',
  download: 'Letöltés',
  close: 'Bezárás',
  poseLabel: 'Póz',
  poses: { stand: 'Áll', apose: 'Kar kicsit el', armsUp: 'Kar fent', reach: 'Nyúl', bend: 'Hajol', squat: 'Guggol', sit: 'Ül', walk: 'Lép' },
  topWord: 'Felső',
  pantsWord: 'Nadrág',
  body: {
    basics: 'Alapok',
    sex: 'Nem',
    female: 'Nő',
    male: 'Férfi',
    age: 'Kor',
    years: 'év',
    height: 'Magasság',
    weight: 'Testsúly',
    muscle: 'Izomzat',
    type: 'Testalkat',
    build: 'Felépítés',
    figure: 'Alak',
    typeLocked: 'A rögzített méretek alkatváltáskor is megmaradnak.',
    advanced: 'Finomhangolás',
    sexFine: 'Nőies és férfias között',
    heritage: 'Származás a formákban',
    african: 'Afrikai',
    asian: 'Ázsiai',
    caucasian: 'Európai',
    measures: 'Méretek',
    measuresHint: 'Írd be, amit mértél. A beírt méret rögzül, a többi hozzá igazodik.',
    release: 'Mind elenged',
    unlock: 'Rögzítés feloldása',
    lock: 'Rögzítés ezen az értéken',
    offTarget: (w) => `Kérted: ${w} cm. Ezzel az alkattal eddig jut.`,
    groups: { torso: 'Törzs', arms: 'Kar', legs: 'Láb' },
    derived: 'Számolt adatok',
    belly: 'Has',
    inseam: 'Belső lábhossz',
    arm: 'Karhossz',
    keys: {
      chest: ['Mellbőség', 'körben, a legszélesebb ponton'],
      waist: ['Derékbőség', 'körben, a legkeskenyebb ponton'],
      hips: ['Csípőbőség', 'körben, a fenék legszélesebb pontján'],
      shoulder: ['Vállszélesség', 'vállcsúcstól vállcsúcsig'],
      neck: ['Nyakbőség'],
      torso: ['Hát hossza', 'nyaktőtől derékig'],
      waistToHip: ['Deréktól csípőig'],
      bicep: ['Felkar bősége'],
      wrist: ['Csuklóbőség'],
      upperArm: ['Felkar hossza', 'válltól könyökig'],
      lowerArm: ['Alkar hossza', 'könyöktől csuklóig'],
      thigh: ['Combbőség'],
      knee: ['Térdbőség'],
      calf: ['Vádlibőség'],
      ankle: ['Bokabőség'],
      upperLeg: ['Comb hossza'],
      lowerLeg: ['Lábszár hossza'],
    },
    shape: 'Testforma',
    shapeHint: 'A közép az alapállás. Húzd el bármelyik irányba.',
    clear: 'Nullázás',
    cup: 'Mell mérete',
    firmness: 'Mell feszessége',
    look: 'Megjelenés',
    skin: 'Bőrszín',
    hair: 'Haj',
    hairColor: 'Hajszín',
    eyes: 'Szemszín',
    reset: 'Alkat visszaállítása',
  },
  size: {
    title: 'Méret',
    recommended: (s) => `Hozzád ajánlott: ${s}`,
    none: (s) => `A legnagyobb méret (${s}) is szűk lehet. Írj be saját centiket.`,
    custom: 'Egyedi',
    exact: 'Pontos méretek',
    exactHint: 'Ha kézzel átírsz egy számot, a méret egyedi lesz.',
    apply: (s) => `Legyen ${s}`,
  },
  top: {
    kind: 'Fajta',
    kinds: { tee: 'Póló', long: 'Hosszú ujjú', hoodie: 'Kapucnis' },
    cut: 'Szabás',
    cuts: { unisex: 'Unisex', women: 'Női' },
    neck: 'Nyak',
    crew: 'Kerek',
    v: 'V nyak',
    design: 'Dizájn',
    designs: { plain: 'Sima', raglan: 'Raglán', ringer: 'Kontrasztos szegély', stripes: 'Csíkos', block: 'Kétszínű', pocket: 'Zsebes', zip: 'Cipzáras' },
    color: 'Szín',
    color2: 'Második szín',
    cords: 'Zsinór és második szín',
    dims: {
      chest: ['Mellszélesség', 'fektetve, hónaljtól hónaljig'],
      hem: ['Alja szélessége', 'fektetve'],
      length: ['Hossz', 'vállcsúcstól az aljáig'],
      shoulder: ['Vállszélesség', 'varrástól varrásig'],
      sleeve: ['Ujja hossza', 'vállvarrástól'],
      sleeveOpen: ['Ujja nyílása', 'fektetve'],
      neckW: ['Nyaknyílás szélessége'],
      neckDrop: ['Nyakkivágás mélysége', 'elöl'],
    },
  },
  pants: {
    cut: 'Szabás',
    cuts: { slim: 'Slim', regular: 'Normál', loose: 'Bő', shorts: 'Rövid' },
    color: 'Szín',
    leg: 'Szárhossz',
    legs: { short: 'Rövid', regular: 'Normál', long: 'Hosszú', fit: 'A lábamhoz' },
    dims: {
      waist: ['Derékbőség', 'körben'],
      hip: ['Csípőbőség', 'körben'],
      thigh: ['Combbőség', 'körben'],
      knee: ['Térdbőség', 'körben'],
      legOpen: ['Szár alja', 'körben'],
      inseam: ['Belső szárhossz', 'lépéstől az aljáig'],
      rise: ['Ülepmagasság', 'lépéstől a derékpánt tetejéig'],
    },
  },
  shoes: { style: 'Fazon', color: 'Felsőrész színe', sole: 'Talp színe', sock: 'Zokni színe' },
  fit: {
    wrong: 'Ami nem stimmel',
    allGood: 'Minden rendben. Ez az összeállítás jó rád.',
    minor: 'Nincs komoly gond, csak apró eltérések. Lent látod őket.',
    garment: 'ruha',
    yourBody: 'te',
    zones: {
      chest: 'Mell', belly: 'Has', hipsTop: 'Alja a csípőn', shoulder: 'Váll', sleeveOpen: 'Ujja nyílása', sleeveUpper: 'Ujja a felkaron', sleeveLen: 'Ujja hossza', neck: 'Nyaknyílás', length: 'Hossz', poseFront: 'Elöl, ebben a pózban', poseBack: 'Hátul, ebben a pózban',
      waistP: 'Derék', hipsP: 'Csípő', thigh: 'Comb', kneeP: 'Térd', calf: 'Vádli', inseam: 'Szár hossza', poseLeg: 'Szár, ebben a pózban', poseWaist: 'Derékpánt, ebben a pózban',
    },
    tones: { small: 'Túl kicsi', tight: 'Szűk', good: 'Jó', loose: 'Bő', big: 'Túl nagy', short: 'Túl rövid', long: 'Túl hosszú' },
    slight: { tight: 'Kicsit szűk', loose: 'Kicsit bő', short: 'Kicsit rövid', long: 'Kicsit hosszú' },
    sentence: { less: (n) => `${n} cm hiányzik belőle`, more: (n) => `${n} cm a ráhagyás`, over: (n) => `${n} cm-rel hosszabb`, under: (n) => `${n} cm-rel rövidebb` },
    overlap: 'takarás a nadrágon',
    notes: {
      lenBelly: () => 'A derekad fölött véget ér, kilátszik a hasad.',
      lenGap: () => 'Nem ér le a nadrág derekáig.',
      lenMove: (n) => `Csak ${n} cm-t takar a nadrágból, mozgás közben felcsúszik.`,
      lenLong: (n) => `${n} cm-rel a lépésed alá lóg.`,
      poseFront: (n) => `Ebben a pózban elöl ${n} cm has látszik ki.`,
      poseBack: (n) => `Ebben a pózban hátul ${n} cm derék látszik ki.`,
      poseRide: (n) => `Ebben a pózban ${n} cm-t felcsúszik, de még takar.`,
      waistSlide: (n) => `Túl bő a dereka, ${n} cm-t lecsúszik.`,
      waistBelt: () => 'Kicsit bő a dereka, öv kell hozzá.',
      legShort: (n) => `A szára ${n} cm-rel a bokád fölött véget ér.`,
      legAnkle: () => 'Bokáig érő hossz.',
      legLong: (n) => `${n} cm-rel hosszabb a kelleténél, összegyűrődik a cipőn.`,
      legBreak: () => 'Ráfekszik a cipőre.',
      poseLeg: (n) => `Ebben a pózban ${n} cm-t felcsúszik a szára.`,
      poseWaist: (n) => `Ebben a pózban hátul ${n} cm-t lejjebb csúszik a dereka.`,
    },
    recommend: 'Ajánlott méret',
    already: 'Ez van rajtad',
    heatOn: 'Hőtérkép a ruhán',
    legend: 'Színek jelentése',
    how: 'Hogyan számol?',
    howText: [
      'A ruha minden méretét összeveti a tested ugyanazon pontjával. A különbség a ráhagyás.',
      'A pólónak körben legalább 3 cm ráhagyás kell a kényelemhez. Ha kisebb a testednél, feszül. Ha 7 százaléknál is többel kisebb, nem jön rád.',
      'A hosszt a nadrág derekához, a lépésedhez és a bokádhoz méri, abban a pózban is, amit beállítottál.',
    ],
  },
};

const en: Dict = {
  app: 'Pólótervező',
  tagline: 'A fitting room with your own measurements',
  loading: 'Loading the figure',
  noWebgl: 'The 3D view needs WebGL, and this browser does not offer it right now. Turn on hardware acceleration or open the page in another browser.',
  loadError: 'The figure did not load. Check your connection and try again.',
  retry: 'Try again',
  language: 'Language',
  tabs: { body: 'Body', top: 'Top', pants: 'Trousers', shoes: 'Shoes', print: 'Print', fit: 'Fit' },
  sheetClose: 'Close panel',
  sheetOpen: 'Open panel',
  view: { label: 'View', d3: '3D', front: '2D front', back: '2D back', frontShort: 'Front', backShort: 'Back' },
  angle: { front: 'From the front', side: 'From the side', back: 'From the back' },
  resetCam: 'Reset camera',
  heat: 'Heat map: where it is tight or loose',
  save: 'Save picture',
  saveTitle: 'Your picture',
  saveNote: 'On a phone, press and hold the picture, then choose save.',
  download: 'Download',
  close: 'Close',
  poseLabel: 'Pose',
  poses: { stand: 'Stand', apose: 'Arms out', armsUp: 'Arms up', reach: 'Reach', bend: 'Bend', squat: 'Squat', sit: 'Sit', walk: 'Walk' },
  topWord: 'Top',
  pantsWord: 'Trousers',
  body: {
    basics: 'Basics',
    sex: 'Sex',
    female: 'Female',
    male: 'Male',
    age: 'Age',
    years: 'yr',
    height: 'Height',
    weight: 'Weight',
    muscle: 'Muscle',
    type: 'Body type',
    build: 'Build',
    figure: 'Shape',
    typeLocked: 'Your fixed measurements stay when you switch body type.',
    advanced: 'Fine tuning',
    sexFine: 'Between female and male',
    heritage: 'Heritage in the features',
    african: 'African',
    asian: 'Asian',
    caucasian: 'European',
    measures: 'Measurements',
    measuresHint: 'Type what you measured. That value stays fixed and the rest adapts.',
    release: 'Release all',
    unlock: 'Release this value',
    lock: 'Fix at this value',
    offTarget: (w) => `You asked for ${w} cm. This build only gets this far.`,
    groups: { torso: 'Torso', arms: 'Arms', legs: 'Legs' },
    derived: 'Calculated',
    belly: 'Belly',
    inseam: 'Inside leg',
    arm: 'Arm length',
    keys: {
      chest: ['Chest', 'around the fullest part'],
      waist: ['Waist', 'around the narrowest part'],
      hips: ['Hips', 'around the fullest part of the seat'],
      shoulder: ['Shoulder width', 'tip to tip'],
      neck: ['Neck'],
      torso: ['Back length', 'nape to waist'],
      waistToHip: ['Waist to hip'],
      bicep: ['Upper arm'],
      wrist: ['Wrist'],
      upperArm: ['Upper arm length', 'shoulder to elbow'],
      lowerArm: ['Forearm length', 'elbow to wrist'],
      thigh: ['Thigh'],
      knee: ['Knee'],
      calf: ['Calf'],
      ankle: ['Ankle'],
      upperLeg: ['Thigh length'],
      lowerLeg: ['Lower leg length'],
    },
    shape: 'Body shape',
    shapeHint: 'The middle is neutral. Drag either way.',
    clear: 'Clear',
    cup: 'Bust size',
    firmness: 'Bust firmness',
    look: 'Appearance',
    skin: 'Skin tone',
    hair: 'Hair',
    hairColor: 'Hair colour',
    eyes: 'Eye colour',
    reset: 'Reset body',
  },
  size: {
    title: 'Size',
    recommended: (s) => `Recommended for you: ${s}`,
    none: (s) => `Even the largest size (${s}) may be tight. Type in your own centimetres.`,
    custom: 'Custom',
    exact: 'Exact measurements',
    exactHint: 'Changing a number by hand makes the size custom.',
    apply: (s) => `Switch to ${s}`,
  },
  top: {
    kind: 'Type',
    kinds: { tee: 'T-shirt', long: 'Long sleeve', hoodie: 'Hoodie' },
    cut: 'Cut',
    cuts: { unisex: 'Unisex', women: 'Women' },
    neck: 'Neck',
    crew: 'Crew',
    v: 'V-neck',
    design: 'Design',
    designs: { plain: 'Plain', raglan: 'Raglan', ringer: 'Contrast trim', stripes: 'Stripes', block: 'Two-tone', pocket: 'Pocket', zip: 'Zip' },
    color: 'Colour',
    color2: 'Second colour',
    cords: 'Cords and second colour',
    dims: {
      chest: ['Chest width', 'laid flat, armpit to armpit'],
      hem: ['Hem width', 'laid flat'],
      length: ['Length', 'top of the shoulder to the hem'],
      shoulder: ['Shoulder width', 'seam to seam'],
      sleeve: ['Sleeve length', 'from the shoulder seam'],
      sleeveOpen: ['Sleeve opening', 'laid flat'],
      neckW: ['Neck opening width'],
      neckDrop: ['Neck depth', 'at the front'],
    },
  },
  pants: {
    cut: 'Cut',
    cuts: { slim: 'Slim', regular: 'Regular', loose: 'Loose', shorts: 'Shorts' },
    color: 'Colour',
    leg: 'Leg length',
    legs: { short: 'Short', regular: 'Regular', long: 'Long', fit: 'To my leg' },
    dims: {
      waist: ['Waist', 'all the way round'],
      hip: ['Hips', 'all the way round'],
      thigh: ['Thigh', 'all the way round'],
      knee: ['Knee', 'all the way round'],
      legOpen: ['Leg opening', 'all the way round'],
      inseam: ['Inside leg', 'crotch to hem'],
      rise: ['Rise', 'crotch to the top of the waistband'],
    },
  },
  shoes: { style: 'Style', color: 'Upper colour', sole: 'Sole colour', sock: 'Sock colour' },
  fit: {
    wrong: 'What is off',
    allGood: 'All good. This outfit fits you.',
    minor: 'Nothing serious, only small differences. See them below.',
    garment: 'garment',
    yourBody: 'you',
    zones: {
      chest: 'Chest', belly: 'Belly', hipsTop: 'Hem at the hips', shoulder: 'Shoulder', sleeveOpen: 'Sleeve opening', sleeveUpper: 'Upper sleeve', sleeveLen: 'Sleeve length', neck: 'Neck opening', length: 'Length', poseFront: 'Front, in this pose', poseBack: 'Back, in this pose',
      waistP: 'Waist', hipsP: 'Hips', thigh: 'Thigh', kneeP: 'Knee', calf: 'Calf', inseam: 'Leg length', poseLeg: 'Leg, in this pose', poseWaist: 'Waistband, in this pose',
    },
    tones: { small: 'Too small', tight: 'Tight', good: 'Good', loose: 'Loose', big: 'Too big', short: 'Too short', long: 'Too long' },
    slight: { tight: 'Slightly tight', loose: 'Slightly loose', short: 'Slightly short', long: 'Slightly long' },
    sentence: { less: (n) => `${n} cm too little`, more: (n) => `${n} cm of room`, over: (n) => `${n} cm longer`, under: (n) => `${n} cm shorter` },
    overlap: 'overlap with the trousers',
    notes: {
      lenBelly: () => 'It ends above your waist, so your belly shows.',
      lenGap: () => 'It does not reach the waistband.',
      lenMove: (n) => `It covers only ${n} cm of the trousers and will ride up when you move.`,
      lenLong: (n) => `It hangs ${n} cm below the crotch.`,
      poseFront: (n) => `In this pose ${n} cm of belly shows at the front.`,
      poseBack: (n) => `In this pose ${n} cm of lower back shows.`,
      poseRide: (n) => `In this pose it rides up ${n} cm but still covers you.`,
      waistSlide: (n) => `The waistband is too wide and slides down ${n} cm.`,
      waistBelt: () => 'The waist is slightly wide. You need a belt.',
      legShort: (n) => `The leg ends ${n} cm above the ankle.`,
      legAnkle: () => 'Ankle length.',
      legLong: (n) => `The leg is ${n} cm too long and bunches on the shoe.`,
      legBreak: () => 'It rests on the shoe.',
      poseLeg: (n) => `In this pose the leg rides up ${n} cm.`,
      poseWaist: (n) => `In this pose the waistband drops ${n} cm at the back.`,
    },
    recommend: 'Recommended size',
    already: 'You are wearing it',
    heatOn: 'Heat map on the clothes',
    legend: 'What the colours mean',
    how: 'How is it judged?',
    howText: [
      'Every measurement of the garment is compared with the same spot on your body. The difference is the ease.',
      'A top needs at least 3 cm of ease all round to be comfortable. If it is smaller than your body, it stretches. If it is more than 7 percent smaller, it does not fit.',
      'Length is checked against the waistband, the crotch and the ankle, also in the pose you picked.',
    ],
  },
};

const sk: Dict = {
  app: 'Pólótervező',
  tagline: 'Skúšobná kabínka s tvojimi mierami',
  loading: 'Načítavam postavu',
  noWebgl: '3D zobrazenie potrebuje WebGL a tento prehliadač ho teraz neponúka. Zapni hardvérovú akceleráciu alebo otvor stránku v inom prehliadači.',
  loadError: 'Postavu sa nepodarilo načítať. Skontroluj pripojenie a skús to znova.',
  retry: 'Skúsiť znova',
  language: 'Jazyk',
  tabs: { body: 'Postava', top: 'Vrch', pants: 'Nohavice', shoes: 'Topánky', print: 'Potlač', fit: 'Veľkosť' },
  sheetClose: 'Zavrieť panel',
  sheetOpen: 'Otvoriť panel',
  view: { label: 'Zobrazenie', d3: '3D', front: '2D vpredu', back: '2D vzadu', frontShort: 'Vpredu', backShort: 'Vzadu' },
  angle: { front: 'Spredu', side: 'Zboku', back: 'Zozadu' },
  resetCam: 'Vrátiť kameru',
  heat: 'Teplotná mapa: kde je tesné a kde voľné',
  save: 'Uložiť obrázok',
  saveTitle: 'Tvoj obrázok',
  saveNote: 'Na telefóne podrž prst na obrázku a vyber uloženie.',
  download: 'Stiahnuť',
  close: 'Zavrieť',
  poseLabel: 'Póza',
  poses: { stand: 'Stojí', apose: 'Ruky od tela', armsUp: 'Ruky hore', reach: 'Siaha', bend: 'Predklon', squat: 'Drep', sit: 'Sedí', walk: 'Kráča' },
  topWord: 'Vrch',
  pantsWord: 'Nohavice',
  body: {
    basics: 'Základ',
    sex: 'Pohlavie',
    female: 'Žena',
    male: 'Muž',
    age: 'Vek',
    years: 'r.',
    height: 'Výška',
    weight: 'Hmotnosť',
    muscle: 'Svalstvo',
    type: 'Typ postavy',
    build: 'Stavba tela',
    figure: 'Tvar',
    typeLocked: 'Pevné miery ostanú aj po zmene typu postavy.',
    advanced: 'Jemné ladenie',
    sexFine: 'Medzi ženskou a mužskou',
    heritage: 'Pôvod v črtách',
    african: 'Africký',
    asian: 'Ázijský',
    caucasian: 'Európsky',
    measures: 'Miery',
    measuresHint: 'Napíš, čo ti vyšlo pri meraní. Zadaná miera ostane pevná a zvyšok sa prispôsobí.',
    release: 'Uvoľniť všetky',
    unlock: 'Uvoľniť túto mieru',
    lock: 'Zafixovať na tejto hodnote',
    offTarget: (w) => `Zadané: ${w} cm. S touto postavou sa dá len po túto hodnotu.`,
    groups: { torso: 'Trup', arms: 'Ruky', legs: 'Nohy' },
    derived: 'Vypočítané údaje',
    belly: 'Brucho',
    inseam: 'Vnútorná dĺžka nohy',
    arm: 'Dĺžka ruky',
    keys: {
      chest: ['Obvod hrudníka', 'v najširšom mieste'],
      waist: ['Obvod pása', 'v najužšom mieste'],
      hips: ['Obvod bokov', 'v najširšom mieste zadku'],
      shoulder: ['Šírka ramien', 'od kraja po kraj'],
      neck: ['Obvod krku'],
      torso: ['Dĺžka chrbta', 'od krku po pás'],
      waistToHip: ['Od pása po boky'],
      bicep: ['Obvod nadlaktia'],
      wrist: ['Obvod zápästia'],
      upperArm: ['Dĺžka nadlaktia', 'od ramena po lakeť'],
      lowerArm: ['Dĺžka predlaktia', 'od lakťa po zápästie'],
      thigh: ['Obvod stehna'],
      knee: ['Obvod kolena'],
      calf: ['Obvod lýtka'],
      ankle: ['Obvod členka'],
      upperLeg: ['Dĺžka stehna'],
      lowerLeg: ['Dĺžka predkolenia'],
    },
    shape: 'Tvar tela',
    shapeHint: 'Stred je neutrálny. Potiahni na ktorúkoľvek stranu.',
    clear: 'Vynulovať',
    cup: 'Veľkosť poprsia',
    firmness: 'Pevnosť poprsia',
    look: 'Vzhľad',
    skin: 'Odtieň pleti',
    hair: 'Vlasy',
    hairColor: 'Farba vlasov',
    eyes: 'Farba očí',
    reset: 'Obnoviť postavu',
  },
  size: {
    title: 'Veľkosť',
    recommended: (s) => `Odporúčaná pre teba: ${s}`,
    none: (s) => `Aj najväčšia veľkosť (${s}) môže byť tesná. Zadaj vlastné centimetre.`,
    custom: 'Vlastná',
    exact: 'Presné miery',
    exactHint: 'Keď ručne zmeníš číslo, veľkosť bude vlastná.',
    apply: (s) => `Prepnúť na ${s}`,
  },
  top: {
    kind: 'Druh',
    kinds: { tee: 'Tričko', long: 'Dlhý rukáv', hoodie: 'S kapucňou' },
    cut: 'Strih',
    cuts: { unisex: 'Unisex', women: 'Dámsky' },
    neck: 'Výstrih',
    crew: 'Okrúhly',
    v: 'Do V',
    design: 'Dizajn',
    designs: { plain: 'Hladké', raglan: 'Raglán', ringer: 'Kontrastný lem', stripes: 'Pruhy', block: 'Dvojfarebné', pocket: 'S vreckom', zip: 'Na zips' },
    color: 'Farba',
    color2: 'Druhá farba',
    cords: 'Šnúrky a druhá farba',
    dims: {
      chest: ['Šírka hrudníka', 'naplocho, od podpazušia po podpazušie'],
      hem: ['Šírka dole', 'naplocho'],
      length: ['Dĺžka', 'od ramena po spodný lem'],
      shoulder: ['Šírka ramien', 'od švu po šev'],
      sleeve: ['Dĺžka rukáva', 'od ramenného švu'],
      sleeveOpen: ['Otvor rukáva', 'naplocho'],
      neckW: ['Šírka výstrihu'],
      neckDrop: ['Hĺbka výstrihu', 'vpredu'],
    },
  },
  pants: {
    cut: 'Strih',
    cuts: { slim: 'Slim', regular: 'Klasický', loose: 'Voľný', shorts: 'Krátke' },
    color: 'Farba',
    leg: 'Dĺžka nohavíc',
    legs: { short: 'Krátke', regular: 'Bežné', long: 'Dlhé', fit: 'Na moju nohu' },
    dims: {
      waist: ['Obvod pása', 'dookola'],
      hip: ['Obvod bokov', 'dookola'],
      thigh: ['Obvod stehna', 'dookola'],
      knee: ['Obvod kolena', 'dookola'],
      legOpen: ['Spodok nohavice', 'dookola'],
      inseam: ['Vnútorná dĺžka', 'od rozkroku po lem'],
      rise: ['Výška sedu', 'od rozkroku po vrch pásu'],
    },
  },
  shoes: { style: 'Štýl', color: 'Farba zvršku', sole: 'Farba podrážky', sock: 'Farba ponožiek' },
  fit: {
    wrong: 'Čo nesedí',
    allGood: 'Všetko v poriadku. Toto oblečenie ti sedí.',
    minor: 'Nič vážne, len malé odchýlky. Vidíš ich nižšie.',
    garment: 'odev',
    yourBody: 'ty',
    zones: {
      chest: 'Hrudník', belly: 'Brucho', hipsTop: 'Lem na bokoch', shoulder: 'Ramená', sleeveOpen: 'Otvor rukáva', sleeveUpper: 'Rukáv na nadlaktí', sleeveLen: 'Dĺžka rukáva', neck: 'Výstrih', length: 'Dĺžka', poseFront: 'Vpredu, v tejto póze', poseBack: 'Vzadu, v tejto póze',
      waistP: 'Pás', hipsP: 'Boky', thigh: 'Stehno', kneeP: 'Koleno', calf: 'Lýtko', inseam: 'Dĺžka nohavíc', poseLeg: 'Nohavica, v tejto póze', poseWaist: 'Pás, v tejto póze',
    },
    tones: { small: 'Príliš malé', tight: 'Tesné', good: 'Dobré', loose: 'Voľné', big: 'Príliš veľké', short: 'Príliš krátke', long: 'Príliš dlhé' },
    slight: { tight: 'Trochu tesné', loose: 'Trochu voľné', short: 'Trochu krátke', long: 'Trochu dlhé' },
    sentence: { less: (n) => `chýba ${n} cm`, more: (n) => `${n} cm rezerva`, over: (n) => `o ${n} cm dlhšie`, under: (n) => `o ${n} cm kratšie` },
    overlap: 'prekrytie s nohavicami',
    notes: {
      lenBelly: () => 'Končí nad pásom, vidno ti brucho.',
      lenGap: () => 'Nesiaha po pás nohavíc.',
      lenMove: (n) => `Prekrýva len ${n} cm nohavíc, pri pohybe sa vyhrnie.`,
      lenLong: (n) => `Visí ${n} cm pod rozkrokom.`,
      poseFront: (n) => `V tejto póze vpredu vidno ${n} cm brucha.`,
      poseBack: (n) => `V tejto póze vzadu vidno ${n} cm chrbta.`,
      poseRide: (n) => `V tejto póze sa vyhrnie o ${n} cm, ale stále zakrýva.`,
      waistSlide: (n) => `Pás je príliš široký a skĺzne o ${n} cm.`,
      waistBelt: () => 'Pás je trochu široký, treba opasok.',
      legShort: (n) => `Nohavica končí ${n} cm nad členkom.`,
      legAnkle: () => 'Dĺžka po členok.',
      legLong: (n) => `Nohavica je o ${n} cm dlhšia a krčí sa na topánke.`,
      legBreak: () => 'Opiera sa o topánku.',
      poseLeg: (n) => `V tejto póze sa nohavica vyhrnie o ${n} cm.`,
      poseWaist: (n) => `V tejto póze pás vzadu klesne o ${n} cm.`,
    },
    recommend: 'Odporúčaná veľkosť',
    already: 'Máš ju na sebe',
    heatOn: 'Teplotná mapa na oblečení',
    legend: 'Význam farieb',
    how: 'Ako sa to počíta?',
    howText: [
      'Každá miera odevu sa porovná s tým istým miestom na tvojom tele. Rozdiel je rezerva.',
      'Vrch potrebuje dookola aspoň 3 cm rezervu, aby bol pohodlný. Ak je menší než telo, napína sa. Ak je menší o viac ako 7 percent, neoblečieš ho.',
      'Dĺžka sa meria k pásu nohavíc, k rozkroku a k členku, aj v póze, ktorú máš nastavenú.',
    ],
  },
};

export const DICT: Record<Lang, Dict> = { hu, en, sk };

const LOCALE: Record<Lang, string> = { hu: 'hu-HU', en: 'en-GB', sk: 'sk-SK' };
/** a number the way the language writes it */
export const num = (lang: Lang, v: number, digits = 1) => (Math.abs(v) < 0.05 ? 0 : v).toLocaleString(LOCALE[lang], { maximumFractionDigits: digits });
export const signed = (lang: Lang, v: number) => `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${num(lang, Math.abs(v))}`;

/** the words of a verdict: a small deviation gets softer words */
export const verdict = (t: Dict, tone: FitTone, sev: Severity) => (sev <= 1 && t.fit.slight[tone]) || t.fit.tones[tone];

export function noteText(t: Dict, item: FitItem): string | null {
  const say = item.note ? t.fit.notes[item.note] : undefined;
  return say ? say(String(Math.max(1, Math.round(item.n ?? 0)))) : null;
}
/** one line that says what is wrong with an item, note first */
export function itemText(t: Dict, lang: Lang, item: FitItem): string {
  const note = noteText(t, item);
  if (note) return note;
  const n = num(lang, Math.abs(item.ease));
  const s = t.fit.sentence;
  if (item.zone === 'sleeveLen') return item.ease < 0 ? s.under(n) : s.over(n);
  return item.ease < 0 ? s.less(n) : s.more(n);
}
