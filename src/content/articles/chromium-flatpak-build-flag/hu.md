---
title: "Flatpak-csomagok készítésére alkalmas kapcsolót kapott a Chromium"
description: "A Google-nél dolgozó Tom Anderson vezette be az alapból kikapcsolt enable_flatpak opciót."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-08-28 02:15
---

A Chromium, a Google Chrome nyílt forráskódú alapja, lehetőséget kapott Flatpak csomagok készítésére. Egy új fordítási kapcsoló, az enable_flatpak, a szokásos .deb vagy .rpm csomagok helyett .flatpak fájlt készít. Az OMG! Ubuntu 2026. augusztus 28-án számolt be a változásról a Phoronixra hivatkozva.

## Mit csinál a változás

A Google-nél dolgozó Tom Anderson által írt commit csomagoló szkripteket és az alapból kikapcsolt enable_flatpak kapcsolót adja hozzá. Bekapcsolva a fordítás azokat a fájlokat is kihagyja, amelyeket a Flatpak maga kezel, például a szimbolikus linkeket és az asztali fájlokat. Az elkészült csomagok a Chromiumnál az org.chromium.Chromium, a Chrome-buildeknél a com.google.Chrome alkalmazásazonosítót kapják. A változás a [Chromium kódellenőrző rendszerében](https://chromium-review.googlesource.com/c/chromium/src/+/8274810) olvasható.

## Nem ígérete a hivatalos Flatpaknak

A commit üzenete egyértelművé teszi, hogy ez nem vállalás a Flatpak csomagok hivatalos támogatására. A kitűzött célok a korlátozott homokozó-beállítások tesztelésének megkönnyítése és az XDG portálok jobb támogatása. A Flatpak alkalmazások homokozóban futnak, és ezeken a portálokon keresztül, a felhasználó által jóváhagyott párbeszédablakokkal érik el a fájlokat, a kamerát, a képernyőmegosztást és más rendszerfunkciókat. A Chrome-nak saját homokozója van, és a kettő nem mindig illett jól össze, így ha a projekten belül lehet Flatpak csomagot fordítani és tesztelni, a fejlesztők könnyebben megtalálják és javítják ezeket a gondokat.

## A mai helyzet

A Flathubon már ma is vannak nem hivatalos Chromium és Chrome Flatpakok. Ezeket önkéntesek tartják karban, forrásból fordítják vagy újracsomagolják, nem a Google infrastruktúrája készíti őket. Az OMG! Ubuntu valószínűtlennek tartja, hogy a Google maga tegye közzé a Chrome-ot a Flathubon, ugyanazért, amiért a Snap Store-ban sincs ott: a Google nem akarja, hogy egy külső infrastruktúra lassítsa a frissítéseit, amelyek egy böngésző biztonságánál fontosak.

## Miért fontos

A Flatpak lett a legelterjedtebb módja annak, hogy asztali alkalmazásokat terjesszenek a Linux-disztribúciók között. A Chromium jobb portáltámogatása minden Flatpakként terjesztett Chromium-alapú böngészőnek hasznos lenne, a Brave-nek, a Microsoft Edge-nek és a meglévő közösségi csomagoknak is. A homokozóban futó böngészők jobban működnének a fájlválasztókkal, a Wayland alatti képernyőmegosztással és más funkciókkal, amelyek ma gyakran okoznak gondot. Hivatalos csomagok nélkül is lépés a kevesebb Linux-specifikus böngészőhiba felé, ha a Flatpak buildeket a fő projektben is tesztelik.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/chromium-adds-flatpak-packaging-support), 2026. augusztus 28.
