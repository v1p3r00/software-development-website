---
title: "A Google kiadta a MedGemma 2 nyílt, offline is futó egészségügyi modellt"
description: "A Gemma 4-re épülő modell szerver- és eszközoldali méretben is elérhető."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Archív fotó egy laboratóriumról a Fortepan gyűjteményéből"
coverCredit: "Fotó: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [ai-hírek, tudomány]
date: 2026-12-14 00:00
---

A Google kiadta a MedGemma 2-t, az egészségügyi és orvosi fejlesztőknek szánt nyílt AI-modelljei új változatát. A modelleket december 3-án jelentették be a Google Research blogján. A Gemma 4-re épülnek, és két méretben érhetők el: az egyik kórházi szerverekre készült, a másik elég kicsi ahhoz, hogy internet nélkül, telefonon fusson.

## Két méret

A nagyobb, MedGemma 2 26B egy mixture-of-experts modell, összesen 26 milliárd paraméterrel, amelyből tokenenként nagyjából 4 milliárd aktív. 16 bites pontosságon körülbelül 58 GB memóriát igényel, és egyetlen, legalább 80 GB-os GPU kell hozzá, például H100, A100 vagy RTX PRO 6000. A Google kórházi szervereken, privát felhőben vagy helyi gépeken számol vele.

A kisebb E4B modell tényleges mérete 4 milliárd paraméter. 16 biten nagyjából 18 GB kell neki, és elfut egy 24 GB-os GPU-n vagy egy legalább 24 GB memóriás MacBook Prón. Egy 4 és 8 bites tömörített változata körülbelül 4-5 GB, és a LiteRT-LM segítségével fut androidos és iOS-es telefonokon, tableteken és asztali gépeken. A Google példaként a Pixel 11 Prót és a Samsung Galaxy S26-ot említi. Így a modell internet nélkül is használható, a betegadatoknak pedig nem kell elhagyniuk az eszközt.

## Mire képes

Mindkét modell képet és szöveget fogad, és szövegben válaszol. Kezel kétdimenziós orvosi képeket, klinikai hangfelvételeket, szöveget és FHIR egészségügyi rekordokat. Újdonság az ügynökszerű működés: a modellek eszközöket hívhatnak meg az elektronikus betegdokumentációk és a képalkotó rendszerek eléréséhez, Python-kódot írhatnak klinikai számításokhoz, és hivatkozhatnak a nekik megadott forrásokra.

A Google javulást mért a sima Gemma 4-hez képest. Az orvosi számításokat vizsgáló MedCalc-Bench-Verified teszten az E4B modell 56, a 26B modell 10 százalékkal lett jobb. Az AgentEHR teszten a 26B modell F1-pontszáma 31 százalékkal, az E4B modellé több mint két és félszeresére nőtt.

## Elérhetőség és korlátok

A modellek a Hugging Face-en és a Google Cloud Model Gardenjében érhetők el, és működnek a Transformers, a vLLM, az Ollama, az Unsloth, a llama.cpp és az MLX keretrendszerrel. A használatra a Google Health AI Developer Foundations feltételei vonatkoznak.

A Google hangsúlyozza, hogy a MedGemma 2 nem arra készült, hogy közvetlenül klinikai diagnózist, betegellátási döntéseket vagy kezelési javaslatokat alapozzon meg. A fejlesztőknek minden felhasználási célra ellenőrizniük és igazítaniuk kell. A Google szerint a 2025-ben megjelent első MedGemmát több mint 10 milliószor töltötték le, és több mint 1000 származtatott modell készült belőle.

Forrás: [Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/), 2026. december 3.
