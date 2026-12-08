---
title: "Tesztben core26 alapra költözik a Steam Snap-csomagja"
description: "Az új csatorna az Ubuntu 26.04 LTS-re épül, az újabb GPU-meghajtókat külön snap adja."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, játékok, disztribúciók]
date: 2026-09-20 23:15
---

A Canonical tesztcsatornát nyitott a Steam snap csomaghoz, amely az új, Ubuntu 26.04 LTS-re épülő core26 alapra vált. A tesztváltozat mellé külön tartalomcsomag is jár, a gaming-graphics-core26, amely újabb GPU-meghajtókat ad, köztük frissebb Mesa-csomagot. Az OMG! Ubuntu 2026. szeptember 20-án számolt be a változásról.

## Mi változik

A Steam snap nem a gazdarendszer grafikus meghajtóit és rendszerkönyvtárait használja. Saját futtatókörnyezetet hoz, a meghajtók pedig egy külön tartalomcsomagban érkeznek. Eddig ez a környezet a core24 volt, amely az Ubuntu 24.04 LTS-re épül. Az új csatorna core26-ra vált, és a gaming-graphics-core26 csomaggal párosítja.

Ez főleg azoknak fontos, akik LTS kiadáson maradnak. Ők az egész operációs rendszer frissítése nélkül futtathatják a Steamet újabb komponenseken, többek között újabb Mesával. Az OMG! Ubuntu esetleges teljesítményjavulást is említ, de jelzi, hogy ezt nem mérte.

## Hogyan lehet tesztelni

Aki ki akarja próbálni, egy paranccsal válthat:

`snap refresh steam --channel stable/core26`

A szokásos core24-es változatra a `snap refresh steam --stable` paranccsal lehet visszaállni. A tesztelőket arra kérik, hogy a megszokott módon használják a Steamet: telepítsenek és játsszanak, módosítsanak beállításokat, és jelentsenek minden hibát.

## Hibákra kell számítani

A Canonical szerint a csomagokat bétaként kell kezelni, és furcsa viselkedésre, hibákra kell számítani. A problémákat a Canonical steam-snap projektjének GitHub hibakövetőjébe kell beküldeni, nem a Valve-nak. A Valve semmilyen formában nem támogatja a snap csomagot, a saját hivatalos Ubuntu-csomagja .deb fájl.

A bejelentés és a hozzá tartozó beszélgetés a [GitHubon](https://github.com/canonical/steam-snap/discussions/538) olvasható, a tesztkód ugyanennek a tárolónak a core26 ágában van.

## Mit jelent

Az OMG! Ubuntu összegzése szerint a felhasználók általános véleménye az, hogy a snap ugyanolyan jól fut, mint a Valve .deb csomagja, néha jobban is. A core26-ra váltással a snap lépést tart a legújabb LTS alappal. Ha a tesztelés jól sikerül, várhatóan a core26 lesz az alapértelmezett mindenkinek, aki a Snap Store-ból telepíti a Steamet.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/steam-snap-core26-testing), 2026. szeptember 20.
