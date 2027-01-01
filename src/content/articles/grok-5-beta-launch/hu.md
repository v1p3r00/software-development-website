---
title: "Elindult a Grok 5 bétája az Ultra-előfizetőknek, a teszt idejére feleannyiba kerül az API"
description: "Az új modell 60 pontot ért el egy független indexen, elődje 34-nél tartott. A Claude Opus 5.6 mögött marad, a SpaceX szerint viszont jóval olcsóbb."
cover: "/images/library/lib-co-spacex/cover.webp"
coverAlt: "Felszálló Falcon 9 rakéta"
coverCredit: "Fotó: SpaceX / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:SES-10_Launch_-_world%27s_first_reflight_of_an_orbital_class_rocket_(33361035200).jpg"
tags: [it-hírek, ai]
date: 2027-01-01 07:47
image: /articles/grok-5-beta-launch/share-hu.jpg
---

A SpaceX 2026. december 31-én elindította a Grok 5 bétáját. A cég AI-részlege, a SpaceX Super Intelligence programozásra és irodai szellemi munkára szánja az új modellt. Az Ultra-előfizetők a 9to5Mac szerint már használhatják, a többiek a Grok oldalán jelentkezhetnek tesztelőnek.

## Hol tart a versenytársakhoz képest

Az Artificial Analysis Intelligence Index sok teszt eredményéből számol egyetlen pontszámot. A Grok 5 Beta ezen 60 pontot kapott, elődje, a Grok 4.7 csak 34-et. A két forrás adatai alapján így fest az élmezőny:

- Claude Opus 5.6: 65
- GPT-6.3 Astra: 61
- Grok 5 Beta: 60
- Gemini 4 Neon: 59

Az új modell tehát felzárkózott, de az első helyet nem szerezte meg. A SpaceX programozási teszteket is közölt: a CodeBench 4.1-en 67,5, a Terminal-Bench 4.1-en 67,7, a SWE-Marathon v1.2-n 85,0 százalékot. Ezek a cég saját bejelentéséből származó számok.

Az egyik eredmény belső, űrhajók irányításáról és navigációjáról szóló tesztből való. Ezen a SpaceX szerint a Grok 5 Beta 94,8, a Grok 4.7 High 33,1 százalékot ért el, ráadásul az új modell kevesebb tokent használt. Egy belső tesztet kívülről nehéz ellenőrizni.

## Az ár a fő érv

Az API alapára egymillió bemeneti tokenenként 2, egymillió kimeneti tokenenként 6 dollár. A gyorsítótárazott bemenet 0,20 dollárba kerül. A token egy rövid szövegdarab, sokszor egy szó része. A béta idején az API fele ennyibe kerül.

A SpaceX szerint egy átlagos CodeBench 4.1-feladat 4,27 dollárba kerül a Grok 5 Betával, és 15,62 dollárba az Opus 5.6-tal. A nagyon hosszú bemenet kivétel: a béta után az egymillió tokenes kontextusért az alapár háromszorosát kell fizetni.

Aki a csevegőt használná, a Grok.com oldalon havi 200 dollárért kap Ultra-előfizetést. A 9to5Mac arra figyelmeztet, hogy az amerikai App Store-ban, a Grok Build alkalmazásban a havi X Ultra 259,99 dollár. A webes előfizetéssel tehát közel 60 dollár spórolható havonta.

## Hogyan készült

A cég szokatlanul részletes adatokat közölt a tanításról. A Grok 5 1,8 billió paraméteres, vagyis ennyi állítható érték van a modellben. 100 billió tokenen tanították, 220 000 NVIDIA GPU-val, 11 napon át. A modellt futtató új, saját fejlesztésű rendszer GPU-nként ötször annyi tokent szolgál ki, mint a Grok 4.7 esetében.

A Grok Botban a korai tesztek szerint egy teljes üzenetváltás nagyjából 25-40 százalékkal gyorsabb, az első válasz pedig körülbelül 60 százalékkal hamarabb érkezik meg.

A biztonságról a SpaceX azt közli, hogy a béta az önkárosítással kapcsolatos tesztek 0,80 százalékában adott káros választ, a Grok 4.7 még 1,05 százalékában. A szabályok megkerülésére épített hosszú beszélgetéseknél az arány 0,65 százalékról nullára csökkent. Ezek is a cég saját mérései.

## Mi jön ezután

A bétatesztelők a Grok Buildben, a korábban Cursor néven ismert programozóeszközben is használhatják a modellt. Bemutatóként készült egy böngészőben futó Manhattan-modell is több mint 45 000 épülettel, ehhez nem kell bétahozzáférés. A végleges változat dátumát a két forrás nem említi.

## Mit jelent ez a vállalkozásodnak

- **Tesztelj a saját feladataidon.** Néhány indexpont különbség keveset árul el a számláidról, a kódodról vagy az ügyfélleveleidről. Vegyél elő 20 valódi példát, és hasonlítsd össze a válaszokat.
- **A teljes árral számolj.** Az 50 százalékos kedvezmény a bétával együtt véget ér. A 2 és 6 dolláros árral tervezz, és nézd meg, kell-e neked a drágább hosszú kontextus.
- **Legyen lehetőséged váltani.** Az árak és a rangsorok gyorsan változnak. Ha a szoftvered több modellt is meg tud hívni, könnyen átállhatsz egy jobb ajánlatra.
- **Éles rendszerben ne csak a bétára építs.** A végleges kiadásig változhat a viselkedése, ezért tarts meg tartaléknak egy bevált modellt.

Forrás: [SpaceX Super Intelligence](https://spacexsi.com/news/grok-5), [9to5Mac](https://9to5mac.com/2026/12/31/grok-5-beta-access/)
