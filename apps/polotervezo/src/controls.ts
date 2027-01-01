/** The body shape sliders and body type presets, as data. Names are modifier pairs of the body model. */
import type { Names } from './engine/looks';

export interface ShapeControl {
  mod: string;
  name: Names;
  /** goes 0 to 1 only (head shapes) */
  oneWay?: boolean;
}
export interface ShapeGroup {
  id: string;
  name: Names;
  /** shown for female bodies only */
  women?: boolean;
  items: ShapeControl[];
}

const c = (mod: string, hu: string, en: string, sk: string): ShapeControl => ({ mod, name: { hu, en, sk } });
const h = (mod: string, hu: string, en: string, sk: string): ShapeControl => ({ mod, name: { hu, en, sk }, oneWay: true });

export const SHAPE_GROUPS: ShapeGroup[] = [
  {
    id: 'torso',
    name: { hu: 'Törzs', en: 'Torso', sk: 'Trup' },
    items: [
      c('torso-vshape', 'V alak', 'V shape', 'Tvar do V'),
      c('torso-muscle-pectoral', 'Mellizom', 'Chest muscle', 'Prsné svaly'),
      c('torso-muscle-dorsi', 'Hátizom', 'Back muscle', 'Chrbtové svaly'),
      c('torso-scale-horiz', 'Törzs szélessége', 'Torso width', 'Šírka trupu'),
      c('torso-scale-depth', 'Törzs mélysége', 'Torso depth', 'Hĺbka trupu'),
      c('torso-scale-vert', 'Törzs hossza', 'Torso length', 'Dĺžka trupu'),
      c('stomach-tone', 'Has feszessége', 'Belly tone', 'Pevnosť brucha'),
      c('stomach-pregnant', 'Has teltsége', 'Belly fullness', 'Plnosť brucha'),
      c('hip-waist', 'Derék helye', 'Waist position', 'Poloha pása'),
    ],
  },
  {
    id: 'chest',
    name: { hu: 'Mell', en: 'Bust', sk: 'Poprsie' },
    women: true,
    items: [
      c('breast-dist', 'Távolság', 'Spacing', 'Vzdialenosť'),
      c('breast-point', 'Csúcsosság', 'Point', 'Zahrotenie'),
      c('breast-trans', 'Magasság', 'Height', 'Výška'),
      c('breast-volume-vert', 'Teltség fent vagy lent', 'Fullness, top or bottom', 'Plnosť hore alebo dole'),
    ],
  },
  {
    id: 'hips',
    name: { hu: 'Csípő és fenék', en: 'Hips and seat', sk: 'Boky a zadok' },
    items: [
      c('buttocks-volume', 'Fenék', 'Seat', 'Zadok'),
      c('pelvis-tone', 'Medence feszessége', 'Pelvis tone', 'Pevnosť panvy'),
      c('hip-scale-horiz', 'Csípő szélessége', 'Hip width', 'Šírka bokov'),
      c('hip-scale-depth', 'Csípő mélysége', 'Hip depth', 'Hĺbka bokov'),
      c('hip-scale-vert', 'Csípő magassága', 'Hip height', 'Výška bokov'),
    ],
  },
  {
    id: 'arms',
    name: { hu: 'Kar', en: 'Arms', sk: 'Ruky' },
    items: [
      c('upperarm-shoulder-muscle', 'Váll izomzat', 'Shoulder muscle', 'Svaly ramien'),
      c('upperarm-muscle', 'Felkar izomzat', 'Upper arm muscle', 'Svaly nadlaktia'),
      c('upperarm-fat', 'Felkar teltsége', 'Upper arm fullness', 'Plnosť nadlaktia'),
      c('lowerarm-muscle', 'Alkar izomzat', 'Forearm muscle', 'Svaly predlaktia'),
      c('lowerarm-fat', 'Alkar teltsége', 'Forearm fullness', 'Plnosť predlaktia'),
      c('hand-scale', 'Kéz mérete', 'Hand size', 'Veľkosť ruky'),
    ],
  },
  {
    id: 'legs',
    name: { hu: 'Láb', en: 'Legs', sk: 'Nohy' },
    items: [
      c('upperleg-muscle', 'Comb izomzat', 'Thigh muscle', 'Svaly stehna'),
      c('upperleg-fat', 'Comb teltsége', 'Thigh fullness', 'Plnosť stehna'),
      c('lowerleg-muscle', 'Vádli izomzat', 'Calf muscle', 'Svaly lýtka'),
      c('lowerleg-fat', 'Vádli teltsége', 'Calf fullness', 'Plnosť lýtka'),
      c('foot-scale', 'Lábfej mérete', 'Foot size', 'Veľkosť chodidla'),
    ],
  },
  {
    id: 'neck',
    name: { hu: 'Nyak', en: 'Neck', sk: 'Krk' },
    items: [
      c('measure-neck-height', 'Nyak hossza', 'Neck length', 'Dĺžka krku'),
      c('neck-scale-horiz', 'Nyak szélessége', 'Neck width', 'Šírka krku'),
      c('neck-scale-depth', 'Nyak mélysége', 'Neck depth', 'Hĺbka krku'),
      c('neck-double', 'Toka', 'Double chin', 'Podbradok'),
    ],
  },
  {
    id: 'head',
    name: { hu: 'Fejforma', en: 'Head shape', sk: 'Tvar hlavy' },
    items: [
      c('head-scale-horiz', 'Fej szélessége', 'Head width', 'Šírka hlavy'),
      c('head-scale-vert', 'Fej magassága', 'Head height', 'Výška hlavy'),
      c('head-scale-depth', 'Fej mélysége', 'Head depth', 'Hĺbka hlavy'),
      c('head-fat', 'Arc teltsége', 'Face fullness', 'Plnosť tváre'),
      c('head-age', 'Arc kora', 'Face age', 'Vek tváre'),
      h('head-oval', 'Ovális', 'Oval', 'Oválna'),
      h('head-round', 'Kerek', 'Round', 'Okrúhla'),
      h('head-rectangular', 'Hosszúkás', 'Rectangular', 'Obdĺžniková'),
      h('head-square', 'Szögletes', 'Square', 'Hranatá'),
      h('head-triangular', 'Lefelé szélesedő', 'Wider at the jaw', 'Širšia dole'),
      h('head-invertedtriangular', 'Lefelé keskenyedő', 'Narrower at the jaw', 'Užšia dole'),
      h('head-diamond', 'Gyémánt', 'Diamond', 'Diamantová'),
    ],
  },
  {
    id: 'face',
    name: { hu: 'Arcvonások', en: 'Facial features', sk: 'Črty tváre' },
    items: [
      c('forehead-scale-vert', 'Homlok magassága', 'Forehead height', 'Výška čela'),
      c('forehead-temple', 'Halánték', 'Temples', 'Spánky'),
      c('eyebrows-trans', 'Szemöldök magassága', 'Eyebrow height', 'Výška obočia'),
      c('eyebrows-angle', 'Szemöldök íve', 'Eyebrow angle', 'Sklon obočia'),
      c('eye-scale', 'Szem mérete', 'Eye size', 'Veľkosť očí'),
      c('eye-dist', 'Szemek távolsága', 'Eye spacing', 'Vzdialenosť očí'),
      c('nose-scale-horiz', 'Orr szélessége', 'Nose width', 'Šírka nosa'),
      c('nose-scale-vert', 'Orr hossza', 'Nose length', 'Dĺžka nosa'),
      c('nose-scale-depth', 'Orr kiállása', 'Nose depth', 'Vystúpenie nosa'),
      c('nose-volume', 'Orr teltsége', 'Nose fullness', 'Plnosť nosa'),
      c('nose-hump', 'Orrnyereg', 'Nose bridge', 'Chrbát nosa'),
      c('nose-point', 'Orrhegy', 'Nose tip', 'Špička nosa'),
      c('cheek-bones', 'Arccsont', 'Cheekbones', 'Lícne kosti'),
      c('cheek-volume', 'Orca teltsége', 'Cheek fullness', 'Plnosť líc'),
      c('mouth-scale-horiz', 'Száj szélessége', 'Mouth width', 'Šírka úst'),
      c('mouth-scale-vert', 'Száj magassága', 'Mouth height', 'Výška úst'),
      c('mouth-upperlip-volume', 'Felső ajak', 'Upper lip', 'Horná pera'),
      c('mouth-lowerlip-volume', 'Alsó ajak', 'Lower lip', 'Dolná pera'),
      c('chin-width', 'Áll szélessége', 'Chin width', 'Šírka brady'),
      c('chin-height', 'Áll magassága', 'Chin height', 'Výška brady'),
      c('chin-prominent', 'Áll kiállása', 'Chin prominence', 'Vystúpenie brady'),
      c('chin-bones', 'Állcsont', 'Jaw bones', 'Čeľustné kosti'),
      c('chin-jaw-drop', 'Állkapocs íve', 'Jaw drop', 'Pokles čeľuste'),
      c('ear-scale', 'Fül mérete', 'Ear size', 'Veľkosť uší'),
      c('ear-wing', 'Fül elállása', 'Ear angle', 'Odstávanie uší'),
    ],
  },
];

/**
 * Body types, from published references instead of slider guesses.
 *
 * A build says how much muscle and fat there is. Its mass is set so the body lands on a BMI, and
 * its girths are checked against the German ready-to-wear size charts (men: normal, slender,
 * stocky and belly sizes; women: sizes 34 to 48). A figure says where the girth sits: for women
 * the classes of the Female Figure Identification Technique (Simmons, Istook and Devarajan, 2004),
 * for men the usual apparel classes, spaced by the chest-to-waist drop of those size charts.
 * Figures are stored as the measure modifiers that reach the class on the usual body, so they
 * keep working at any height and weight.
 */
export interface Build {
  id: string;
  name: Names;
  muscle: number;
  /** the mass slider that gives the build's BMI at the usual height */
  weight: number;
  mods: Record<string, number>;
}
export interface Figure {
  id: string;
  name: Names;
  mods: Record<string, number>;
}
/** the sliders a build may set, and those a figure may set: the two never share one */
export const BUILD_KEYS = ['stomach-tone', 'stomach-pregnant', 'upperarm-shoulder-muscle', 'torso-muscle-pectoral', 'torso-muscle-dorsi', 'torso-scale-horiz', 'torso-scale-depth'];
export const FIGURE_KEYS = ['measure-bust-circ', 'measure-waist-circ', 'measure-hips-circ', 'measure-shoulder-dist'];

const n = (hu: string, en: string, sk: string): Names => ({ hu, en, sk });
const fig = (chest: number, waist: number, hips: number, shoulder: number): Record<string, number> => {
  const m: Record<string, number> = {};
  if (chest) m['measure-bust-circ'] = chest;
  if (waist) m['measure-waist-circ'] = waist;
  if (hips) m['measure-hips-circ'] = hips;
  if (shoulder) m['measure-shoulder-dist'] = shoulder;
  return m;
};

export const BUILDS: Record<'f' | 'm', Build[]> = {
  m: [
    // BMI 20.5: chest 95, waist 70 to 85 (size 46 to 48)
    { id: 'slim', name: n('Vékony', 'Slim', 'Štíhla'), muscle: 0.42, weight: 0.049, mods: { 'torso-scale-horiz': -0.35, 'torso-scale-depth': -0.25, 'stomach-tone': 0.2 } },
    // BMI 24: chest 103, waist 81 to 91 (size 50 to 52)
    { id: 'average', name: n('Átlagos', 'Average', 'Priemerná'), muscle: 0.5, weight: 0.5, mods: {} },
    // BMI 25, mostly muscle: chest 106 over a waist of 81
    { id: 'athletic', name: n('Sportos', 'Athletic', 'Športová'), muscle: 0.85, weight: 0.58, mods: { 'stomach-tone': 0.5, 'upperarm-shoulder-muscle': 0.3, 'torso-muscle-pectoral': 0.4, 'torso-muscle-dorsi': 0.4 } },
    // BMI 28: chest 108, waist 88 to 95 (stocky sizes 26 to 27)
    { id: 'strong', name: n('Zömök', 'Stocky', 'Zavalitá'), muscle: 0.62, weight: 0.968, mods: {} },
    // BMI 31, the fat carried in front: chest 110, waist 101 (belly sizes 53 to 55)
    { id: 'heavy', name: n('Pocakos', 'Belly', 'S bruškom'), muscle: 0.35, weight: 0.93, mods: { 'stomach-pregnant': 0.55, 'stomach-tone': -0.6, 'torso-scale-horiz': -0.3 } },
  ],
  f: [
    // BMI 18.5: 85 / 65 / 91 (size 34 to 36)
    { id: 'slim', name: n('Vékony', 'Slim', 'Štíhla'), muscle: 0.42, weight: 0.283, mods: { 'stomach-tone': 0.3 } },
    // BMI 20: 87 / 68 / 95 (size 36 to 38)
    { id: 'average', name: n('Átlagos', 'Average', 'Priemerná'), muscle: 0.5, weight: 0.5, mods: {} },
    // BMI 21.5, mostly muscle: 93 / 68 / 93
    { id: 'athletic', name: n('Sportos', 'Athletic', 'Športová'), muscle: 0.78, weight: 0.703, mods: { 'stomach-tone': 0.5 } },
    // BMI 26, the fat on hips and thighs: 98 / 79 / 109 (size 42 to 44)
    { id: 'full', name: n('Telt', 'Full', 'Plnšia'), muscle: 0.45, weight: 1.268, mods: {} },
    // BMI 30.5: 106 / 88 / 117 (size 46 to 48)
    { id: 'heavy', name: n('Molett', 'Plus size', 'Moletná'), muscle: 0.4, weight: 1.534, mods: { 'stomach-tone': -0.3 } },
  ],
};

export const FIGURES: Record<'f' | 'm', Figure[]> = {
  m: [
    // the model's own: chest 12 to 16 cm over the waistband, as in the normal sizes
    { id: 'base', name: n('Arányos', 'Balanced', 'Vyvážená'), mods: {} },
    // inverted triangle: chest +5, waist -2, hips -2, shoulders +3 cm
    { id: 'v', name: n('V alak', 'V shape', 'Tvar V'), mods: fig(0.151, -0.086, -0.116, 0.564) },
    // rectangle: chest -4, waist +5, shoulders -1 cm, chest and hips alike
    { id: 'rectangle', name: n('Téglalap', 'Rectangle', 'Obdĺžnik'), mods: fig(-0.171, 0.476, -0.073, -0.349) },
    // triangle: hips 7 cm over the chest, narrow shoulders
    { id: 'triangle', name: n('Háromszög', 'Triangle', 'Trojuholník'), mods: fig(-0.266, 0.501, 0.229, -0.873) },
    // oval: the waist comes close to the chest (+13 cm)
    { id: 'oval', name: n('Ovális', 'Oval', 'Ovál'), mods: fig(0.038, 1.674, 0.2, -0.349) },
  ],
  f: [
    { id: 'base', name: n('Arányos', 'Balanced', 'Vyvážená'), mods: {} },
    // bust and hips alike, waist 26 cm smaller
    { id: 'hourglass', name: n('Homokóra', 'Hourglass', 'Presýpacie hodiny'), mods: fig(0.278, -0.184, 0.01, 0) },
    // hips 16 cm over the bust and 30 cm over the waist (FFIT spoon)
    { id: 'pear', name: n('Körte', 'Pear', 'Hruška'), mods: fig(-0.169, 0.247, 0.338, -0.36) },
    // bust and hips within 4 cm, waist less than 18 cm smaller
    { id: 'rectangle', name: n('Téglalap', 'Rectangle', 'Obdĺžnik'), mods: fig(0.062, 0.768, -0.149, 0) },
    // bust 9 cm over the hips, broader shoulders
    { id: 'inverted', name: n('Fordított háromszög', 'Inverted triangle', 'Obrátený trojuholník'), mods: fig(0.585, 0.964, -0.297, 0.485) },
    // the waist comes within 10 cm of the bust (FFIT oval)
    { id: 'apple', name: n('Alma', 'Apple', 'Jablko'), mods: fig(0.455, 1.849, 0.354, 0) },
  ],
};

/** the mods with one group of sliders replaced */
export function withKeys(mods: Record<string, number>, keys: string[], next: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(mods)) if (!keys.includes(k)) out[k] = v;
  return { ...out, ...next };
}
/** whether one group of sliders stands exactly as a preset sets it */
export function hasKeys(mods: Record<string, number>, keys: string[], want: Record<string, number>): boolean {
  return keys.every((k) => (mods[k] ?? 0) === (want[k] ?? 0));
}
