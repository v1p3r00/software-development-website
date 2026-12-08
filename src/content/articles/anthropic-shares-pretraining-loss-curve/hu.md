---
title: "Az Anthropic nyilvánosságra hozta előtanítási veszteséggörbéjét"
description: "Jared Kaplan szerint a veszteség hasznos, de korlátozott mérőszám a csúcs AI fejlesztési tempójához."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Szuperszámítógép-szekrények egy számítóközpontban"
coverCredit: "Fotó: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [ai-hírek, ai-biztonság]
date: 2026-12-13 22:00
---

Az Anthropic közzétette az előtanítási veszteséggörbéjét. Ez azt méri, mennyire jól jósolja meg a modell a szöveget az első és legnagyobb tanítási szakaszban. Jared Kaplan, az Anthropic társalapítója és tudományos igazgatója december 4-én egy kutatási bejegyzésben mutatta be a grafikont, válaszul az OpenAI egyik javaslatára. Szerinte a veszteség hasznos mérőszám, de túl szűk ahhoz, hogy egyedül erre épüljenek a legfejlettebb AI-modellek korlátai.

## Az OpenAI javaslata

A bejegyzés Jakub Pachockinak, az OpenAI vezető kutatójának válaszol. Ő a GPT-3.5-ig visszamenőleg közzétette az OpenAI saját veszteséggörbéjét, és azt javasolta, hogy a laborok közös, veszteségen alapuló korlátokban állapodjanak meg, hogy szabályozzák a fejlődés tempóját. Kaplan üdvözli a nyíltságot, és az OpenAI görbéje mellé rajzolja az Anthropicét. Mivel minden labor saját kódot és adatot használ, a két skála közvetlenül nem hasonlítható össze.

## Miért nem elég a veszteség

Kaplan egyetért azzal, hogy a veszteség sokkal jobb mérőszám, mint a teljes tanítási számítási kapacitás, mert az utóbbi idők fejlődését főleg a jobb algoritmusok hozták. Megjegyzi, hogy a 2026-os Claude modellek többségét 10^26 műveletnél kevesebbel tanították. A veszteséggel azonban három gondot lát:

- Nem méri jól, mitől képes egy modell, főleg az előtanítás utáni megerősítéses tanulás hozta javulást.
- Kijátszható, például más tanítási ütemezéssel vagy kiegészítő célokkal.
- A veszteség korlátozása a megerősítéses tanulás felé tolná a laborokat, ami az összehangolás szempontjából kockázatosabb lehet.

A példák beszédesek. A GPT-4o és az o1 vesztesége szinte azonos, nagyjából 0,904, mégis az Anthropic belső képességindexén az o1 142,5, a GPT-4o 127 pontot ér el. A GPT-4.5 vesztesége alacsonyabb, körülbelül 0,876, mégis csak 137 pontos. A Claude 3.5, 3.6 és 3.7 Sonnet vesztesége szinte egyforma, pontszámuk viszont 130, 133 és 140.

## Mit javasol helyette az Anthropic

Kaplan több mérőszám együttes figyelését javasolja: általános képességindexeket, teszteket arra, hogy a modellek ki tudják-e kerülni a felügyeletet, és azt, mennyire gyorsítja az AI magát az AI-kutatást. Megjegyzi azt is, hogy a laborok legjobb nyilvános modelljei nagyjából 10 indexponton belül vannak egymáshoz, és hogy a METR becslése szerint az OpenAI vesztesége 2026 eleje óta nagyjából 4-10-szer gyorsabban csökken.

## Miért fontos

Ritka, hogy a vezető laborok ilyen tanítási adatokat osszanak meg. A vita azt mutatja, hogy mindkét cég foglalkozik a közös korlátok kérdésével, de abban még nem értenek egyet, mit kellene mérni.

Forrás: [Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier), 2026. december 4.
