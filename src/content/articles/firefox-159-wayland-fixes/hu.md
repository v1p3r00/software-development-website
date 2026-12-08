---
title: "Wayland-javításokat és jelszókezelő oldalsávot hoz a Firefox 159"
description: "A jelszókezelő mostantól alapból megjelenik az oldalsávban."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-10-27 03:45
---

A Mozilla 2026. október 27-én adta ki a Firefox 159-et. A frissítés alapértelmezésként az oldalsávba teszi a Jelszavak eszközt, billentyűparancsot ad a nyitott lapok kereséséhez, és több linuxos hibát javít, köztük két, Wayland alatt jelentkező lapkezelési gondot. Az OMG! Ubuntu még aznap beszámolt a kiadásról.

## Jelszavak az oldalsávban

A Firefox 145 kínálta fel először választható oldalsáv-eszközként a mentett jelszavak kezelőjét. A Firefox 159-ben ez alapból megjelenik az oldalsávban, így a felhasználók külön beállításoldal megnyitása nélkül nézhetnek meg vagy másolhatnak ki egy belépési adatot.

## Új billentyűparancs és egy áthelyezett

A Ctrl+Shift+A Windowson és Linuxon most a lapkeresést nyitja meg. A címsorra ugrik, és a jelenlegi eszköz, valamint a szinkronizált eszközök nyitott lapjai között keres. A funkció eddig is elérhető volt a „Minden lap listázása” gombbal. Emiatt a Kiegészítők és témák oldal a Ctrl+Shift+A-ról a Ctrl+Shift+F-re költözött, ami megzavarhatja a régi parancshoz szokott felhasználókat.

## Linuxos és waylandes javítások

A kiadás több, linuxos felhasználók által jelzett hibát javít:

- Wayland alatt egy egyszerű kattintás is külön ablakba választhatta le a lapot
- Wayland alatt a lap felfelé húzása nem választotta le a lapot
- AMD grafikus Linux-rendszereken a Mapbox GL JS térképeket mutató oldalak, például a ChatGPT, túl sok memóriát használtak
- javítások a beépített ffvpx könyvtár Vulkan-alapú videódekódolásához

## Egyéb változások

A Firefox 159 támogatja a CSS görgetésvezérelt animációit, amelyekkel a webfejlesztők JavaScript nélkül köthetnek animációt a görgetéshez. A könyvjelzők most helyesen importálódnak a bejelentkezett Google Chrome-profilokból. A fájlfeltöltő ablak már nem abban a mappában nyílik meg, ahová legutóbb fájlt mentettek. A felület animációi kikapcsolnak, ha az operációs rendszerben be van kapcsolva a mozgáscsökkentés. Néhány oldal, köztük a Slack, nem töltődött be HTTP/2-n keresztül, ezt is javították. A kiadás biztonsági javításokat is tartalmaz, ezeket a Mozilla [MFSA 2026-117-es közleménye](https://www.mozilla.org/en-GB/security/advisories/mfsa2026-117/) sorolja fel.

Az AI-funkcióknál az oldalsáv Összefoglalás opciója most csak az oldal címét küldi el a választott AI-szolgáltatónak, a szövegét nem. A Smart Window funkció tesztelői `/watch` parancsot kapnak, amely figyeli egy oldal változását, például egy árcsökkenést.

## Hogyan lehet hozzájutni

A meglévő felhasználók Windowson, macOS-en és Linuxon automatikusan megkapják. Ubuntun a Firefox automatikus háttérfrissítésként érkezik a Snap Store-ból. A Firefox 160 2026. november 10-én várható.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/firefox-159-released), 2026. október 27.
