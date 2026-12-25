/** Everything a person can set, in one object. The app keeps it, the studio draws it. */
import { DEFAULT_BODY, type BodyParams } from './engine/human';
import type { PoseId } from './engine/pose';
import { defaultPants, defaultTop, type PantsSpec, type TopSpec } from './engine/sizes';
import type { Look, ViewMode } from './engine/viewer';

export type { Lang } from './engine/looks';

export const FONTS = {
  archivo: { family: '"Archivo Variable", Archivo, sans-serif', weight: 800, label: 'Archivo' },
  playfair: { family: '"Playfair Display Variable", "Playfair Display", serif', weight: 700, label: 'Playfair' },
  mono: { family: '"JetBrains Mono Variable", "JetBrains Mono", monospace', weight: 700, label: 'Mono' },
  caveat: { family: 'Caveat, cursive', weight: 500, label: 'Caveat' },
} as const;
export type FontId = keyof typeof FONTS;

/** One printed side of the top. */
export interface PrintSide {
  /** up to four lines */
  text: string;
  font: FontId;
  color: string;
  /** an uploaded picture as a data URL, or null */
  image: string | null;
  /** width of the print area on the garment, cm */
  size: number;
  /** distance of the print area's top edge below the collar, cm */
  drop: number;
}
export interface PrintState {
  front: PrintSide;
  back: PrintSide;
}

export interface AppState {
  body: BodyParams;
  top: TopSpec;
  pants: PantsSpec;
  look: Look;
  pose: PoseId;
  view: ViewMode;
  /** colour the clothes by how tight they are */
  heat: boolean;
  print: PrintState;
}

export const DEFAULT_LOOK: Look = { skin: 'caucasian', hair: 'short01', hairColor: '#3a2717', eyes: 'brown', shoes: 'sneaker', shoeColor: '#f4f4f2', soleColor: '#ffffff', sockColor: '#f1f0ec', underwear: '#8d9096' };

export const defaultState = (): AppState => ({
  body: { ...DEFAULT_BODY, mods: {}, locks: {} },
  top: defaultTop('tee', 'unisex', 'L'),
  pants: defaultPants('regular', '33'),
  look: { ...DEFAULT_LOOK },
  pose: 'stand',
  view: '3d',
  heat: false,
  print: {
    front: { text: '', font: 'archivo', color: '#141517', image: null, size: 28, drop: 7 },
    back: { text: '', font: 'archivo', color: '#141517', image: null, size: 30, drop: 8 },
  },
});
