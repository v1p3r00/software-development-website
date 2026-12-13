---
title: "Nyílt forráskódú Counter-Strike 2 újraírás ért el 945 ezer összesített FPS-t egyetlen Nvidia GPU-n"
description: "Az MIT-licences cs2.c C, C++ és CUDA nyelven építi újra a CS2 pályáit és fizikáját. A rekordszám 64x64 pixeles, párhuzamos futtatásból jön, MI-tanításhoz."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gamer PC világító alkatrészekkel, üveg oldallap mögött"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-hírek, játékok, nyílt forráskód, mesterséges intelligencia]
date: 2026-12-13 07:43
image: /articles/cs2-rewrite-945000-fps/share-hu.jpg
---

Elliot Arledge fejlesztő közzétette a cs2.c nevű projektet, amely a Valve Counter-Strike 2 című játékának független, C, C++ és Nvidia CUDA nyelven írt újraalkotása. A fejlesztő szerint egyetlen Nvidia RTX PRO 6000 Blackwell kártyán nagyjából 945 ezer képkocka per másodperces teljesítményt ér el. A projektet az X-en mutatták be, a Wccftech szombaton számolt be róla. A kód MIT-licenccel érhető el a GitHubon.

A számot érdemes helyén kezelni. Ez nem egyetlen játékmenet képfrissítése, hanem több ezer apró, párhuzamosan futó szimuláció együttes teljesítménye 64x64 pixeles felbontáson. A projekt célja MI-ágensek tanítása, nem a játék.

## Mit épít újra a projekt

A GitHub-leírás szerint a cs2.c egy tisztaszobás módszerrel készült motor és sugárkövető renderer, amely a Counter-Strike 2 egyes részeit valósítja meg újra. Támogatja mind a hét Active Duty versenypályát és 492 csomagolt 3D-modellt. Újraalkotja a 64 Hz-es mozgást, a harcot, a fegyverek visszarúgását és a gránátfizikát, és GPU-s csontanimációt, valamint a Valve fény- és utófeldolgozási adatait is kezeli.

A renderelés két úton fut: egy tisztán CUDA-alapú rendereren és egy Nvidia OptiX 9-re épülő ágon, amely az RTX kártyák RT-magjait használja. A tárolóban egy élő, 64 Hz-es interaktív szerver és egy C nyelvű programkönyvtár is van.

A projekt nem tartalmaz Valve-kódot, pályát, modellt vagy textúrát. A valódi pályák fordításához saját, Steamen telepített Counter-Strike 2 kell. Hardverként Ampere, Ada, Hopper vagy Blackwell generációs Nvidia GPU szükséges.

## Hogyan kell olvasni a mérést

A közzétett táblázat jól mutatja, milyen gyorsan esik a teljesítmény a felbontással. A Dust2 pályán az OptiX ág 64x64-en 944 606, 128x128-on 305 424, 256x256-on 90 899 FPS-t ér el. Az Inferno ugyanezeken a méreteken 743 471, 250 572 és 76 474 FPS. 720p-n, teljes minőségben a natív rendererrel a Dust2 441, az Inferno 389 FPS-re esik vissza.

A Wccftech által idézett mérési dokumentáció szerint a csúcsérték nagyjából 29 519 egyidejű, egyenként 32 FPS-sel futó Dust2-szimulációnak felel meg, környezetenként körülbelül 16 KB videomemóriával, a közös erőforrásokat nem számolva.

A leírás azt is méri, mennyire hasonlít a kép a valódi játékra. Valós CS2-képkockákkal összevetve a teljes 720p-s renderer nagyjából 18,2 és 20,6 dB közötti PSNR-t ér el, amit a fejlesztő a HUD-elemeknek, a dinamikus fényeknek és a felvételek szinkronizálási gondjainak tulajdonít. A vizuális pontosság finomításához a Hugging Face-en elérhető CounterStrike-1K adatkészlet felvételeit használták.

A Wccftech nem említ független ellenőrzést, és maga is kiemeli, hogy a bolti játék ettől semmivel sem fog közelebb kerülni a millió FPS-hez.

## Miért készült

A megerősítéses tanuláshoz rengeteg tapasztalat kell. Ha egy kártyán egyszerre több tízezer meccspéldány fut, egy MI-ágens sokkal gyorsabban gyűjt tapasztalatot, mint egyetlen valódi játékkliensből. Ugyanez a logika áll a robotikában és a játék-MI kutatásban használt más GPU-gyorsított szimulátorok mögött is.

## Mit jelent ez neked

Játékosként semmi sem változik, a Counter-Strike 2 ugyanúgy fut, mint eddig. A játék-MI iránt érdeklődő fejlesztőknek és kutatóknak viszont a cs2.c nyílt kódbázis, amely megmutatja, meddig tolható a teljesítmény egy szűk célra írt, GPU-natív motorral. A kipróbáláshoz friss Nvidia kártya, a külön letöltendő OptiX 9 fejlécek és a játékfájlok legális példánya kell.

Forrás: [Wccftech](https://wccftech.com/developer-rewrites-counter-strike-2-from-scratch-achieves-a-mind-blowing-945000-fps-on-a-single-nvidia-gpu/), [cs2.c a GitHubon](https://github.com/Infatoshi/cs2.c)
