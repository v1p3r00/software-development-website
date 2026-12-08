---
title: "Az Ai2 kiadta a MolmoWeb 2 nyílt webes ágenseket"
description: "Az ágensek 4 és 27 milliárd paraméter közötti méretben érhetők el, súlyokkal és tanítóadattal."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-18 16:00
---

Az Allen Institute for AI (Ai2) kiadta a MolmoWeb 2-t, nyílt, képi alapú webes ügynökök családját, amelyek sok lépésből álló, hosszú böngészési feladatokat tudnak elvégezni. A december 2-án megjelent modellek weboldalak képernyőképeit nézik, és eldöntik, hová kattintsanak és mit gépeljenek be, nagyjából úgy, ahogy egy ember tenné.

## Három méret, élő weboldalakon tanítva

A MolmoWeb 2 három méretben érhető el, egy kompakt, 4 milliárd paraméteres modelltől a 27 milliárd paraméteresig, amely a legerősebb. Mindegyik a Qwen3.5-re épül, amely képeket és szöveget is ért. A tanítás két felügyelt finomhangolási szakaszból áll, ezt követi a megerősítéses tanulás valódi, élő weboldalakon. A megerősítéses tanulás során egy bírálómodell dönti el, hogy az ügynök teljesítette-e a feladatot. A teljes böngészési kísérletet egyetlen hívásban értékeli, nem képernyőképenként, ami alacsonyan tartja a költségeket. Az Ai2 szerint az aszinkron felépítés miatt minden tanítási lépés nagyjából háromszor gyorsabb.

A MolmoWebMix 2 nevű tanítóadat körülbelül 34 ezer böngészési felvételt tartalmaz. Az első változathoz képest több weboldalt, nehezebb feladatokat, több oldalon átívelő feladatokat és olyan példákat is tartalmaz, amikor az ügynöknek meg kell tagadnia a kérést.

## Eredmények

Az Online-Mind2Web teszten a 27 milliárd paraméteres modell sikerességi aránya a finomhangolás utáni 64,8 százalékról a megerősítéses tanulás után 75,3 százalékra nőtt. Az Odysseys teszten a teljesen elvégzett feladatok aránya 37,8-ról 46,0 százalékra emelkedett, ami több a Claude Opus 4.6-nál jelentett 44,5 százaléknál. A WebVoyager teszten 94,2 százalékot ért el, közel a GLM-5.3-Flash 95,4 százalékához. A kis, 4 milliárd paraméteres modell 60,3 százalékot ér el az Online-Mind2Web teszten.

Nagyjából 4000 rövid elutasítási példa hozzáadásával a nagy modell elutasítási aránya a káros kéréseknél a WebTailBench-Refusals teszten 61,9-ről 95,5 százalékra nőtt, és ez a megerősítéses tanulás után is megmaradt.

Az Ai2 közzétette a modellsúlyokat, a tanítóadatokat, egy technikai jelentést, a GitHubon pedig az adatfeldolgozó folyamatot, a tanítókódot és az értékelő eszközöket. Nyilvános bemutató a molmoweb.allen.ai címen fut.

Forrás: [Hugging Face](https://huggingface.co/blog/allenai/molmoweb2), 2026. december 2.
