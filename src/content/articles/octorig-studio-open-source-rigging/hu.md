---
title: "Ingyenes karakterriggelő eszközkészlet Blenderhez az OctoRig Studio"
description: "Antonio J. Bergoños UniRig-alapú, helyben futó nyílt forrású eszközöket adott ki test- és arcanimációhoz."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, kreatív eszközök, 3D-grafika, nyílt forráskód]
date: 2026-12-06 06:45
---

Antonio J. Bergoños kiadta az OctoRig Studiót, egy ingyenes, nyílt forráskódú, helyben futó eszközkészletet 3D-s karakterek riggeléséhez, valamint szerkeszthető test- és arcanimáció készítéséhez a Blenderben. A BlenderNation december 7-én írt a projektről. A UniRigre épül, egy kutatási modellre, amely automatikusan megjósolja a 3D-s karakterek csontvázát és súlyozását.

## Riggelés ellenőrzött lépésekben

A riggelés, vagyis a 3D modell csontvázzal való ellátása és annak meghatározása, hogyan mozog a háló az egyes csontokkal, a karakteres munka egyik legfárasztóbb része. Az OctoRig Studio szakaszokra bontja az automatikus riggelést. A felhasználó előkészít egy statikus GLB modellt, a UniRiggel megjósoltatja a csontvázat, átnézi, és csak ezután következtet a súlyozásra. Minden feladat rögzíti a fájlútvonalakat és a hasheket, és a csontvázat a hashe alapján jóvá kell hagyni a súlyozás előtt. Így egyértelmű, melyik csontvázváltozatra épül a végső rig, és nem keverednek össze észrevétlenül a fájlok.

## Test és arc

A testanimációhoz az OctoRig kifejezett csonthozzárendelést, szerkeszthető pózokat és elnevezett, kisütött animációs klipeket használ, és GLB és .blend fájlokat exportál. Az animációk kompatibilis rigek között is átvihetők, szintén kifejezett csonthozzárendeléssel.

Az archoz a felhasználó beállítja az állkapocs jellemző pontjait és a shape key elmozdulásokat, az eszközök pedig ezekből szerkeszthető arcvezérlőket készítenek a Blenderben. A projektben egy parancssori GLB-vizsgáló és egy böngészőben futó helyi megjelenítő is van.

## Követelmények és állapot

Minden helyben fut. Az automatikus riggeléshez külön UniRig környezet kell CUDA-val és PyTorch-csal, a gyakorlatban tehát Nvidia videokártya, és a modell checkpointjait a felhasználó maga tölti le. Az eszközökhöz Python 3.11 vagy újabb kell, a szerkesztési lépésekhez pedig Blender. A profilokat és az arc jellemző pontjait minden modellhez külön be kell állítani.

A fejlesztő nyíltan vállalja a projekt korai állapotát. A BlenderNation szerint a Blender-eszközöket eddig csak szintetikus rigeken tesztelték, és valódi karaktereken még művészi átnézésre szorulnak. Aki éles munkára használja, számítson arra, hogy az eredményeket kézzel ellenőriznie és javítania kell.

Az eredeti kód MIT-licenc alatt jelent meg, egyes Blender- és animációs modulok pedig GPL-3.0-or-later licencet használnak, ahogy a Blender-bővítményeknél szokásos. A forráskód a [GitHubon](https://github.com/Octonove/octorig-studio) érhető el, és van egy [projektoldal](https://invokard.com/tools/octorig) is.

Forrás: [BlenderNation](https://www.blendernation.com/2026/12/07/octorig-studio-an-open-source-unirig-blender-toolkit-for-body-and-facial-character-animation/), 2026. december 7.
