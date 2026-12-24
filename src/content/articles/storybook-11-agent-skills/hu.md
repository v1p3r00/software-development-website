---
title: "Megjelent a Storybook 11, hivatalos skilleket kaptak a kódoló AI-ügynökök"
description: "A Storybook 11 négy skillt ad a kódoló ügynököknek, és stabil lett a CSF 4 formátum. A régi tesztfuttató viszont már nem működik az új verzióval."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, web-development, programming]
date: 2026-12-24 07:07
image: /articles/storybook-11-agent-skills/share-hu.jpg
---

A Storybookot karbantartó Chromatic kiadta a nyílt forráskódú eszköz 11-es verzióját, amellyel felületi komponenseket lehet fejleszteni és tesztelni. A legfontosabb újdonság a kódoló AI-ügynököknek szánt hivatalos skillcsomag, írta december 21-én az InfoQ. A csapat ma már emberek és ügynökök közös műhelyeként írja le a Storybookot.

## Négy skill az ügynököknek

A skill olyan utasításcsomag, amelyet az ügynök akkor tölt be, amikor egy adott feladathoz szüksége van rá. A Storybook 11-ben négy ilyen van:

- `component-docs`: komponensek dokumentálása
- `write-stories`: storyk írása, vagyis olyan példáké, amelyek a komponenst különböző állapotokban mutatják
- `test-stories`: a storyk tesztelése
- `ui-review`: a felület átnézése

A Claude Code-hoz és a Codexhez hivatalos bővítmény készült, a skillek pedig a skills.sh oldalról is telepíthetők. A legtöbbjükhöz nem kell futnia a Storybooknak. A `ui-review` futó fejlesztői szervert igényel, ezt az ügynök maga is el tudja indítani.

A teszteléshez Vite és a Vitest kiegészítő kell, az akadálymentességi ellenőrzéshez pedig az ahhoz tartozó kiegészítő is.

Az új `storybook tools` paranccsal ezek a funkciók parancssorból is elérhetők. A Storybook 10-ből ismert MCP-szerver megmaradt, de a legtöbb helyi környezethez a csapat inkább a skilleket ajánlja.

## A számok a gyártótól származnak

A Chromatic 650 futtatásból álló mérést tett közzé, amely az Opus 5 modellel készült. A cég szerint az ügynökök akár 41%-kal gyorsabban végeztek, akár 31%-kal kevesebb tokent használtak, és akár 16%-kal kevesebb kódot írtak. A komponensek újrafelhasználásakor nagyjából feleannyit hibáztak.

Az InfoQ jelzi, hogy ezek a csapat saját eredményei, és más projektekre nem biztos, hogy érvényesek. Az „akár” szó ráadásul a legjobb értéket jelöli, a jellemző javulás ennél kisebb.

## Mi változott a keretrendszerben

A CSF 4, vagyis a storyk leírására használt formátum új változata előzetesből stabil lett. A CSF 3 típusmegadásait gyártófüggvények váltják fel, a kiegészítők pedig saját típusos paramétereket adhatnak hozzá.

Az egyes keretrendszerek támogatása is módosult:

- **React:** a dokumentációt a `react-docgen` helyett a `react-component-meta` állítja elő.
- **Vue:** mostantól a `vue-component-meta` csomagot használja.
- **Angular:** új csomag a `@storybook/angular-vite`, amely az Analog.js karbantartóival és az Angular Core csapatával közösen készült.
- **Svelte:** alapszinten támogatott keretrendszer lett, Svelte 5 és SvelteKit 3 támogatással.
- **Astro:** a támogatást a közösség adja a Storybook Astro projekttel.

## Mi törhet el a frissítéskor

A frissítés az `npx storybook@latest upgrade` paranccsal indul. A storykat ezután az `npx storybook automigrate csf-factories` alakítja át.

A legnagyobb akadály a `@storybook/test-runner`, amely nem működik együtt a 11-es verzióval. Aki ezt használja, annak át kell állnia a `@storybook/addon-vitest` csomagra. Megszűnt az `argTypeTargetsV7` és a `disallowImplicitActionsInRenderV8` kapcsoló, a `parameters.componentSubtitle` helye pedig mostantól `parameters.docs.subtitle`.

## Mit jelent ez a vállalkozásodnak

Ha a fejlesztőid AI-ügynököket használnak, egy rendben tartott komponenskönyvtár segíthet abban, hogy az ügynök ne írjon új gombot, amikor már van egy. Ez ellenőrzési időt spórol, és egységes marad a felület.

A frissítést először külön ágon próbáljátok ki, és nézzétek meg, hogy az automatikus tesztek a régi tesztfuttatóra épülnek-e. A skillek hatását a saját feladataitokon mérjétek le, mielőtt a közölt százalékokkal számoltok.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/storybook-11-agent-skills/)
