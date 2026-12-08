---
title: "59 dolláros, érintőképernyős fejlesztőkészlet az M5Stack CoreP4X"
description: "A panel okosotthon- és IoT-projektekhez készült."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronikai munkapad forrasztóállomással"
coverCredit: "Fotó: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-hírek, maker, elektronika]
date: 2026-12-07 08:45
---

A kínai M5Stack, amely moduláris fejlesztőpaneleket gyárt, bemutatta a CoreP4X-et, egy kompakt, 2,64 hüvelykes érintőképernyős fejlesztőkészletet 59 dollárért. A készlet okosotthon- és IoT-projektekhez készült, például kis falra szerelt vezérlőpanelként, írta a Notebookcheck december 7-én.

## Mi van benne

A CoreP4X az Espressif ESP32-P4 chipjére épül, annak ESP32-P4NRW32X változatára. Az M5Stack webáruházának oldala szerint két 400 MHz-es, 32 bites RISC-V maggal és egy 40 MHz-es, alacsony fogyasztású maggal rendelkezik. A panelen 16 MB flash és 32 MB PSRAM van.

A négyzet alakú, 2,64 hüvelykes LCD felbontása 480 x 480 pixel, MIPI-DSI-n csatlakozik. Az érintőréteg egyszerre öt pontot érzékel. A kijelző CNC-marással készült alumíniumkeretben ül. Az egész egység 54 x 54 x 23,5 mm, tömege 51,7 g.

## Csatlakozók

Az ESP32-P4-ben nincs beépített rádió, ezért a wifit egy külön megvásárolható, ESP32-C6-os kiegészítő modul adja. A vezetékes 10/100 Mbps-os Ethernet azonnal működik. Három USB-port van, két USB-C és egy USB-A, valamint microSD-foglalat, Grove-típusú csatlakozó és az M5Stack bővítőpaneleihez való M5-Bus. Egy kétsávos MIPI-CSI csatlakozóval kamera is köthető hozzá, de nem jár a csomaghoz.

A készlet jól felszerelt hang- vagy vezérlőpanelnek. Van benne audiokodek, 1 W-os hangszóró és két mikrofon visszhangszűréssel. Hattengelyes mozgásérzékelő, valós idejű óra, valamint infravörös adó és vevő is van benne, amellyel tévék vagy klímák vezérelhetők.

## Tápellátás és szoftver

A CoreP4X USB-ről, 3,7 V-os akkumulátorról vagy az M5-Busra kötött bővítőpanelről kaphat áramot. Az M5Stack dokumentációt ad Arduinóhoz, az Espressif ESP-IDF keretrendszeréhez és saját UiFlow eszközeihez. A Notebookcheck hangsúlyozza, hogy a panel szoftveres oldalon nem kész rendszer, így a felhasználóknak maguknak kell telepíteniük és beállítaniuk a szoftvert.

A saját Home Assistant-paneleket vagy IoT-eszközöket építő barkácsolóknak a CoreP4X képernyőt, hangot, érzékelőket és vezetékes hálózatot zsúfol egy kis dobozba. Már kapható az M5Stack webáruházában.

Lásd az [M5Stack webáruház oldalát](https://shop.m5stack.com/products/m5stack-corep4x-dev-kit-with-2-64-inch-display-esp32-p4).

Forrás: [Notebookcheck](https://www.notebookcheck.net/CoreP4X-Compact-59-Dev-Kit-with-Touchscreen-launches-for-Smart-Home-and-IoT-Projects.1470415.0.html), 2026. december 7.
