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

export interface Preset {
  id: string;
  name: Names;
  muscle: number;
  weight: number;
  mods: Record<string, number>;
}
export const PRESETS: Preset[] = [
  { id: 'slim', name: { hu: 'Vékony', en: 'Slim', sk: 'Štíhla' }, muscle: 0.42, weight: 0.28, mods: { 'stomach-tone': 0.3 } },
  { id: 'average', name: { hu: 'Átlagos', en: 'Average', sk: 'Priemerná' }, muscle: 0.5, weight: 0.5, mods: {} },
  { id: 'athletic', name: { hu: 'Sportos', en: 'Athletic', sk: 'Športová' }, muscle: 0.8, weight: 0.48, mods: { 'torso-vshape': 0.45, 'stomach-tone': 0.5, 'upperarm-shoulder-muscle': 0.35 } },
  { id: 'stocky', name: { hu: 'Zömök', en: 'Stocky', sk: 'Zavalitá' }, muscle: 0.68, weight: 0.68, mods: { 'torso-scale-horiz': 0.3, 'torso-scale-depth': 0.2 } },
  { id: 'belly', name: { hu: 'Pocakos', en: 'Belly', sk: 'S bruškom' }, muscle: 0.42, weight: 0.65, mods: { 'stomach-pregnant': 0.4, 'stomach-tone': -0.4 } },
  { id: 'plus', name: { hu: 'Telt', en: 'Plus size', sk: 'Plnšia' }, muscle: 0.45, weight: 0.86, mods: { 'stomach-tone': -0.3 } },
];
