---
title: "Nyílt firmware készült a Miniware forrasztóeszközeire"
description: "Az OpenWare a TS1C pákán és az MHP50 melegítőlapon fut, egyedi fűtési profilokat és Web Bluetooth-vezérlést ad."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés, maker]
date: 2026-12-07 00:15
---

Az OpenWare új, nyílt forráskódú firmware a kínai Miniware forrasztóeszközeihez. Vladislav Zaytsev írta a nulláról, és jelenleg a TS1C akkumulátoros forrasztópákán és az MHP50 mini főzőlapon fut, írta a Hackaday december 6-án. A projekt oldala szerint a cél a Miniware kiváló hardverének rossz firmware-jét újraírni.

## Jó hardver, korlátozó szoftver

A Hackaday is úgy látja, hogy a Miniware eszközei jók, de képességeiket önkényesen korlátozza a gyári szoftver. Az OpenWare MIT-licenc alatt jelent meg, és ezeket a korlátokat próbálja megszüntetni.

A TS1C-n a páka bármilyen 5 V-os töltőről feltölti beépített szuperkondenzátorát, és 9-12 V-os USB PD kábelről melegszik fel. Az állomás bármilyen USB-C áramforrással működik, hét kezdőképernyője van, és böngészős telefonos alkalmazásból Bluetoothon is vezérelhető.

Az MHP50-en, amelyet a projekt még korai állapotúnak jelöl, a főzőlap G-code szövegfájlokban megírt reflow fűtési profilokat futtat. Legfeljebb tizenhat profil tárolható a lap USB-meghajtóján, és a lap másodpercenként naplózza a hőmérsékletet egy szövegfájlba. Mindkét eszköz teljesen vezérelhető USB-n SCPI parancsokkal, amelyeket laboratóriumi műszerek is használnak.

## Előbb a böngészőben

Telepítés előtt a valódi firmware webes emulátorban kipróbálható. WebAssemblyre fordítva fut az eszköz rajzán belül. A telefonos alkalmazások Web Bluetootht használnak, és Androidon, valamint asztali gépen Chrome-ban működnek. iPhone-on a projekt a Bluefy böngészőt ajánlja, mert a Safari nem támogatja a Web Bluetootht.

Mindkét eszköz gombnyomás nélkül, USB-n frissíthető, és a gyári firmware a Miniware saját frissítőjével visszaállítható. A TS1C-változat tudja mindazt, amit a gyári firmware. Az MHP50-változat a projekt szerint majdnem ott tart: például az USB PD-t 20 V-ra korlátozza a gyári 28 V helyett, és a Miniware saját alkalmazása nem tud csatlakozni hozzá.

## Több eszköz is jöhet

További Miniware eszközök, például a TS1M, a TS21 és több MDP tápegység várnak portra, ezekre a felhasználók a GitHubon szavazhatnak. Az adományokból új eszközöket vesznek, hogy firmware-t írjanak rájuk. Egy másik nyílt firmware, az IronOS is fut néhány Miniware pákán, de a két projekt támogatott hardverei láthatóan nem fedik egymást.

A projekt oldala az [openware-project.github.io](https://openware-project.github.io/) címen érhető el, a kód a [GitHubon](https://github.com/openware-project) van.

Forrás: [Hackaday](https://hackaday.com/2026/12/06/open-firmware-for-miniware-soldering-gear/), 2026. december 6.
