---
title: "Renderelés előtt hibákat keres a Blender-jelenetekben a CG General"
description: "A bővítmény javaslatokat ad, de magától semmit sem módosít."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, kreatív eszközök, 3D-grafika, Blender]
date: 2026-12-06 19:15
---

A CG General új Blender-bővítménycsomag, amely még renderelés előtt problémákat keres a 3D-s jelenetben. Muhammad Haris Saleem egyszemélyes 3D-s alkotó készítette főállása mellett, írta a BlenderNation december 6-án. A projekt jelmondata szerint a cél az, hogy renderelés előtt kiderüljön, mi a hiba.

## Triage: 98 ellenőrzés

A fő eszköz a Triage. Körülbelül 98 ellenőrzést futtat a teljesítmény, a geometria, az anyagok, a fények, a renderbeállítások, a jelenet rendezettsége, valamint az animáció és a rigging terén. Az eredményeket súlyosság szerint rangsorolja. A Triage csak diagnosztizál, semmit sem változtat meg. Az ellenőrzések helyben futnak, és egy opcionális, Insights nevű AI-funkció csoportosítja a találatokat, és kiváltó okokat javasol.

A Triage külön is megvásárolható a Superhive piactéren. A BlenderNation szerint ott önálló, teljesen helyben futó változatként érhető el, fiók és AI nélkül.

## Lighting Doctor

A második eszköz, a Lighting Doctor a fejlesztő által specialistáknak nevezett eszközök közül az első. Lerendereli a jelenetet, elemzi a fényt, a témát és a kamerát, majd konkrét változtatásokat javasol a fényekre, például a szögükre vagy a távolságukra, magyarázattal együtt. A BlenderNation szerint minden javaslatot el lehet fogadni vagy ki lehet hagyni, így semmi sem módosul automatikusan. A Lighting Doctorhoz internetkapcsolat kell.

## AI és adatvédelem

Az AI-funkciók az Anthropic Claude modelljét használják kereskedelmi API-n keresztül. A projekt weboldala szerint a Lighting Doctor egy renderelt előnézetet és a jelenet strukturált összefoglalóját küldi el, a Triage Insights funkciója csak az összefoglalót. Magát a .blend fájlt soha nem tölti fel. Az oldal szerint az Anthropic alapból nem tanít ezeken az adatokon, és 30 napon belül törli őket.

## Ár

Előfizetés nincs. A Triage 14,99 dollár, és 50 konzultációt tartalmaz, ezeket csak az AI-funkciók használják. A teljes CG General csomag 39,99 dollár, 200 konzultációval, és minden jövőbeli specialistát felár nélkül tartalmaz. Az első tíz vásárló 25 százalék kedvezményt kap, és 60 napon belül visszatérítés kérhető. A bővítményekhez Blender 4.2 LTS vagy újabb kell, és Cycles-szal és EEVEE-vel is működnek.

A csomag a [cggeneral.net](https://cggeneral.net/) oldalon érhető el.

Forrás: [BlenderNation](https://www.blendernation.com/2026/12/06/cg-general-a-diagnostic-add-on-that-finds-whats-wrong-with-your-scene-before-you-render-it/), 2026. december 6.
