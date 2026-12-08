---
title: "Rust API-t és WebAssembly-bővítményeket kapott a Miracle-WM"
description: "A Mir-alapú csempéző kompozitor 0.9-es verziója megnyílik a bővítmények előtt."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód]
date: 2026-04-09 21:45
---

A Miracle-WM 0.9, a Canonical Mir Wayland-kompozitorára épülő csempéző ablakkezelő, bővítményrendszert kapott Rust API-val és WebAssembly-bővítményekkel. Az OMG! Ubuntu 2026. április 9-én számolt be a kiadásról.

## Mi a Miracle-WM

A Miracle-WM az i3 és a Sway stílusában működő csempéző ablakkezelő: az ablakok átfedés helyett automatikusan egymás mellé rendeződnek, és a legtöbb művelet billentyűzettel végezhető. A Mirre, a Canonical Wayland-kompozitorok építésére szolgáló könyvtárára épül. A projekt Matthew Kosarek, a Canonical egyik mérnökének személyes mellékprojektje.

## Bővítmények Rustban és WebAssemblyben

A 0.9-es verzió fő újdonsága a bővítményrendszer. A bővítmények WebAssemblyre fordulnak, és vezérelhetik az ablakkezelést, az animációkat és a beállításokat. Egy új Rust API teszi lehetővé ilyen bővítmények írását, a dokumentáció a projekt oldalán érhető el. A cél, hogy a Miracle valóban szabadon alakítható legyen, és a felhasználók a mag módosítása nélkül változtathassák meg az ablakkezelő viselkedését.

A WebAssembly elkülöníti a bővítményeket magától az ablakkezelőtől, ami korlátozza, mekkora kárt okozhat egy hibás bővítmény.

## Egyéb változások

- kurzortémák támogatása
- a beállítások Super+Shift+R-rel újratölthetők
- a kijelzőbeállítások változáskor automatikusan újratöltődnek
- sebességjavítások
- javítás olyan ablakokra, amelyek csempéződtek, pedig nem kellett volna
- jobb képernyőzárolás
- új projektikon

Egy visszafelé nem kompatibilis változás is van. Azoknak a beállításoknak, amelyek Linux billentyűkódokat használnak egyedi műveletekhez vagy az alapértelmezett billentyűparancsok felülírásához, XKB keysym értékekre kell váltaniuk.

## Hogyan próbálható ki

Ubuntun a Miracle-WM Snapként telepíthető a `sudo snap install miracle-wm --classic` paranccsal. Ubuntu 24.04 LTS-hez Deb csomagok érhetők el a projekt PPA-jából, de az OMG! Ubuntu szerint a PPA lemarad az új kiadásoktól.

A Miracle-WM ablakkezelő, nem teljes asztali környezet. Telepítés után a bejelentkezési képernyő menüjében kell kiválasztani a miracle-wm munkamenetet. Az alkalmazások és gyorsbillentyűk beállításához konfigurációs fájl kell, a Super+Shift+E pedig kijelentkeztet. Így azoknak szól, akik otthonosan mozognak a konfigurációs fájlok szerkesztésében, akárcsak más csempéző ablakkezelőknél.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/miracle-wm-rust-plugins), 2026. április 9.
