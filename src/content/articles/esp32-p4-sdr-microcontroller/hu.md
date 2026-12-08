---
title: "Szoftveres rádió fut egy ESP32-P4 panelen"
description: "A projekt egy Waveshare érintőképernyős panelt kapcsol össze egy RTL-SDR-rel és egy ESP32-C5-tel."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Otthoni elektronikai munkapad szerszámokkal és alkatrészekkel"
coverCredit: "Fotó: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-hírek, maker, elektronika]
date: 2026-12-07 10:45
---

Egy thefatmoop néven ismert barkácsoló szoftveresen definiált rádióvevőt (SDR) épített egy ESP32-P4 mikrovezérlős panel köré. Az rf-scope-p4-c5 nevű projekt egy Waveshare érintőképernyős panelt kis rádiós szkennerré alakít, vízesés-kijelzővel és demodulátorokkal. Jenny List december 6-án írt róla a Hackadayen.

https://www.youtube.com/watch?v=DcC7IONO_wA

## Hogyan áll össze

Egy SDR a rádiós munka nagy részét szoftverben végzi. Egy egyszerű rádiós előfokozat a rádiójeleket digitális mintákká alakítja, egy számítógép pedig szűri és dekódolja őket. Ez a számítógép általában PC vagy egylapos gép, például Raspberry Pi. Itt az Espressif ESP32-P4 mikrovezérlője végzi a munkát, amely elég erős egy érintőképernyő meghajtásához.

A Hackaday szerint a P4 nem SDR-előfokozat, ezért külső rádióra van szüksége. A projekt egy Nooelec RTL-SDR adaptert használ rádiós bemenetként. Egy ESP32-C5, egy másik, wifis Espressif-chip SDR-firmware-t futtat, és ez kezeli a kapcsolatot a rádió és a kijelzős panel között. A Hackaday szerint nem világos, hogy más RTL-SDR panelek is működnének-e.

## Mit tud

Az érintőképernyőn vízesés-kijelző látható, a jelerősséget frekvencia és idő szerint ábrázoló, görgő grafikon, amellyel az SDR-felhasználók az adásokat keresik. Analóg demodulátorokkal analóg adások hallgathatók, a beépített dekóderek pedig különféle digitális jeleket kezelnek. A projektben MI-ágenseknek szóló interfész és 3D-nyomtatható ház is van.

A konstrukció több meglévő nyílt forrású projektre épül. A kód a GitHubon érhető el, így mások is megépíthetik vagy más panelekhez igazíthatják.

## Miért érdekes

Az eredetileg tévévételre készült olcsó RTL-SDR adapterek évek óta megfizethetővé teszik a rádiós kísérletezést. Ha a szoftveres részt PC helyett mikrovezérlő futtatja, az összeállítás kisebb, olcsóbb és hordozhatóbb lesz. Egy érintőképernyős panelből és egy adapterből épített kézi szkenner laptop nélkül is kivihető a szabadba.

A projekt azt is megmutatja, mennyire erősek lettek a mikrovezérlők. Az ESP32-P4 egy újabb chipgeneráció része, amely valós idejű grafikát és jelfeldolgozást is elbír, amihez korábban teljes számítógép kellett.

Lásd az [rf-scope-p4-c5 kódját a GitHubon](https://github.com/thefatmoop/rf-scope-p4-c5).

Forrás: [Hackaday](https://hackaday.com/2026/12/06/sdr-software-running-on-a-microcontroller/), 2026. december 7.
