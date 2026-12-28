---
title: "A statikus típusoktól nem lesznek jobbak az AI-kódolók az Evil Martians vizsgálata szerint"
description: "A TypeScript, a Sorbet és az RBS sem növelte a megoldott feladatok arányát. Egy rubys tesztben a típusellenőrzés az idő 20-28%-át vitte el, plusz hiba nélkül."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, programming, ai]
date: 2026-12-28 07:09
image: /articles/static-types-ai-coding-agents/share-hu.jpg
---

Az AI-kódolóügynökök nem oldanak meg több feladatot attól, hogy a kód statikus típusokat használ. Erre jutott az Evil Martians fejlesztőcég vizsgálata, amelyet Irina Nazarova vezérigazgató november 24-én tett közzé, és amelyről december 27-én az InfoQ is beszámolt. A tanulság röviden az, hogy egy típusos nyelvre való átállástól ne várj jobb ügynököket.

A statikus típusok azt írják le, milyen adatot vár a program egy-egy része. A JavaScripthez a TypeScript, a Rubyhoz a Sorbet és az RBS adja hozzá őket. Gyakori érv, hogy ez az AI-nak is segít, hiszen a típusellenőrző azonnal jelzi a hibát.

## Mit mutatnak a nyilvános tesztek

A csapat először a meglévő méréseket nézte át. Tíz nyelvet összevetve a típusos és a dinamikus nyelveknél is 65% körüli a megoldott feladatok aránya, ha a nehézséget kiegyenlítik.

A TypeScript egyik összehasonlított tesztben sem teljesített jobban a sima JavaScriptnél:

- a SWE-bench Multilingualban 2 ponttal maradt el
- a Multi-SWE-benchben 4 ponttal, és csak ez a különbség nagyobb a statisztikai zajnál
- a SWE-PolyBenchben 6 ponttal

A szerzők jelzik, hogy a nyelvi címkék megbízhatatlanok. A 823 feladatból 472-nél a javítás nem olyan típusú kódot érintett, mint amit a címke ígért. A számok ráadásul főleg eltérő projekteket hasonlítanak össze, és nem tisztán nyelveket.

## Ugyanaz a rubys alkalmazás három változatban

Közvetlenebb próba volt a Fizzy, a 37signals alkalmazása. Vladimir Dementyev négy AI-modellt futtatott négy feladaton, a kód három változatában, összesen 104 alkalommal.

- Sima Ruby: 58% megoldva
- Ruby RBS-sel és Steeppel: 61% megoldva
- Ruby Sorbettel és Tapiocával: 57% megoldva

Ekkora eltérésből nem lehet következtetni semmire. Az ára viszont jól látszik. A típuseszközök az ügynökök idejének 28%-át vitték el RBS-nél és 20%-át Sorbetnél, és egyetlen olyan hibát sem fogtak meg, amelyet a tesztek átengedtek volna.

## Az ügynök ritkán kérdezi meg a típusellenőrzőt

A TypeScriptes futásoknak csak a tizedében indította el az ügynök a típusellenőrzőt. A csapat ezért kipróbálta a Claude Code-ot egy olyan bővítménnyel, amely magától jelzi a típushibákat. A 75 futásból 70-ben az ügynök parancssorból szerkesztette a fájlokat, így a bővítmény nem is látta a módosításokat.

Egy kényszerítő szabállyal ezt meg lehetett oldani, de az eredmény nem lett jobb. A TypeScript-feladatoknál bővítmény nélkül 92% volt a siker, a bővítménnyel és a szabállyal 77%. A sima JavaScript 75%-ot ért el. Ez a rész hét projekt 25 feladatára és egyetlen modellre, az Opus 5.5-re terjedt ki, ezért nem érdemes általánosítani.

## Mire megy el az idő

A típushiba eleve kis gond volt. A rubys ügynökök idejük nagyjából 0,5%-át töltötték vele. Rustnál új projektnél 1% alatt maradt, egy nagyobb, meglévő alkalmazásnál 3% volt.

A kód olvasása az idő 14-44%-át vitte el. Az ellenőrzés, vagyis a tesztelés, a fordítás és a kipróbálás 30-55%-ot.

Az InfoQ kitér arra a sokat idézett állításra is, hogy az AI kódolási hibáinak 94%-a típushiba. Nazarova ezt egy 2025-ös kutatásig követte vissza, amely korlátozott kódgenerálással foglalkozott, és nem valódi projekteken dolgozó ügynököket mért. Az InfoQ szerint a Reddit és a Hacker News fejlesztői megosztottan fogadták a vizsgálatot.

## Mit jelent ez a vállalkozásodnak

Egy cég saját kísérletéről van szó, kis mintákkal, és az eszközök 2026. novemberi állapotáról. Így is hasznos lehet, ha valaki drága átírást javasol, és az AI-t hozza fel fő érvnek.

- **A meglévő típusokat hagyd meg.** A vizsgálat nem talált arra utaló jelet, hogy ártanának, és azt nem mérte, mennyit érnek az emberi fejlesztőknek.
- **Előbb a gyors tesztekbe fektess.** Az ellenőrzés az ügynök idejének nagy részét viszi el, így a gyorsabb tesztkészlet minden feladatnál megtérül.
- **Legyen könnyen olvasható a kód.** Ha az ügynöknek kevesebb fájlt kell megnyitnia egy módosításhoz, hamarabb végez.
- **Mérj a saját kódodon.** Néhány valódi feladat a projektedből többet mond, mint egy nyilvános rangsor.

Források: [Evil Martians](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time), [InfoQ](https://www.infoq.com/news/2026/12/types-make-agents-no-better/)
