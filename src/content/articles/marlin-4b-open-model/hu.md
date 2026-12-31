---
title: "Marlin-4B: 2,6 GB-os nyílt modell, amely a fejlesztői szerint nagyobbakat is megelőz"
description: "A Simeron Technologies Apache 2.0 licenccel adta ki. Az eredmények a cég saját méréseiből származnak, és a Gemma 4 12B ezek szerint is jobb nála."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Szuperszámítógép-szekrények egy számítóközpontban"
coverCredit: "Fotó: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-hírek, ai]
date: 2026-12-31 07:21
image: /articles/marlin-4b-open-model/share-hu.jpg
---

A Simeron Technologies kiadta a Marlint, egy kis méretű nyílt AI-modellekből álló családot, a kódjával és egy tanulmánnyal együtt. A fő modell, a Marlin-4B tömörítve 2,6 GB, és laptopon való futtatásra szánják. Konstantinos Sarantinos és Gregory Sarantinos tanulmánya 2026. december 23-án került fel az arXivra.

Az alábbi teljesítményadatok mind a fejlesztőktől származnak. December 30-ig nem találtunk független tesztet a modellekről.

## A három modell

A Simeron meglévő nyílt modellekből indult ki, és a saját módszerével tanította tovább őket:

- **Marlin-4B:** a Qwen3.5-4B-re épül, legfeljebb 256 ezer tokenes szövegkörnyezetet kezel, és Apache 2.0 licencű.
- **Marlin-9B:** a Qwen3.5-9B-re épül, tömörítve 5,3 GB, a licence ugyanaz.
- **Marlin-4B-Dory:** az NVIDIA Dory 2.0-4B modelljére épül, nagyjából 2,5 GB, a licence OpenMDW-1.1.

Az Apache 2.0 engedi az üzleti felhasználást és a módosítást.

## Mit állítanak a fejlesztők

A projekt oldala szerint a Marlin-4B hat teszten átlagosan 66 százalékot ért el. A programozási feladatokból álló HumanEvalon 86,6, a MATH-500 matematikai teszten 71,8, az egyetemi szintű természettudományos kérdéseket tartalmazó GPQA Diamondon 54 százalék az eredménye. A nehezebb programozási tesztnek számító LiveCodeBench v6-on 27,4 százalékot kapott.

A fejlesztők szerint a 4B-s modell ezzel átlagban megelőzi a Ministral 3 14B-t és a Devstral Small 2 24B-t. A Gemma 4 12B viszont ugyanezen az oldalon 78 százalékkal egyértelműen jobb.

A sebességnél másodpercenként 114,9 tokent adnak meg egy Apple M4 Maxon, és nagyjából 60-at a Google ingyenes Colab szolgáltatásában elérhető T4 videokártyán.

## Hogyan működik

A módszer az úgynevezett hurkolt nyelvi modellekhez készült. Ezek nem további rétegeket kapnak, hanem többször átfuttatják a tokent ugyanazokon a rétegeken, és így memóriát takarítanak meg. A tanulmány szerint az ilyen modellek elbuknak a két egymásra épülő lépést igénylő kérdéseken, ha azonnal, a gondolatmenet leírása nélkül kell válaszolniuk. Ilyen típusú kérdés például az, hogy hol született egy adott könyv szerzője.

A Marlin minden átfutás eredményét egy kis külön memóriába menti, amelyet a következő átfutás el tud olvasni. Ehhez nem kellenek új paraméterek. A szerzők rövid továbbtanítás után 95,5-99,6 százalékos pontosságról számolnak be négy nyílt hurkolt modellen, a tanítás során nem látott kétlépéses kérdéseknél.

## Mire figyelj

A projekt oldalán nincs szó a modell korlátairól. Az összehasonlítás egyetlen beállítással készült, a modellek közvetlenül, gondolkodó mód nélkül válaszoltak. A nagyobb modellek más beállítással jobban teljesíthetnek. Az arXivra feltöltött tanulmányokat nem feltétlenül ellenőrizték független szakértők.

## Mit jelent ez a vállalkozásodnak

Egy ekkora modell a saját gépeden is elfut, így a beadott szövegnek nem kell elhagynia a céget. Egyszerű munkákra lehet jó, például e-mailek válogatására, rövid válaszok fogalmazására vagy adatok kigyűjtésére dokumentumokból.

- **Először próbáld ki.** A projekt oldala az LM Studio nevű asztali programot ajánlja, de van kipróbálható demó és Colab-jegyzetfüzet is.
- **A saját feladataidon teszteld.** Vegyél 20 valódi példát, köztük magyar nyelvűeket. A közzétett eredmények a magyar tudásáról semmit sem mondanak.
- **Ellenőrizd a tényeket.** Egy kis modell kevesebbet tud, mint egy nagy. Add meg neki a forrásszöveget, az eredményt pedig nézze át ember.

Forrás: [Simeron a GitHubon](https://github.com/simeronAI/marlin), [arXiv](https://arxiv.org/abs/2612.39723)
