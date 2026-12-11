# Share pictures

## Newspaper look (current)

`newspaper.mjs` renders, from HTML with Playwright and the site's own fonts (Fraunces, Inter):

- every article's share picture: `public/articles/<slug>/share.jpg`, `share-hu.jpg`, `share-sk.jpg`
  (title, rubric, byline, date), for articles whose frontmatter sets `image:`
- every news brief's own share picture (cover photo on the right, desk and headline on the left):
  `public/articles/<slug>/share.jpg`, `share-hu.jpg`, `share-sk.jpg` (`--langs hu` limits it), and the
  script writes `image:` into that language's front matter. Briefs without one share `news`.
  The daily news run calls it for every new brief in all three languages, after `cover.py auto`:
  `node scripts/og-images/newspaper.mjs briefs <slug>…` (about 95 KB a picture, ~280 KB a brief)
- `public/og.png` and `public/og/{front,portfolio,news}.{en,hu,sk}.png` (news briefs without their own picture share `news`)
- the case studies, industry pages and website check: `public/og/project-*`, `industry-*`,
  `industries`, `website-check`
- `public/apple-touch-icon.png`, `public/icon-512.png`
- with `--facebook <dir>`: the Facebook page's profile picture and cover photo

```
node --experimental-strip-types scripts/og-images/newspaper.mjs            # everything
node scripts/og-images/newspaper.mjs articles                                # only the articles
node scripts/og-images/newspaper.mjs pages icons --facebook ~/Desktop/fb
```

The logo mark (a serif "S." on the accent blue) is drawn in `src/components/news/LogoMark.tsx`
and `public/favicon.svg`; the script reads it from there.

The interactive projects and landing pages (`cv-maker`, `interview`, `course`, `landing-*`,
`camera-study`, `garage-designer`, `shirt-designer`, `modernization`) keep their own dark pictures
below, with the new mark pasted over the old monogram.

Facebook caches previews: after a deploy, re-scrape a URL with https://developers.facebook.com/tools/debug/

## Interactive projects (older, dark look)

`public/og/{cv-maker,interview,course}.{en,hu}.png` (1200×630) are what Facebook and LinkedIn show when
the CV maker, the interview simulator (and every track) or the course (and every lesson) is shared.
`scripts/seo.ts` points each page's `og:image` at them.

To change the text or the pictures, edit `make.cjs` and regenerate:

1. make static fonts from the site's variable fonts (fontTools + brotli):
   Archivo 800, Inter 400 and 600, JetBrains Mono 500, latin + latin-ext merged, saved as
   `fonts/OGArchivo.ttf`, `OGInter.ttf`, `OGInterSemi.ttf`, `OGMono.ttf` next to `make.cjs`
2. `npm i @resvg/resvg-js` (anywhere) and fix the require path at the top of `make.cjs`
3. `node make.cjs ../../public/og`

Facebook caches previews: after a deploy, re-scrape a URL with https://developers.facebook.com/tools/debug/

## Landing pages and case studies

`public/og/landing-pages.{en,hu}.png`, `landing-<slug>.{en,hu}.png` and `project-<id>.{en,hu}.png` are rendered
from HTML with Playwright (the site's own fonts, each landing page's `poster.webp`, and each case study's
card visual), in the same frame as the pictures above. `scripts/seo.ts` points the gallery, every landing
page and every case study at them.
