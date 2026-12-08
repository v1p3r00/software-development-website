---
title: "Megjelent az OpenEuroLLM első nyílt modellje, a Prelude 9B"
description: "A csak szöveges alapmodellt kb. 10 billió tokenen, 35 nyelven tanították."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Szuperszámítógép-sorok egy NASA-létesítményben"
coverCredit: "Fotó: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [ai-hírek, ai-modellek]
date: 2026-12-17 18:00
---

Az uniós finanszírozású OpenEuroLLM projekt, amely nyílt európai nyelvi modelleket fejleszt, kiadta első hivatalos modelljét, a Prelude 9B-t. Ez egy csak szöveges alapmodell, nagyjából 9 milliárd paraméterrel, amelyet körülbelül 10 billió tokenen tanítottak 35 nyelven, és Apache 2.0 licenccel jelent meg.

## Hogyan készült

A Prelude 9B-t az olaszországi CINECA Leonardo szuperszámítógépén tanították, 1024 GPU-val. Felépítése szorosan követi az Alibaba Qwen 3 modelljét: sűrű, csak dekóderből álló modell 36 réteggel. A csapat saját tokenizálót tanított az európai nyelvekhez, 256 000 tokenes szókinccsel, és egy 128 000 tokenes változatot is kínál. A tanítás 4000 tokenes kontextussal folyt, ezt később 256 000-re bővítették.

A tanítóadatok nyilvános gyűjteményekből származnak, köztük a DCLM, a Nemotron-CC, a FinePDFs, a HPLT 3.0, a Starcoder, a MegaMath és a FineMath. Az adatok nagyjából 80 százaléka angol szöveg, matematika és kód, 20 százaléka más nyelvek. A modell tudása 2025 végéig terjed.

## Teljesen nyílt

A licenc nem csak a modellsúlyokra vonatkozik. Az OpenEuroLLM kiadta az alapmodellt, a záró tanítási szakasz előtti és utáni ellenőrzőpontokat, a köztes ellenőrzőpontokat, a tanítási beállításokat és kódot, a tanítási naplókat és az értékelési eredményeket. A korábbi szakasz adatai már elérhetők, a záró szakaszé még csomagolás alatt van, és hamarosan érkezik. A modell olyan elterjedt eszközökkel működik, mint a Hugging Face transformers, a vLLM és az SGLang.

## Mennyire jó

A bejelentés nem közöl kiemelt pontszámokat. Azt írja, hogy a többnyelvű eredmények olyan teszteken, mint a Belebele, a Global MMLU és az xHellaSwag, következetesen a vizsgált nyílt modellek legerősebbjei közé tartoznak, angolul pedig nagyjából versenyképes a hasonló méretű, teljesen nyílt modellekkel. Részletes értékelés németre, norvégra és finnre készült.

## Korlátok

A Prelude 9B alapmodell, nem csevegőasszisztens. Nincs biztonsági hangolása, nem utasítja el a káros kéréseket, nem tud beszélgetni, és eszközöket sem használ. Azokon a nyelveken a legjobb, amelyekből sok tanítóadat van. A csapat finomhangolásra szánt kutatási alapnak nevezi, és a következő hetekre utasításkövető változatot ígér.

Az OpenEuroLLM-et az EU Digitális Európa programja társfinanszírozza. A projekt az EU hivatalos nyelveit célozza, köztük a magyart és a szlovákot.

Forrás: [OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement), 2026. december 3.
