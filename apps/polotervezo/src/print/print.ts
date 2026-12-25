/** The print canvases: one square per side, drawn from the print settings and used by the studio as textures. */
import '@fontsource-variable/archivo';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/caveat/500.css';
import { useEffect } from 'react';
import type { Studio } from '../engine/viewer';
import { FONTS, type PrintSide, type PrintState } from '../state';

export const PRINT_PX = 1024;
export const MAX_LINES = 4;

export interface PrintCanvases {
  front: HTMLCanvasElement;
  back: HTMLCanvasElement;
}
export function createPrintCanvases(): PrintCanvases {
  const mk = () => {
    const c = document.createElement('canvas');
    c.width = c.height = PRINT_PX;
    return c;
  };
  return { front: mk(), back: mk() };
}

/** the last few decoded pictures, by data URL (null: could not be read) */
const images = new Map<string, Promise<HTMLImageElement | null>>();
function loadImage(url: string): Promise<HTMLImageElement | null> {
  let p = images.get(url);
  if (!p) {
    p = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
    images.set(url, p);
    if (images.size > 4) images.delete(images.keys().next().value!);
  }
  return p;
}

/** the newest draw asked for on each canvas: an older one that finishes late must not paint over it */
const newest = new WeakMap<HTMLCanvasElement, number>();

/** Draws one side into its canvas: picture on top, text under it. Resolves to true when there is something to print. */
export async function drawPrint(canvas: HTMLCanvasElement, side: PrintSide): Promise<boolean> {
  const turn = (newest.get(canvas) ?? 0) + 1;
  newest.set(canvas, turn);
  const font = FONTS[side.font];
  const lines = side.text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, MAX_LINES);
  const [img] = await Promise.all([
    side.image ? loadImage(side.image) : null,
    // when the font cannot be loaded the fallback will do
    lines.length ? document.fonts.load(`${font.weight} 100px ${font.family}`, lines.join(' ')).catch(() => null) : null,
  ]);
  const something = img !== null || lines.length > 0;
  if (newest.get(canvas) !== turn) return something;

  const g = canvas.getContext('2d')!;
  const S = PRINT_PX;
  g.clearRect(0, 0, S, S);
  const gap = img && lines.length ? S * 0.04 : 0;
  const textH = lines.length ? S * (img ? 0.3 : Math.min(1, 0.32 * lines.length)) : 0;
  // the picture is as big as the space above the text allows; a flat one takes less, so the text stays close to it
  const r = img ? Math.min(S / img.naturalWidth, (S - textH - gap) / img.naturalHeight) : 0;
  const imgH = img ? img.naturalHeight * r : 0;
  let y = (S - imgH - textH - gap) / 2;
  if (img) {
    const w = img.naturalWidth * r;
    g.drawImage(img, (S - w) / 2, y, w, imgH);
    y += imgH + gap;
  }
  g.fillStyle = side.color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const lh = textH / lines.length;
  for (const [i, line] of lines.entries()) {
    let size = lh * 0.82;
    g.font = `${font.weight} ${size}px ${font.family}`;
    const w = g.measureText(line).width;
    // a little air at the sides, so swashes and round letters are not cut off
    if (w > S * 0.98) {
      size *= (S * 0.98) / w;
      g.font = `${font.weight} ${size}px ${font.family}`;
    }
    g.fillText(line, S / 2, y + lh * (i + 0.5));
  }
  return something;
}

/** Keeps the studio's print textures in step with the print settings. */
export function usePrintSync(studio: Studio | null, canvases: PrintCanvases, print: PrintState): void {
  useEffect(() => {
    if (!studio) return;
    let stale = false;
    void Promise.all([drawPrint(canvases.front, print.front), drawPrint(canvases.back, print.back)]).then(([front, back]) => {
      if (stale) return;
      studio.setPrint({ front: { size: print.front.size, drop: print.front.drop }, back: { size: print.back.size, drop: print.back.drop } }, { front, back });

    });
    return () => {
      stale = true;
    };
  }, [studio, canvases, print]);
}
