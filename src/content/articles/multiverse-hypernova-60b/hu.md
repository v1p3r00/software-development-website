---
title: "Ingyenes, tömörített HyperNova 60B modellt adott ki a Multiverse Computing"
description: "A spanyol startup a Hugging Face-en tette közzé."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Szuperszámítógép-sorok egy NASA-létesítményben"
coverCredit: "Fotó: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-hírek, AI, nyílt forráskód]
date: 2026-02-25 02:15
---

A spanyol Multiverse Computing MI-startup ingyenesen közzétette tömörített nyelvi modelljének új változatát, a HyperNova 60B 2602-t a Hugging Face-en. A TechCrunch 2026. február 24-én számolt be róla. A modell az OpenAI nyílt súlyú gpt-oss-120b modelljének tömörített, nagyjából feleakkora változata.

## Hogyan készült

A Multiverse a HyperNovát CompactifAI nevű tömörítési technológiájával készítette, amelyet a TechCrunch a kvantumszámítástechnika által ihletettnek ír le. A módszer úgy alakítja át a modell súlyait, hogy kevesebb memóriát igényeljen, miközben a lehető legtöbbet megőriz a képességeiből. A Hugging Face-en közzétett modellkártya szerint a HyperNova 60B nagyjából 60 milliárd paraméteres, ebből mixture-of-experts felépítésében egyszerre 4,8 milliárd aktív. Az eredeti gpt-oss-120b 117 milliárd paraméteres, 5,1 milliárd aktívval. A HyperNova súlyai mintegy 32 GB-ot foglalnak, az eredeti 65 GB-jával szemben.

A modell Apache 2.0 licenccel jelent meg, amely kereskedelmi felhasználást is enged. A gpt-osshoz hasonlóan a rendszerpromptban alacsony, közepes vagy magas gondolkodási szint állítható be.

## Mennyire közelíti meg az eredetit

A Multiverse szerint modelljei kisebbek, de majdnem ugyanolyan erősek és pontosak. A Hugging Face teszttáblázata megmutatja, mennyi vész el. A HyperNova a BFCL v4 eszközhívási teszten 62 pontot ér el a gpt-oss-120b 64-ével szemben, a LiveCodeBench-en 64-et 66 helyett, az MMLU-Prón 74-et 78 helyett, az AIME25-ön 76-ot 80 helyett. A GPQA Diamondon mindkettő 69 pontos. A legnagyobb a különbség a Tau2-bench Telecom (61 a 68-cal szemben) és a Terminal Bench (16 a 22-vel szemben) teszteken.

Cserébe a modell gyorsabb. A Multiverse egyetlen Nvidia H200 GPU-n, 128 párhuzamos kéréssel végzett tesztjében a HyperNova másodpercenként nagyjából 5359 tokent állított elő, a gpt-oss-120b 3821-ével szemben. A TechCrunch kisebb memóriahasználatot és késleltetést, valamint jobb eszközhívást és ügynökös kódolást említett. A Multiverse azt is állítja, hogy a HyperNova jobb a Mistral Large 3-nál, ezt a TechCrunch nem ellenőrizte.

## A cég

A San Sebastián-i Multiverse úgy pozicionálja magát, mint amely szuverén megoldásokat tud nyújtani az MI teljes vertikumában. 2025-ben jelentette be 215 millió dolláros B sorozatú körét. A Bloomberg szerint a cég mintegy 500 millió eurót gyűjt 1,5 milliárd eurót meghaladó értékeléssel. A Multiverse megerősítette, hogy folynak a tárgyalások, de az összegről, az értékelésről és a 100 millió eurós éves ismétlődő bevételről szóló hírekről nem nyilatkozott.

## Miért fontos

A kisebb modelleket olcsóbb futtatni, és kevesebb GPU-n is elférnek, ami azoknak a cégeknek fontos, amelyek maguk akarnak modelleket üzemeltetni. Egy ingyenes, megengedő licencű tömörített modellel a fejlesztők közvetlenül kipróbálhatják ezt a megtakarítást.
Erről írt még: [Hugging Face](https://huggingface.co/MultiverseComputingCAI/Hypernova-60B-2602)

Forrás: [TechCrunch](https://techcrunch.com/2026/02/24/spanish-soonicorn-multiverse-computing-releases-free-compressed-ai-model/), 2026. február 25.
