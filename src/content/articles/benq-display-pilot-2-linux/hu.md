---
title: "Linuxos verziót kapott a BenQ Display Pilot 2 monitorszoftver"
description: "Az eszköz eddig Windowsra és macOS-re volt elérhető."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gamer monitor tesztábrával"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-hírek, hardver, monitorok]
date: 2026-03-22 04:45
---

A BenQ Display Pilot 2, a cég programozóknak szánt monitorainak kiegészítő szoftvere, Linuxra is elérhető. Az OMG! Ubuntu 2026. március 22-én hívta fel rá a figyelmet. A BenQ 2025 végén adta ki a linuxos változatot, a jelenlegi 1.1.0-s verzió pedig csak a második kiadás 2025 decembere óta.

## Mit tud

A Display Pilot 2 az asztalról teszi kezelhetővé a monitor funkcióit, a képernyőmenü helyett. Linuxon a felhasználók tetszőleges műveletet rendelhetnek a monitor kódolási és böngészős gyorsgombjaihoz. Állíthatják a MoonHalo nevű hátsó háttérvilágítást is, a fényerőt, a színhőmérsékletet és a világítási módokat.

## Mely monitorokkal működik

A linuxos változat kizárólag a BenQ programozóknak szánt RD sorozatával működik:

- RD240Q (24 hüvelyk)
- RD280U, RD280UA és RD280UG (28 hüvelyk)
- RD320U és RD320UA (32 hüvelyk)

A Display Pilot 2 windowsos és macOS-es változata más BenQ monitorcsaládokat is támogat.

## Disztribúciók és Wayland

A BenQ AppImage formátumban adja ki a linuxos változatot a letöltési oldalán, így az nem függ adott csomagformátumtól. Hivatalosan a cég az Ubuntu 24.04.2 LTS-t támogatja GNOME 46-tal, X11 alatt.

A legtöbb modern asztali környezet ma már alapból Waylandet használ. Az OMG! Ubuntu szerint az alkalmazás ott is használható, ha X11-kompatibilitási módban indítják a -platform xcb kapcsolóval vagy a QT_QPA_PLATFORM=xcb környezeti változóval, bár néhány felhasználó hibákat jelzett.

## Ritka lépés egy monitorgyártótól

A monitorgyártók ritkán adnak ki Linuxra asztali vezérlőszoftvert, így a linuxos felhasználók többnyire a képernyőmenüre vagy külső eszközökre, például a ddcutilra szorulnak. Joey Sneddon, az OMG! Ubuntu szerzője, aki kompatibilis monitor híján maga nem tesztelte a szoftvert, megjegyezte, hogy a linuxos változat azért létezik, mert a BenQ úgy döntött, hogy elkészíti.

## Miért fontos

A BenQ fejlesztőknek szánja az RD sorozatot, és sok fejlesztő használ Linuxot, így a linuxos változat logikus. A szűk monitortámogatás és az X11-igény mutatja, hogy még korai próbálkozásról van szó. Az OMG! Ubuntu arra biztatta a felhasználókat, hogy küldjenek visszajelzést a BenQ-nek, mert a felhasználói igény valószínűbbé teszi a további verziókat.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/benq-display-pilot-2-linux), 2026. március 22.
