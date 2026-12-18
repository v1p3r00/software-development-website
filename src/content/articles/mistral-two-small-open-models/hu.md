---
title: "Nano és Flash 5: két új nyílt súlyú modellel indul a Mistral a kínai riválisok ellen"
description: "A Mistral Nano egyetlen Nvidia H100-on fut, a 422 milliárd paraméteres Flash 5 pedig pénzügyi, ügynökalapú fejlesztési és kibervédelmi feladatokra készült."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Szuperszámítógép-sorok egy NASA-létesítményben"
coverCredit: "Fotó: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-hírek, mesterséges-intelligencia, nyílt-forráskód]
date: 2026-12-18 07:43
image: /articles/mistral-two-small-open-models/share-hu.jpg
---

A francia Mistral két új, nyílt súlyú modellt adott ki Mistral Nano és Mistral Flash 5 néven, és ezzel közvetlenül a nyílt modellek terén most vezető kínai fejlesztőket célozza meg. A TechCrunch 2026. december 17-én számolt be a bejelentésről. A modelleket az Nvidiával közösen, a nulláról tanították, és a cél az, hogy olcsóbban lehessen futtatni őket, mint a piac legnagyobb rendszereit.

## Két méret, két feladatkör

A kisebbik a Mistral Nano. A TechCrunch szerint nagyjából tizede a szokásos élvonalbeli modelleknek, és egyetlen Nvidia H100 GPU-n elfut. A Mistral nagy volumenű, sok tokent igénylő munkára szánja, például dokumentumelemzésre, ahol a kérésenkénti költség fontosabb a csúcsteljesítménynél.

A Mistral Flash 5 422 milliárd paraméteres. Nyolc H100, négy H200, vagy két B200 vagy B300 GPU kell hozzá. A Mistral pénzügyi felhasználásra, ügynökalapú szoftverfejlesztésre és kibervédelemre ajánlja. A cég zászlóshajója, a nagyjából négy hónapja megjelent Mistral Flash 4 mellett kap helyet.

Mindkét modell a Mistral szerint új architektúrára épül, amely különösen a figyelmi mechanizmusra összpontosít, hogy hosszú, többlépéses ügynöki feladatsorokat is kezelni tudjon.

## Hogyan teljesítenek

Az összehasonlító adatok a Mistraltól és a TechCrunch által idézett külső rangsorokból származnak, függetlenül nem ellenőrizték őket. A Mistral szerint a Nano az Anthropic Claude Haiku 5.5 modelljével egy szinten teljesít, a Thinking Machines Inkling 2 Small modelljét pedig hatszor kevesebb paraméterrel, jelentős különbséggel veri.

Az Artificial Analysis intelligenciaindexén a Flash 5 az Amazon Ergo modellje fölött végzett. Nagyjából egy szinten van a DeepSeek V4.1 Flash modelljével, de még nem éri el a Moonshot Kimi K3.1 képességeit, amely körülbelül hétszer nagyobb.

Az összehasonlítás jól mutatja, hová céloz a cég. A nyíltan kiadott modellek terén a DeepSeekhez és a Moonshothoz hasonló kínai laborok diktálják a tempót, a Mistral pedig versenyképes, hasonló vagy kisebb méretű alternatívát kínálna az európai cégeknek és fejlesztőknek.

## Biztonsági állítások

Pierre Stock, a Mistral tudományos alelnöke a TechCrunchnak azt mondta: "We found internally that our model refuses to do malicious actions way more than all the open-source competitors", vagyis belső mérésük szerint modelljük sokkal gyakrabban utasítja el a rosszindulatú kéréseket, mint a nyílt forrású versenytársak. Független adatot erről a beszámoló nem közöl.

## Pénz és infrastruktúra

A Mistral ugyanazon a héten 229 millió euró (körülbelül 250 millió dollár) hitelfinanszírozást jelentett be franciaországi adatközpontjai bővítésére. A TechCrunch cikke nem tér ki a licencfeltételekre, az árakra, sem arra, hol lehet letölteni vagy API-n elérni a modelleket.

## Mit jelent ez a vállalkozásodnak

- Egy egyetlen H100-on futó, használható modell a közepes cégek számára is reálissá teszi a saját üzemeltetést, ha a dokumentumokat saját hardveren akarják tartani.
- A Flash 5-höz több GPU-s szerver kell, de így is a legnagyobb nyílt modellek hardverigénye alatt marad. Aki kínai nyílt modelleket értékel ügynökalapú kódoláshoz vagy elemzéshez, most európai alternatívát is kipróbálhat.
- Az adatszuverenitásra vagy a beszállítói kockázatra érzékeny uniós cégeknél egy francia szolgáltató francia adatközpontokkal egyszerűsítheti a beszerzést és a megfelelést.
- Váltás előtt érdemes ellenőrizni a licencet és saját méréseket futtatni, mert a közölt összehasonlítások a gyártótól és válogatott rangsorokból származnak.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)
