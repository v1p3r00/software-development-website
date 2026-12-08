---
title: "Két chipre osztja a memóriát az új Raspberry Pi 4 revízió"
description: "A változás a dráguló memóriát ellensúlyozza."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 egylapos számítógép"
coverCredit: "Fotó: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-hírek, hardver, Raspberry Pi]
date: 2026-02-05 19:15
---

A Raspberry Pi csendben bemutatta a Raspberry Pi 4 Model B új változatát, amelyben a memória egy helyett két RAM-chipre oszlik. Az OMG! Ubuntu 2026. február 5-én számolt be a változásról a Raspberry Pi egyik termékváltozási közleménye alapján, amelyről először a Notebookcheck írt. Az új laphoz frissített firmware kell, a régebbi operációsrendszer-képekkel nem indul el.

## Mi változott

A korábbi Pi 4 lapokon egyetlen LPDDR4 memóriachip van a felső oldalon. Az új, 13a NYÁK-revíziójú változat egy második LPDDR4 chipet tesz az alsó oldalra, és néhány passzív alkatrész is máshová került. A közlemény szerint az átdolgozás célja az ellátási lánc rugalmasságának és a gyártás hatékonyságának javítása. A magas RAM-árak mellett két kisebb chip valamivel olcsóbb lehet egy azonos összkapacitású nagyobb chipnél. A közlemény egy olyan forrasztási eljárást is említ, amellyel a furatszerelt alkatrészeket a felső oldali alkatrészekkel egy időben lehet forrasztani.

A teljesítmény nem változik. A BCM2711 processzor 32 bites memóriainterfésszel rendelkezik, így a sávszélesség ugyanaz marad. Az OMG! Ubuntu szerint ez fizikai felosztás, nem logikai.

## A firmware-buktató

Az új lap működik a hivatalos kiegészítőkkel és HAT-ekkel, és minden olyan operációs rendszernek futnia kell rajta, amely támogatja a Pi 4-et. Újabb rendszerbetöltő kell hozzá. A régebbi firmware, köztük a meglévő rendszerképeken, például az Ubuntun lévő változat, nem látja a RAM-ot az új lapon. Ilyenkor a zöld LED villog, és a lap nem indul el.

A megoldás az, hogy a legújabb Raspberry Pi OS-t egy SD-kártyára írják, és lefuttatják a szokásos rpi-eeprom frissítést, amely a pieeprom-2026-01-09.bin vagy újabb rendszerbetöltőt telepíti. Ezután más rendszerek is használhatók.

## Hogyan lehet megkülönböztetni

Az új változatot a lap alján lévő nagy, négyzet alakú RAM-chip jelzi. A processzor melletti "© 2025" felirat is az átdolgozásra utal, bár a dátum a hardverrevízióra vonatkozik, nem a gyártás idejére.

## Háttér

A változás egy héttel azután jön, hogy a Raspberry Pi a memóriaköltségek emelkedése miatt áremelést jelentett be a Pi 4-re, a Pi 5-re és a Compute Module-okra. A vásárlóknak az új lap frissített firmware-rel egyszerűen cserélhető, de aki régebbi lapokhoz előkészített SD-kártyákat tart, váltás előtt frissítse őket.
Erről írt még: [Notebookcheck](https://www.notebookcheck.net/Raspberry-Pi-relaunching-Raspberry-Pi-4-Model-B-with-new-version.1220501.0.html)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/raspberry-pi-4-rev-1-5-dual-ram), 2026. február 5.
