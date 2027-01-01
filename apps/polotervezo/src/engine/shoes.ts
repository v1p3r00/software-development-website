/**
 * Shoe styles. Three meshes carry all of them: what changes is how high the sole colour runs, how far the
 * ankle part is a shaft in the shoe's colour, where the sock ends, and how the surface shines.
 */
import type { Names } from './looks';

export interface Shoe {
  /** which mesh (0 = barefoot) */
  mesh: 0 | 1 | 2 | 3;
  /** sole height, cm above the ground */
  sole: number;
  /** the shoe's shaft ends here, cm above the ground (0 = a low shoe) */
  shaft: number;
  /** the sock ends here, cm above the ground */
  sock: number;
  rough: number;
  name: Names;
  /** colours a new pick starts with */
  color: string;
  soleColor: string;
}
export const SHOES = {
  none: { mesh: 0, sole: 0, shaft: 0, sock: 0, rough: 0.6, color: '#f4f4f2', soleColor: '#ffffff', name: { hu: 'Mezítláb', en: 'Barefoot', sk: 'Naboso' } },
  sneaker: { mesh: 3, sole: 2.3, shaft: 0, sock: 12, rough: 0.75, color: '#f4f4f2', soleColor: '#ffffff', name: { hu: 'Sneaker', en: 'Sneaker', sk: 'Tenisky' } },
  hightop: { mesh: 3, sole: 2.3, shaft: 14.5, sock: 17, rough: 0.8, color: '#1d1e22', soleColor: '#f2f0ea', name: { hu: 'Magas szárú', en: 'High-top', sk: 'Členkové tenisky' } },
  runner: { mesh: 2, sole: 3.6, shaft: 0, sock: 11, rough: 0.7, color: '#2f6fce', soleColor: '#f4f4f2', name: { hu: 'Futócipő', en: 'Runner', sk: 'Bežecké' } },
  slipon: { mesh: 2, sole: 1.9, shaft: 0, sock: 8.5, rough: 0.85, color: '#22252b', soleColor: '#f4f4f2', name: { hu: 'Bebújós', en: 'Slip-on', sk: 'Nazúvacie' } },
  derby: { mesh: 1, sole: 1.5, shaft: 0, sock: 14, rough: 0.32, color: '#4a2e1f', soleColor: '#1c1512', name: { hu: 'Félcipő', en: 'Derby', sk: 'Poltopánky' } },
  chelsea: { mesh: 1, sole: 1.5, shaft: 15, sock: 17, rough: 0.36, color: '#2a1d16', soleColor: '#17110e', name: { hu: 'Bokacsizma', en: 'Chelsea boot', sk: 'Chelsea topánky' } },
  boot: { mesh: 3, sole: 3.0, shaft: 21, sock: 23, rough: 0.6, color: '#7a5230', soleColor: '#22190f', name: { hu: 'Bakancs', en: 'Boot', sk: 'Vysoké topánky' } },
} satisfies Record<string, Shoe>;
export type ShoeId = keyof typeof SHOES;
export const SHOE_IDS = Object.keys(SHOES) as ShoeId[];
