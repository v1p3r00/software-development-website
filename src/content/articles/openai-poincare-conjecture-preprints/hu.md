---
title: "OpenAI-preprintek cáfolnák a sima 4D Poincaré-sejtést"
description: "Hat lektorálatlan kézirat szerint léteznek egzotikus négydimenziós gömbök. Lean-bizonyítás is tartozik hozzájuk."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Archív fotó egy laboratóriumról a Fortepan gyűjteményéből"
coverCredit: "Fotó: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [ai-hírek, tudomány]
date: 2026-12-11 00:00
image: /articles/openai-poincare-conjecture-preprints/share-hu.jpg
---

Az OpenAI hat kéziratot tett közzé, amelyek azt állítják, hogy cáfolják a sima négydimenziós Poincaré-sejtést, a matematika egyik legismertebb nyitott problémáját. A tanulmányokat egy meg nem nevezett belső AI-modell készítette, és december 4-én jelentek meg az OpenAI nyilvános GitHub-os matematikai tárolójában, egy Lean bizonyításellenőrzővel készült formális bizonyítással együtt.

## A probléma

Henri Poincaré 1904-ben feltette a kérdést, hogy minden olyan háromdimenziós tér, amely a gömb alapvető tulajdonságaival rendelkezik, valóban gömb-e. Ezt Grigorij Perelman bizonyította a 2000-es évek elején. Négy dimenzióban Michael Freedman 1982-ben lezárta a topologikus változatot. A sima változat nyitva maradt: valóban szabványos sima gömb-e minden olyan sima négydimenziós tér, amely homotópia szempontjából gömbnek látszik?

Az új tanulmányok szerint nem. Azt állítják, hogy úgynevezett egzotikus négydimenziós gömböket konstruálnak, vagyis olyan tereket, amelyek gömb alakúak, de simán nem alakíthatók át a szabványos gömbbé.

## Két megközelítés

A kéziratok két független utat követnek. A fő tanulmány, az „Exotic four-spheres detected by Khovanov homology”, a csomóelmélet eszközeit használja. Három másik tanulmány úgynevezett nemabeli monopólusokra épülő módszert alkalmaz, és azt állítja, hogy végtelen sok egzotikus négydimenziós gömb létezik. Az egyik egy ilyen gömbre kiszámítja a Yamabe-invariáns nevű geometriai mennyiség pontos értékét.

## Mit ellenőriztek

A Lean-formalizálás csak a központi állítást ellenőrzi, vagyis hogy legalább egy egzotikus négydimenziós gömb létezik. A végtelen sok példára és a Yamabe-invariánsra vonatkozó állítások ezen kívül esnek. A Google DeepMind Formal Conjectures gyűjteménye december 7-én megoldottnak jelölte a problémát, egy független nyilvántartó pedig forrásból lefordította a bizonyítást, és nem talált befejezetlen lépést. Egyetlen matematikus sem nézte még át mind a hat kéziratot.

Maga az OpenAI is óvatos: szerinte a kéziratokat inkább nyers kutatási adatként kell érteni, nem csiszolt tudományos cikként, és a nem formalizált eredmények között hibák is lehetnek.

## Reakciók

A Nature által megszólaltatott matematikusok óvatos érdeklődéssel fogadták. Paul Wedrich, a Hamburgi Egyetem kutatója szerint épp csak elkezdték nézni a részleteket. Ciprian Manolescu, a Stanford kutatója izgatottnak mondta magát, és megjegyezte, hogy a bizonyítás új ötleteket hoz, és részben az ő munkájára épül.

## Miért fontos

Ha az eredmény megállja a helyét, egy évtizedek óta nyitott kérdést zárna le, és megmutatná, hogy az AI a kutatás élvonalában is képes új matematikát létrehozni. Új kihívásra is rámutat: az AI-rendszerek ma gyorsabban tesznek közzé hosszú, sűrű bizonyításokat, mint ahogy a szakértők átnézhetnék őket, így egyre fontosabbak a Leanhez hasonló formális ellenőrző eszközök.

Erről írt még a [The Next Web](https://thenextweb.com/news/openai-smooth-4d-poincare-conjecture-disproof) és a [Unite.AI](https://www.unite.ai/openai-reports-six-manuscripts-disprove-4d-smooth-poincare-conjecture/).

Forrás: [GitHub (OpenAI)](https://github.com/openai/math/blob/main/history.md), 2026. december 4.
