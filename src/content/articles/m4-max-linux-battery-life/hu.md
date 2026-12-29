---
title: "2,4 wattra csökkent egy M4 Max MacBook Pro üresjárati fogyasztása Linuxon"
description: "AxxzyWasTaken 18 javítás után akár 64%-kal kisebb fogyasztást mért. Az adatok a fejlesztőtől származnak, nagyon sötét kijelzővel készültek."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, linux, apple, hardware]
date: 2026-12-29 07:26
image: /articles/m4-max-linux-battery-life/share-hu.jpg
---

Jelentősen csökkent a Linux fogyasztása egy M4 Max chipes MacBook Prón, legalábbis egy AxxzyWasTaken néven ismert fejlesztő mérései szerint. Bekapcsolt kijelzővel, futó program nélkül a laptop 3,49 watt helyett 2,38 wattot vesz fel. Az eredmény 2026. december 26-i, és a fejlesztő saját oldalán jelent meg, amely többek között az Aurora Siliconhoz beküldött módosításait követi.

## Az öt teszt

A gép egy 16 hüvelykes MacBook Pro 99,6 wattórás akkumulátorral és Linux 7.4-gyel. Az oldalon ezek a mediánértékek szerepelnek:

- **Üresjárat, bekapcsolt kijelző:** 3,49 helyett 2,38 watt, nagyjából 42 óra
- **Könnyű asztali használat:** 5,50 helyett 3,04 watt, nagyjából 33 óra
- **1080p videó lejátszóban:** 8,83 helyett 3,16 watt, nagyjából 32 óra
- **1080p videó böngészőben:** 8,50 helyett 3,56 watt, nagyjából 28 óra
- **Folyamatos görgetés:** 15,50 helyett 5,71 watt, nagyjából 17,5 óra

A megtakarítás 32 és 64% között van. A 3D-s csúcssebesség az oldal szerint nem változott.

## Az órákat kezeld óvatosan

Az üzemidők számított értékek, nem végigmért merítések. A fejlesztő az akkumulátor kapacitását osztotta el az átlagos fogyasztással. Egy-egy mérés csak 12 másodperces, és azután készült, hogy a rendszer megnyugodott.

A kijelző ráadásul nagyon sötét volt, 1000-es skálán 30-as fényerőn, a billentyűzet világítása pedig ki volt kapcsolva. A Wi-Fi működött. Maga az oldal is azt írja, hogy nagyobb fényerőnél rövidebb időre számíts. Egy átlagos munkanapon, váltakozó feladatokkal és olvasható kijelzővel jóval hamarabb lemerül a gép.

A számok egy embertől és egyetlen gépről származnak. Független tesztet nem találtunk.

## A macOS-hez képest

Üresjáratban az Apple saját rendszerével is van összevetés, azonos fényerőn. A macOS 4,78 wattot fogyasztott, ez körülbelül 21 óra. A legalacsonyabb linuxos érték, a 2,34 watt ennél 51%-kal kevesebb.

Ebből nem következik, hogy a Linux általában takarékosabb. Egy macOS a háttérben többet dolgozhat, a másik négy tesztet pedig nem vetették össze.

## Miből jön a megtakarítás

Nincs egyetlen nagy trükk, az oldal 18 egymásra épülő javításról ír. A december 28-án beküldött módosítások jól mutatják az irányt. Kikapcsolják a chip nem használt részeit, tovább hagyják aludni a processzormagok csoportjait, és energiát spórolnak az SSD kapcsolatán, valamint alvó módban a Bluetoothon.

Egy december 22-i bejegyzés szerint 17 módosítást már beküldtek nyilvános projektekbe, hogy mindenki használhassa őket. A december 28-iak az oldal olvasásakor még nyitottak voltak, vagyis nem fogadták be őket.

## Miért kell ennyi munka a Linuxhoz Macen

Az Apple nem ad linuxos meghajtókat. Önkénteseknek kell kideríteniük, hogyan altatható el a chip egy-egy része, és amelyik kimarad, az tovább fogyaszt. A legfeljebb M6-os Maceket támogató [Aurora Siliconról](/hu/articles/aurora-silicon-linux-apple-m6/) december 24-én írtunk. Az [Asahi Linux](/hu/articles/asahi-linux-7-4-progress/) ettől független, régebbi projekt.

## Mit jelent ez neked

Munkára használt Macre ne ezek miatt a számok miatt telepíts Linuxot. Az M4 támogatása fiatal, az energiatakarékos módosítások pedig gondot okozhatnak az alvó módnál vagy a csatlakoztatott eszközöknél.

Ha már próbálgatod a Linuxot ilyen gépen, várd meg, amíg a javítások a rendes frissítésekkel megérkeznek. Utána mérj te magad: töltsd fel teljesen az akkut, állítsd be a szokásos fényerőt, dolgozz két órát, és írd fel, hány százalék fogyott. Ez többet mond bármelyik táblázatnál.

Forrás: [AxxzyWasTaken fejlesztői oldala](https://axxzywastaken.github.io/aurora-feed/)
