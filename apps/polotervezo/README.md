# Pólótervező (T-shirt studio)

A standalone app: a 3D fitting room for T-shirts, long sleeves, hoodies and trousers.
The visitor sets up a body, picks garments in exact sizes, and the app says where they
are tight, loose, short or long. It is built into the site at `/polotervezo/`.
The old `/shirt-designer/` address forwards to it.

## Run and build

```
npx vite -c vite.polo.config.ts            # dev server
npx vite build -c vite.polo.config.ts      # writes dist/polotervezo
```

`npm run build` runs the second command as its last step, after the site's prerender.
The app mounts on `<div id="studio">`, not `#root`, so the prerender never treats its
page as one of the site's.

`dev.html` is a test harness for the 3D engine. It is not part of the build.

## Layout

- `src/engine/` the body model, poses, garments, fit verdicts and the three.js view
- `src/ui/` design tokens, controls and the panels
- `src/print/` text and picture prints
- `src/view2d/` the flat views with dimension lines
- `src/i18n.ts` Hungarian, English and Slovak texts
- `public/data`, `public/tex` the character data, built by `tools/build_data.py`
- `tools/pack_json.py` writes the data packs as JSON for hosts that do not serve binary files

Languages: the app follows `?lang=hu|en|sk`, then the saved choice, then the browser.
Settings are kept in `localStorage` under `polotervezo:v1`.

## Character data and licence

The body, its shapes, hair, shoes and skin textures come from MakeHuman, released
under CC0 1.0 (public domain) by Data Collection AB, Joel Palmius and Jonas Hauquier.
They were taken from two packages that carry them under the same licence:

- PyPI `anny` 0.6.2, folder `anny/data/mpfb2` (base mesh and morph targets)
- npm `ara3d-data` 1.4.0, folder `assets` (proxy meshes, skin weights, textures)

`tools/build_data.py` has the commands that fetch them and rebuild `public/data` and
`public/tex`.
