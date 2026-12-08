---
title: "A LEST belső nézetes 3D-s logikai játékot hoz a Commodore 64-re"
description: "A képet optimalizált karaktercellákkal és gyorsítótárral rajzolja. A fejlesztésben a Claude Code is segített."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasszikus 16 bites játékkonzol vezérlővel"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-hírek, játékok, retró]
date: 2026-12-06 20:15
---

A LEST új, belső nézetes 3D-s logikai játék a Commodore 64-re, arra az 1982-es otthoni számítógépre, amelyben 1 MHz-es processzor és 64 KB memória van. Készítője, a needlestack néven publikáló Jonathan Field arra volt kíváncsi, hogy egy módosítatlan C64 képes-e teljes felbontásban, tisztességes képfrissítéssel futtatni egy belső nézetes 3D-s játékot. Válasza: jobban, mint várta. A Hackaday december 6-án írt a játékról.

## Egyáltalán nem bitmap

A 3D-s nézet sugárkövetéses bitmapnek tűnik, de valójában karakterekből áll. A képernyő 40 x 25 egyedi karaktercellából álló rács, ami többszínes módban 160 x 200 pixelt ad. A renderelő minden képkockához azt a legkisebb karakterkészletet választja ki, amely a falélek mintájához a legjobban illik. Ez statisztikai közelítés, nem pontos geometria. A Hackaday szerint a képnek csak elég közelinek kell látszania.

Több más trükk is kevés munkát hagy képkockánként. Csak a jelenet felső felét számolja ki, az alsó fele egy tükrözött karakterkészletre váltással előálló tükörkép. Egy kis gyorsítótár csak a képernyő változó részeit rajzolja újra. A projekt leírása szerint a motor bináris kereséses sugárkövetést, interpolált faléleket és a C64 hardveres sprite-jait használja minden tárgyhoz és szereplőhöz. A pályák igény szerint töltődnek be lemezről a Krill-féle betöltővel, amely a C64-es szcéna ismert gyorstöltője.

## Tíz pálya

A játékban tíz pálya van. A játékos a kijáratok felé halad, és tárgyakat vehet fel és tehet le a feladványok megoldásához. Billentyűzettel vagy bármelyik porton joystickkal játszható. A Hackaday nem adott útmutatót, de megjegyezte, hogy a Doctor Who rajongói kis előnyben lehetnek.

## AI-asszisztenssel írva

Field az Anthropic Claude modelljével, a Claude Code-ban írta a játékot, és a Hackaday szerint a teljesítményt is a Claude Code segítségével optimalizálta. A projekt saját kódja és grafikája MIT-licenc alatt jelent meg. A külső részek, például a Krill-féle betöltő és az Exomizer kitömörítő megtartják saját licencüket.

A játék még kiadás előtti állapotú. Böngészőben a [needlestack.github.io/lest-c64](https://needlestack.github.io/lest-c64/) címen fut, a VICE emulátorban vagy valódi gépen pedig lemezképként vagy EasyFlash cartridge-képként. A forráskód és a fordítási útmutató a [GitHubon](https://github.com/needlestack/lest-c64) érhető el.

Forrás: [Hackaday](https://hackaday.com/2026/12/06/3d-puzzle-game-for-c64-uses-every-optimization-there-is/), 2026. december 6.
