---
title: "Az Ai2 Molmo 3 térérzéket ad egy nyílt képi modellnek"
description: "A nyílt látás-nyelv modellek távolságot, felületi irányt és nézetek közti egyezést becsülnek."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-hírek, ai-modellek]
date: 2026-12-18 08:00
---

Az Allen Institute for AI (Ai2) december 3-án kiadta a Molmo 3-at, nyílt képi-nyelvi modellek családját, amelyeket a háromdimenziós tér megértésére tanítottak. A modellek a képek és videók leírásán túl meg tudják becsülni, milyen messze van egy tárgy, merre néz egy felület, és hol látszik ugyanaz a pont különböző szögből készült fotókon.

## Két méret, minden nyílt

A Molmo 3 4 milliárd és 8 milliárd paraméteres változatban jelent meg. Az Ai2 közzétette a modellsúlyokat, a tanítóadatokat, a GitHubon a kódot és egy technikai jelentést, a modellek pedig az Ai2 Playgroundban ki is próbálhatók. Ez az Ai2 „Beyond the Model” csomagjának negyedik, utolsó kiadása.

A tanítás két szakaszban zajlott: előbb a képi készségek, aztán videós, több képből álló, valamint új geometriai és robotikai adatok következtek. A modellek összesen 22,32 millió egyedi tanítópéldát láttak. Az Ai2 ehhez 11 új adatkészletet készített, köztük a DepthPoints, a NormPoints és a MultiViewPoints nevűt. A címkék ellenőrzéséhez a csapat több mint 30 forrás-adatkészletet használt mélységkamerákból, LiDAR-ból, sztereó videókból és szimulációkból. Az elfogadott felületirány-címkék mediánhibája a lézeres mérésekhez képest 0,79 fok volt.

## Mire képes

A modellek rá tudnak mutatni tárgyakra, külön szegmentáló modell nélkül rajzolnak szegmentációs maszkot, szöveges leírásból 3D-s befoglaló dobozt helyeznek el, és mélységtérképet is kaphatnak bemenetként. Azt is meg tudják mondani, ha valami nincs a képen, ahelyett hogy találgatnának.

## Teszteredmények

A 17 adatkészletet lefedő Depth-Eval teszten a 8B-s modell 83,0 pontot ért el, a Google Gemini 4 Argon 62,0-t. A Distance-Evalon 76,0 százalékot, a 4B-s modell 77,3 százalékot ért el, szemben a Gemini 4 Argon 58,3 és a GPT-6 Astra 55,2 százalékával. Egy háromdimenziós, több nézőpontú mutatási teszten a 8B-s modell 66,6 pontot kapott, a legjobb zárt modell, a GPT-6 Astra 12,3-at. A felületirány-becslésben megelőzte a Metric3D v2 nevű specializált eszközt, 74,7 százalék a 72,4-gyel szemben.

A Molmo 3 nem mindenhol nyer. A CrossPoint párosítási teszten a Gemini 4 Argon 92,2 százalékot ért el a 90,1-gyel szemben, szegmentálásban pedig a SACo/Gold teszten a Meta SAM 3 modellje továbbra is jobb.

## Robotok

Az Ai2 a 4B-s modellt egy robotvezérlő rendszer alapjaként is kipróbálta. A LIBERO teszten 98,2 százalékot ért el, a nehéz RoboTwin 2.0 feladatokon 28,7 százalékot, szemben a Qwen3.5-4B alap 16,3 százalékával. Az általános képi és videós készségek közel maradtak a Molmo 2 szintjéhez, hosszú videóknál kis visszaeséssel.

Forrás: [Hugging Face](https://huggingface.co/blog/allenai/molmo3), 2026. december 3.
