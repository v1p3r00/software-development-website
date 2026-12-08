---
title: "A MiniMax kiadta 2,74 billió paraméteres nyílt M4 modelljét"
description: "A multimodális modell 66 milliárd aktív paraméterrel és egymillió tokenes kontextussal dolgozik."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [ai-hírek, ai-modellek]
date: 2026-12-17 02:00
---

A sanghaji MiniMax MI-cég december 3-án bejelentette az M4-et, egy nagyon nagy, többféle adattípust kezelő modellt 2,74 billió paraméterrel, amelyből tokenenként 66 milliárd aktív. Egymillió tokenes kontextust kezel. A MiniMax nyílt súlyú modellnek nevezi az M4-et, de a megjelenéskor csak a fizetős API-n és programozói előfizetéseken keresztül volt elérhető. A cég szerint a modellsúlyokat hamarosan kiadja, de dátumot és licencet nem közölt.

## Kínai chipekre tervezve

Az M4 szakértőkeverék-modell, jóval nagyobb, mint az elődei, az M3 és az M3.1-Flash, amelyek összesen 428 milliárd paramétert tartalmaztak. A VentureBeat szerint új ritka figyelmi megoldást használ, a MiniMax Sparse Attention 2-t, amely négyszer kisebbre csökkenti a memóriagyorsítótárat, és egy hosszú beszélgetés régebbi részeit SSD-tárolóra tudja kiírni. A MiniMax szerint ez nyolcszor gyorsabb dekódolást ad, mint az első ritka figyelmi megoldása.

A modellt a Huawei Ascend 950DT gyorsítójára hangolták, amelyen a MiniMax szerint chipenként másodpercenként 1589 tokent ér el, valamint az Alibaba T-Head Zhenwu M890 rendszereire. Mivel az amerikai exportkorlátozások korlátozzák a hozzáférést az Nvidia legjobb chipjeihez, a kínai laborok egyre inkább hazai hardverre tervezik a modelljeiket.

## Teszteredmények

A MiniMax szerint az M4 78 oldalas technikai jelentésében a 30 értékelésből 27-ben a legjobb nyílt súlyú eredményt éri el. A legjobb zárt modellekhez képest egyes területeken közel jár, másokban lemarad. Az OSWorld számítógép-használati teszten 80,0 pontot ért el, a Claude Opus 5.5 81,8-at. A SWE-Marathon programozási teszten 44,0-t, szemben az Opus 5.5 72,5 és a Gemini 4 Neon 58,3 pontjával. A Frontier Finance teszten 64,1 pontot ért el, megelőzve az Opus 5.5 57,2 pontját. Ezek a MiniMax saját adatai, független ellenőrzésük nincs.

## Ár

Az API millió bemeneti tokenenként 0,80 dollárba, millió kimeneti tokenenként 3,10 dollárba kerül. A VentureBeat számítása szerint a Claude Opus 5.5 kimenete 6,5-ször, a GPT-6.2 Solé 3,2-szer drágább. Az előfizetések évi 220 dollártól indulnak, és működnek a Claude Code, a Codex CLI, a Cursor és az OpenCode eszközökkel.

## Korlátok

A MiniMax megjegyzi, hogy asztali ügynökei rutinfeladatokban lassabbak lehetnek az embernél. Amíg a modellsúlyok és a licenc nem jelennek meg, a fejlesztők nem futtathatják az M4-et saját hardveren. A korábbi M3 licence külön kereskedelmi licencet írt elő az évi 20 millió dollárnál nagyobb bevételű cégeknek.

Forrás: [GitHub](https://github.com/MiniMax-AI/MiniMax-M4), 2026. december 3.
