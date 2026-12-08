---
title: "JSON-receptekből készít low-poly játékkellékeket Blenderben a lodsmith"
description: "Az ingyenes, Apache-2.0 licencű bővítmény helyben fut."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, kreatív eszközök, 3D-grafika, játékfejlesztés]
date: 2026-12-06 10:15
---

A lodsmith ingyenes, nyílt forráskódú Blender-bővítmény, amely egyszerű JSON-receptekből épít alacsony poligonszámú kellékeket független játékokhoz, teljesen a felhasználó saját gépén. A BlenderNation december 6-án írt róla. A bővítmény Apache-2.0 licenc alatt jelent meg, a kódja a GitHubon, a saengha fiók alatt érhető el.

## Receptek modellezés helyett

Az ötlet egyszerű. A felhasználó telepíti a bővítményt, kiválaszt egy receptet, például egy ládát, és megnyomja a Build gombot. Az eredmény elnevezett hálórészek sora ismert háromszögkerettel, készen egy játékmotor számára. A BlenderNation szerint a gyűjteményben már 136 recept van 18 tematikus készletben, például kocsma, kovácsműhely és tábor. A projekt leírása tervezési, építési, ellenőrzési és exportálási műveleteket, a tárgyakat a talajhoz igazító eszközt és egy parancssori felületet is felsorol receptek létrehozásához, ellenőrzéséhez és kombinálásához.

Minden recept egyetlen JSON fájl. A háromszögcél a részek számához kötődik, és az építés külön, elnevezett részeket hoz létre, például egy láda fedelét, egyetlen összeolvasztott háló helyett. Így a kellékek később könnyebben szerkeszthetők, animálhatók vagy cserélhetők. Az ellenőrző lépés a neveket és a háromszögszámot vizsgálja, a kész kellékek pedig GLB fájlként exportálhatók, ami a játékmotorok és a web elterjedt formátuma.

## Helyi és kiszámítható

A projekt hangsúlyozza, mit nem csinál. A lodsmith nem hív felhős hálógeneráló API-kat, például a Rodint, a Tripót vagy a Hunyuant, és nem enged egy modellt tetszőleges Blender Python kódot futtatni a felhasználó jelenetében. Sok újabb 3D-s AI-eszköz vagy online hálógenerátoroknak küldi a kéréseket, vagy egy nyelvi modellel íratja és futtatja a szkripteket a Blenderben. A lodsmith ehelyett minden kelléket rögzített, olvasható receptből épít, így az eredmény mindig ugyanaz, és semmi sem hagyja el a gépet.

A tervező funkciója kulcsszó-egyeztető, nem nyelvi modell. A leírás szerint a jövőben helyi, nyílt forráskódú LLM-tervező is érkezik, valamint egy csapatoknak szóló, hosztolt könyvtár.

## Könnyű hozzájárulni

Az első hozzájárulás a projekthez mindössze egy JSON fájl, Python-kódot nem kell szerkeszteni. Ez megkönnyíti a játékgrafikusok dolgát, ha saját kellékeiket szeretnék a közös gyűjteményhez adni. A bővítményhez Blender 4.2 vagy újabb kell.

A forráskód és a telepítési útmutató a [GitHubon](https://github.com/saengha/lodsmith) található.

Forrás: [BlenderNation](https://www.blendernation.com/2026/12/06/lodsmith-local-low-poly-game-props-from-json-recipes/), 2026. december 6.
