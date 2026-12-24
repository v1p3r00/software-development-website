---
title: "Raspberry Pi-s madáretető ismeri fel a vendégeit, hang alapján már 155 fajt talált"
description: "Egy barkácsoló 3D nyomtatott etetője Raspberry Pi 4-gyel és kamerával azonosítja a madarakat. A külön hangfelismerő tavasz óta 155 fajt hallott meg."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 egylapos számítógép"
coverCredit: "Fotó: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-hírek, maker, raspberry-pi]
date: 2026-12-24 07:01
image: /articles/raspberry-pi-bird-feeder-ai/share-hu.jpg
---

Egy Georg nevű barkácsoló olyan madáretetőt épített, amely felismeri, milyen madár érkezett enni. A 3D nyomtatott házban egy Raspberry Pi 4 és egy kamera van, a fajt a kép alapján szoftver azonosítja. Egy másik rendszer a madárhangokat figyeli, és 2026 tavasza óta 155 fajt ismert fel, írta december 23-án a Hackaday.

## Miből áll

Az etető egy már létező, 3D nyomtatható terven alapul, amelyet Georg úgy alakított át, hogy a madarak kényelmesebben üljenek rajta. A kamerában IMX477 érzékelő és kapcsolható infraszűrő van.

A felismerés lépésekben zajlik:

- A **Frigate** nevű, biztonsági kamerákhoz készült program először észreveszi, hogy madár van a képen.
- Az észlelést MQTT-n küldi tovább, ami okosotthonokban elterjedt, egyszerű üzenetküldő protokoll.
- Ezután a **Yet Another Who's At My Feeder** határozza meg a fajt, az iNaturalist adatain tanított modellel.

A hang külön úton jár. Egy hangforrás a BirdNET-Go programot látja el, amely a hangjuk alapján azonosítja a madarakat.

## A küszöb beállítása a nehéz rész

A program minden azonosításhoz megadja, mennyire biztos benne, a tulajdonosnak pedig el kell döntenie, mekkora értéket fogad el. A Hackaday szerint az egyensúly megtalálása volt a trükkös rész. Ha a küszöb túl alacsony, a rendszer rossz fajt nevez meg. Ha túl magas, olyan madarak is kimaradnak, amelyek tényleg ott voltak.

## Egy bagoly, amelyről senki nem tudott

A legnagyobb meglepetést a mikrofon hozta. A rendszer körülbelül 4500 hívást rögzített egy macskabagolytól, amelyről Georg addig nem tudta, hogy a közelben él. Egy ritka vendég, egy nílusi lúd is felkerült a listára.

A számok automatikus felismerésből származnak, ezért a 155 faj között téves is lehet. A BirdNET-Go az egész környék hangjait hallja, így magát az etetőt jóval kevesebb faj látogathatta.

## Ami elromlott

Két hibáról érdemes tudnod, ha hasonlót tervezel.

Egy verébcsapat összeomlasztotta a rendszert. Annyi madár érkezett egyszerre, hogy a szoftver túllépte a memóriakorlátot.

A kamera is kiesett a helyéről. Georg ezután riasztást állított be arra az esetre, ha fekete a kép, így egy hasonló hiba már nem marad észrevétlen.

## Mit jelent ez neked

Nem kell rögtön a teljes rendszert megépítened. A hangfelismerés egymagában is több fajt talál, és sem etető, sem kamera nem kell hozzá.

Ha képet is szeretnél, ezekre figyelj:

- Közepes küszöbbel kezdj, és egy-két hétig ellenőrizd kézzel az eredményeket, mielőtt módosítod.
- Korlátozd, hány észlelést dolgoz fel egyszerre a rendszer, hogy egy madárcsapat ne egye meg a memóriát.
- Állíts be riasztást hiányzó vagy fekete képre.
- A kamerát és a mikrofont a saját kertedre irányítsd. A mikrofon a szomszédokat és a járókelőket is felveheti, ezért ne őrizz meg olyan felvételt, amelyre nincs szükséged.

Az etetőt is tisztítsd rendszeresen, mert ahol sok madár eszik egy helyen, ott könnyen terjednek a betegségek.

Forrás: [Hackaday](https://hackaday.com/2026/12/23/crashing-the-bird-feeder-party/)
