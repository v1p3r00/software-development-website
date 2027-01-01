/** Strings of the print panel and of the 2D view's dimension lines. */
import type { Lang } from './state';

interface PrintStrings {
  title: string;
  side: string;
  front: string;
  back: string;
  text: string;
  textHint: string;
  placeholder: string;
  font: string;
  color: string;
  picture: string;
  upload: string;
  replace: string;
  remove: string;
  uploadHint: string;
  uploadError: string;
  place: string;
  size: string;
  drop: string;
  clear: string;
  note: (size: string, drop: string) => string;
  pocket: string;
  hood: string;
}
export const PRINT_T: Record<Lang, PrintStrings> = {
  hu: {
    title: 'Nyomat',
    side: 'Melyik oldal',
    front: 'Eleje',
    back: 'Háta',
    text: 'Szöveg',
    textHint: 'legfeljebb 4 sor',
    placeholder: 'Például:\nBalaton\n2026',
    font: 'Betűtípus',
    color: 'A szöveg színe',
    picture: 'Kép',
    upload: 'Kép feltöltése',
    replace: 'Másik kép',
    remove: 'Kép törlése',
    uploadHint: 'Az átlátszó hátterű PNG mutat a legjobban.',
    uploadError: 'Ezt a képet nem sikerült megnyitni. Próbálj egy PNG vagy JPG fájlt.',
    place: 'Méret és hely',
    size: 'Szélesség',
    drop: 'Távolság a gallértól',
    clear: 'Oldal törlése',
    note: (s, d) => `A nyomat helye ${s} × ${s} cm, ${d} cm-rel a gallér alatt kezdődik.`,
    pocket: 'Ilyen alacsonyan a nyomat rálóghat a zsebre.',
    hood: 'A lehajtott kapucni eltakarhatja a nyomat tetejét.',
  },
  en: {
    title: 'Print',
    side: 'Which side',
    front: 'Front',
    back: 'Back',
    text: 'Text',
    textHint: 'up to 4 lines',
    placeholder: 'For example:\nBalaton\n2026',
    font: 'Font',
    color: 'Text colour',
    picture: 'Picture',
    upload: 'Upload a picture',
    replace: 'Change picture',
    remove: 'Remove picture',
    uploadHint: 'A PNG with a transparent background looks best.',
    uploadError: 'This picture could not be opened. Try a PNG or JPG file.',
    place: 'Size and position',
    size: 'Width',
    drop: 'Distance below the collar',
    clear: 'Clear this side',
    note: (s, d) => `The print area is ${s} × ${s} cm and starts ${d} cm below the collar.`,
    pocket: 'This low, the print may run onto the pocket.',
    hood: 'A lowered hood may cover the top of the print.',
  },
  sk: {
    title: 'Potlač',
    side: 'Ktorá strana',
    front: 'Predná',
    back: 'Zadná',
    text: 'Text',
    textHint: 'najviac 4 riadky',
    placeholder: 'Napríklad:\nBalaton\n2026',
    font: 'Písmo',
    color: 'Farba textu',
    picture: 'Obrázok',
    upload: 'Nahrať obrázok',
    replace: 'Iný obrázok',
    remove: 'Odstrániť obrázok',
    uploadHint: 'Najlepšie vyzerá PNG s priehľadným pozadím.',
    uploadError: 'Tento obrázok sa nepodarilo otvoriť. Skús súbor PNG alebo JPG.',
    place: 'Veľkosť a poloha',
    size: 'Šírka',
    drop: 'Vzdialenosť od goliera',
    clear: 'Vymazať stranu',
    note: (s, d) => `Plocha potlače je ${s} × ${s} cm a začína ${d} cm pod golierom.`,
    pocket: 'Takto nízko môže potlač zasahovať na vrecko.',
    hood: 'Zložená kapucňa môže zakryť vrch potlače.',
  },
};

export type DimKey = 'shoulder' | 'chest' | 'length' | 'sleeve' | 'hem' | 'waist' | 'hips' | 'inseam' | 'legOpen';
export const DIMS_T: Record<Lang, Record<DimKey, string> & { body: string; aria: string }> = {
  hu: { shoulder: 'váll', chest: 'mell', length: 'hossz', sleeve: 'ujj', hem: 'alja', waist: 'derék', hips: 'csípő', inseam: 'belső hossz', legOpen: 'szár alja', body: 'test', aria: 'A ruha méretei centiméterben' },
  en: { shoulder: 'shoulder', chest: 'chest', length: 'length', sleeve: 'sleeve', hem: 'hem', waist: 'waist', hips: 'hips', inseam: 'inseam', legOpen: 'leg opening', body: 'body', aria: 'Garment measurements in centimetres' },
  sk: { shoulder: 'ramená', chest: 'hrudník', length: 'dĺžka', sleeve: 'rukáv', hem: 'lem', waist: 'pás', hips: 'boky', inseam: 'vnútorná dĺžka', legOpen: 'lem nohavice', body: 'telo', aria: 'Rozmery oblečenia v centimetroch' },
};
