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
- `tools/build_poses.mjs` writes `src/engine/poses.data.ts`, the recorded poses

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

## Reference for the body types

The default bodies and the body type presets (`src/controls.ts`) are checked against published size data.

- German ready-to-wear size charts (as published by otto.de). Men, size 50: height 174 to 179, chest 98 to 101, waistband 86 to 89, inseam 81 to 83 cm. Chest minus waistband is about 12 cm in the normal sizes, 8 cm in the stocky sizes and about minus 6 cm in the belly sizes. Women, size 38 at 165 to 172 cm: bust 86 to 89, waist 71 to 74, hips 96 to 98 cm, up to size 48 with 108 to 113, 94 to 99, 113 to 116 cm.
- Women's shapes follow the Female Figure Identification Technique (Simmons, Istook and Devarajan, 2004, as summarised on Wikipedia, "Female body shape"): hourglass, spoon (pear), rectangle, inverted triangle and oval (apple), told apart by the differences between bust, waist and hips.
- Builds are set by body mass index: 18.5 to 20.5 slim, 20 to 24 average, 26 to 28 full or stocky, 30.5 heavy.
- Assumption: the men's shape classes (V, rectangle, triangle, oval) have no published thresholds we could check. They are spaced by the drop values of the size charts above.

The default man (178 cm, 77 kg, chest 103, waist 81, hips 99) sits in size 50 to 52 and the default woman (166 cm, 55 kg, 87 / 68 / 95) in size 36 to 38, so the defaults stayed as they were.

## Reference for the poses

The standing, walking and sitting poses are frames of real motion capture. The other
poses start from the recorded standing posture.

- Source: the CMU Graphics Lab Motion Capture Database. The data used in this project
  was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF
  EIA-0196217. The data is free to use, also in commercial products. It may not be
  resold on its own.
- The takes were read through the npm package `ara3d` 0.34.0 (MIT), which carries a few
  of them cleaned and turned to one frame. `tools/build_poses.mjs` picks the frames and
  writes `src/engine/poses.data.ts`: stand is take "turn_left_45" frame 0, walk is take
  "walk" frame 62, sit is take "sit_idle" frame 0. Stand and sit have left and right
  averaged.
- `src/engine/pose.ts` carries the frames over to our skeleton for the body as it is
  shaped now. The recorded standing frame keeps the knees bent and the trunk tipped
  forward, because the capture's rest pose is not a true upright. It is brought to the
  plumb line of a relaxed stance: ear over shoulder joint over hip joint, a little in
  front of the ankle.
- Arms up, reach, bend and squat use joint angles from the anatomy books: the shoulder
  blade turns up with the arm at about one degree for every two of the arm, a bend
  hinges at the hips with soft knees and the arms hang to gravity, a deep squat keeps
  the heels down with the trunk leaning about 40 degrees.
