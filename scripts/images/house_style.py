#!/usr/bin/env python3
"""
House style for article photos: one look for every source (Wikimedia Commons photos,
AI-generated pictures, anything else), so the site's pictures are recognisable as ours.

  python3 scripts/images/house_style.py <source image> <slug> [--focus X,Y] [--force]

writes public/articles/<slug>/cover.webp (1280x720) and cover-640.webp (640x360), and with
--share also photo-share.jpg (1200x630, the picture with the site's mark, for link previews).

Size budget: the repository and GitHub Pages must stay well under 1 GB, so a news brief's
pictures are about 50-100 KB together. Only long-form articles get the extra share picture
(news briefs share with public/og/news.<lang>.png).

The look:
  - 16:9 crop around a focus point (0..1, default the centre: --focus 0.5,0.4)
  - a calm editorial grade: colours pulled back to about 70 %, shadows toward the
    site's ink-blue, highlights toward warm paper, a gentle S-curve
  - fine film grain and a light vignette, so photos from different cameras and
    generated pictures sit together
  - the share version adds a blue bar and the "S." mark in the bottom-left corner

Needs Pillow and numpy.
"""
import argparse
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PUB = os.path.join(ROOT, 'public')

INK = np.array([12, 32, 62], dtype=np.float32)        # shadows: deep ink blue
PAPER = np.array([250, 244, 232], dtype=np.float32)   # highlights: warm paper
BLUE = (0, 82, 156)


def crop_16_9(img: Image.Image, fx: float, fy: float) -> Image.Image:
    w, h = img.size
    target = 16 / 9
    if w / h > target:
        cw, ch = int(h * target), h
    else:
        cw, ch = w, int(w / target)
    x = min(max(int(fx * w - cw / 2), 0), w - cw)
    y = min(max(int(fy * h - ch / 2), 0), h - ch)
    return img.crop((x, y, x + cw, y + ch))


def grade(img: Image.Image, seed: int, sat: float = 0.58, cool: float = 0.38, warm: float = 0.2) -> Image.Image:
    a = np.asarray(img.convert('RGB'), dtype=np.float32) / 255.0
    lum = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])[..., None]
    # colours pulled back
    a = lum + (a - lum) * sat
    # gentle S-curve on the whole picture
    a = np.clip(a, 0, 1)
    a = a + 0.18 * (a - 0.5) * (1 - np.abs(2 * a - 1))
    # split tone: shadows toward ink blue, highlights toward paper
    lum = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])[..., None]
    shadow = np.clip(1 - lum * 1.6, 0, 1) * cool
    light = np.clip((lum - 0.55) * 2.2, 0, 1) * warm
    a = a * (1 - shadow) + (INK / 255.0) * shadow
    a = a * (1 - light) + (PAPER / 255.0) * light
    # lift the deepest black a touch, like printed ink
    a = 0.025 + a * 0.97
    # light vignette
    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    a = a * (1 - 0.16 * np.clip(d - 0.55, 0, 1) ** 1.6)[..., None]
    # fine grain, the same for every source
    rng = np.random.default_rng(seed)
    a = a + rng.normal(0, 0.018, (h, w, 1)).astype(np.float32)
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), 'RGB')


def share_version(cover: Image.Image) -> Image.Image:
    """1200x630 for link previews: the photo, a blue bar at the bottom and the mark in the corner."""
    img = cover.resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 630 - 10, 1200, 630), fill=BLUE)
    tile = 76
    x0, y0 = 40, 630 - 10 - 40 - tile
    letter = mark_png(tile)
    if letter is not None:
        img.paste(letter, (x0, y0), letter)
    return img


def mark_png(size):
    """The mark as an RGBA image, from public/icon-512.png (rendered by scripts/og-images)."""
    p = os.path.join(PUB, 'icon-512.png')
    if not os.path.exists(p):
        return None
    m = Image.open(p).convert('RGBA').resize((size, size), Image.LANCZOS)
    return m


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('source')
    ap.add_argument('slug')
    ap.add_argument('--focus', default='0.5,0.45')
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--share', action='store_true', help='also write photo-share.jpg (long-form articles)')
    ap.add_argument('--out', default=None, help='folder to write to (default public/articles/<slug>)')
    ap.add_argument('--plain', action='store_true', help='press material: only scale, no grading (press terms forbid changes)')
    ap.add_argument('--allow-crop', action='store_true', help='with --plain, allow cutting a picture that is not 16:9')
    a = ap.parse_args()
    fx, fy = (float(v) for v in a.focus.split(','))
    out = a.out or os.path.join(PUB, 'articles', a.slug)
    os.makedirs(out, exist_ok=True)
    if os.path.exists(os.path.join(out, 'cover.webp')) and not a.force:
        sys.exit(f'{out}/cover.webp exists (use --force to replace it)')
    src = Image.open(a.source)
    src = src.convert('RGB')
    if src.width < 1200:
        print(f'warning: source is only {src.width}px wide', file=sys.stderr)
    seed = sum(map(ord, a.slug))
    if a.plain and abs(src.width / src.height - 16 / 9) > 0.02 and not a.allow_crop:
        sys.exit(f'{src.width}x{src.height} is not 16:9: press pictures may not be altered, pick a 16:9 one (or --allow-crop if the terms allow cropping)')
    framed = crop_16_9(src, fx, fy)
    if a.plain:
        framed.resize((1280, 720), Image.LANCZOS).save(os.path.join(out, 'cover.webp'), 'WEBP', quality=82, method=6)
        framed.resize((640, 360), Image.LANCZOS).save(os.path.join(out, 'cover-640.webp'), 'WEBP', quality=80, method=6)
        share = os.path.join(out, 'photo-share.jpg')
        if os.path.exists(share):
            os.remove(share)
        print(f'ok {os.path.relpath(out, ROOT)}/cover.webp (plain)')
        return
    # graded at each size, so the grain stays fine on both
    cover = grade(framed.resize((1280, 720), Image.LANCZOS), seed)
    cover.save(os.path.join(out, 'cover.webp'), 'WEBP', quality=72, method=6)
    grade(framed.resize((640, 360), Image.LANCZOS), seed).save(os.path.join(out, 'cover-640.webp'), 'WEBP', quality=70, method=6)
    share = os.path.join(out, 'photo-share.jpg')
    if a.share:
        share_version(grade(framed.resize((1280, 720), Image.LANCZOS), seed)).save(share, 'JPEG', quality=74, optimize=True, progressive=True)
    elif os.path.exists(share):
        os.remove(share)
    print(f'ok {os.path.relpath(out, ROOT)}/cover.webp')


if __name__ == '__main__':
    main()
