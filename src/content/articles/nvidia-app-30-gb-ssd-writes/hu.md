---
title: "Egyetlen képernyőkép után 30 GB-ot írhat az SSD-re az Nvidia app egy felhasználó szerint"
description: "Egy fórumozó szerint az átfedés a következő indításkor az egész galériát újraindexeli. Az Nvidia nem válaszolt, a Notebookcheck nem tudta előidézni a hibát."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardware, nvidia]
date: 2026-12-26 07:16
image: /articles/nvidia-app-30-gb-ssd-writes/share-hu.jpg
---

Az Nvidia GeForce-fórumának egyik felhasználója szerint egyetlen képernyőkép is elég ahhoz, hogy az Nvidia app a következő indításkor nagyjából 30 GB-ot írjon az SSD-re. A bejelentésről a Notebookcheck számolt be december 24-én. Az Nvidia addig nem válaszolt, és a lapnak sem sikerült előidéznie a hibát, így ez egyelőre egyetlen felhasználó megfigyelése.

## Mit ír le a felhasználó

A JohnB1911 néven író felhasználó galériájában körülbelül 27 000 fájl van. Beszámolója szerint az Nvidia app átfedése (overlay) egy képernyőkép után az egész galériát megváltozottnak tekinti, és a következő indításkor mindent újraindexel. Ezen a gépen egy ilyen kör nagyjából 40 percig tartott.

A jelek: folyamatos lemezírás, magas processzorterhelés indítás után és hangosabb ventilátorok. Ha közben bezárják az átfedést, a folyamat állítólag elölről kezdődik. Az érintett verzió: 11.0.9.603.

## A feltételezett ok

Az átfedés ellenőrzőösszeggel figyeli a galéria mappáját, vagyis egy olyan számmal, amely a mappa változásakor módosul. A felhasználó naplófájljai szerint a program képernyőkép után kétszer számolja ki ezt, nagyjából 0,4 másodperc különbséggel, és az elsőt menti el. Ha a második eltér, a következő indításkor nem egyeznek az értékek, és az app újraépíti az indexet.

Egy alkalommal 41 HDR képernyőkép közül 37-nél különbözött a két érték.

Ugyanez a felhasználó egy korábbi témában azt írta, hogy az átfedés indításonként körülbelül 30 000-szer ír újra egy 5,3 MB-os indexfájlt. Ez összesen nagyjából 157 GB, amelyből becslése szerint 30 GB jut el ténylegesen az SSD-ig.

## Mennyire komoly

A Notebookcheck utánaszámolt. Ha ez minden nap megtörténne, évente körülbelül 11-23 TB írást jelentene. Egy átlagos 1 TB-os SSD-t nagyjából 600 TB-ra méreteznek, ennek tehát évi 2-4 százaléka fogyna el. A lap szerint ez pazarlás, de egy egészséges meghajtót önmagában aligha tesz tönkre.

Kételyek is vannak. Egy másik fórumozó, akinek több mint 10 000 képe van, hasonló újraindexelést jelzett, de nem a képernyőképeket nevezte meg oknak. Egy hozzászóló vitatja a hibát, és más programokat okol, amelyek módosítják a mappában lévő fájlokat.

A Notebookcheck szerint az eset független attól a novemberi GeForce-driverhibától, amely szintén sok SSD-írást okozott.

## Megkerülő megoldások, egyik sem hivatalos

- Az átfedés kikapcsolása a felhasználó gépén megszüntette az írást.
- Állítólag az is segít, ha leállítás előtt utolsóként egy egy másodperces videót veszel fel, és megtartod a felvételt.

## Mit jelent ez neked

Ha kicsi a galériád, vagy nem használod az átfedést, valószínűleg semmit sem veszel észre. Ha viszont több ezer képernyőképet tárolsz, és a gép indítás után percekig hangos és terhelt, nézd meg a Feladatkezelőben, melyik program ír a lemezre.

Ha az Nvidia átfedése az, a legegyszerűbb próba a kikapcsolása. A régi képeket átteheted másik mappába is, de a felhasználó szerint a fájlok törlése ugyanezt az eltérést okozhatja. Emiatt a bejelentés miatt nem kell SSD-t cserélned. Figyeld az app frissítéseit és az Nvidia válaszát.

Forrás: [Notebookcheck](https://www.notebookcheck.net/Nvidia-app-bug-reportedly-writes-about-30-GB-to-a-user-s-SSD-at-startup-after-a-single-screenshot.1487511.0.html)
