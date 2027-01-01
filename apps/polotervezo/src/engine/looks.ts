/** What a person can pick for hair, eyes and skin, with the names shown in the three languages. */
export type Lang = 'hu' | 'en' | 'sk';
export type Names = Record<Lang, string>;

export const HAIRS: { id: string; name: Names }[] = [
  { id: 'none', name: { hu: 'Kopasz', en: 'Bald', sk: 'Bez vlasov' } },
  { id: 'short01', name: { hu: 'Rövid', en: 'Short', sk: 'Krátke' } },
  { id: 'short02', name: { hu: 'Rövid, oldalra', en: 'Short, side part', sk: 'Krátke, nabok' } },
  { id: 'short03', name: { hu: 'Rövid, kócos', en: 'Short, tousled', sk: 'Krátke, strapaté' } },
  { id: 'short04', name: { hu: 'Rövid, hátrafésült', en: 'Short, swept back', sk: 'Krátke, dozadu' } },
  { id: 'afro01', name: { hu: 'Göndör', en: 'Curly', sk: 'Kučeravé' } },
  { id: 'bob01', name: { hu: 'Bubi', en: 'Bob', sk: 'Mikádo' } },
  { id: 'bob02', name: { hu: 'Hosszú bubi', en: 'Long bob', sk: 'Dlhé mikádo' } },
  { id: 'long01', name: { hu: 'Hosszú', en: 'Long', sk: 'Dlhé' } },
  { id: 'ponytail01', name: { hu: 'Lófarok', en: 'Ponytail', sk: 'Cop' } },
  { id: 'braid01', name: { hu: 'Fonat', en: 'Braid', sk: 'Vrkoč' } },
];
export const HAIR_COLORS = ['#17120e', '#3a2717', '#5d3d24', '#8a5a33', '#b98a4e', '#d9b877', '#9a3f22', '#8d8d8d', '#e2e0da'];
export const EYES: { id: string; color: string; name: Names }[] = [
  { id: 'brown', color: '#6b3b1c', name: { hu: 'Barna', en: 'Brown', sk: 'Hnedé' } },
  { id: 'darkbrown', color: '#33190c', name: { hu: 'Sötétbarna', en: 'Dark brown', sk: 'Tmavohnedé' } },
  { id: 'green', color: '#5c7a4a', name: { hu: 'Zöld', en: 'Green', sk: 'Zelené' } },
  { id: 'grey', color: '#8a939b', name: { hu: 'Szürke', en: 'Grey', sk: 'Sivé' } },
  { id: 'blue', color: '#3f6fa3', name: { hu: 'Kék', en: 'Blue', sk: 'Modré' } },
  { id: 'lightblue', color: '#8fb6d6', name: { hu: 'Világoskék', en: 'Light blue', sk: 'Svetlomodré' } },
];
export const SKINS: { id: 'caucasian' | 'asian' | 'african'; color: string; name: Names }[] = [
  { id: 'caucasian', color: '#e3b89e', name: { hu: 'Világos', en: 'Light', sk: 'Svetlá' } },
  { id: 'asian', color: '#c99872', name: { hu: 'Közepes', en: 'Medium', sk: 'Stredná' } },
  { id: 'african', color: '#6f4a35', name: { hu: 'Sötét', en: 'Dark', sk: 'Tmavá' } },
];
