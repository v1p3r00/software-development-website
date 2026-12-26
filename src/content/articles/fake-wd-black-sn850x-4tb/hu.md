---
title: "Hamis 4 TB-os WD_BLACK SN850X: a szoftver újnak látta, egy 400 GB-os másoláson bukott le"
description: "Egy vevő nagyjából 221 dollárt fizetett egy használt SSD-ért a kínai Xianyu piactéren. A meghajtó papíron alig futott, a kapacitása viszont hamis volt."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe SSD meghajtó"
coverCredit: "Fotó: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-hírek, hardware, storage]
date: 2026-12-26 07:00
image: /articles/fake-wd-black-sn850x-4tb/share-hu.jpg
---

Hamisítványt kapott az a vevő, aki 1480 jüanért, körülbelül 221 dollárért vett egy használt, 4 TB-os WD_BLACK SN850X SSD-t a kínai Xianyu használtpiacon. Az esetről a Wccftech írt december 24-én, egy Clark Kent néven posztoló X-felhasználó beszámolója alapján.

A meghajtó elsőre kiváló állapotú, jó vételnek tűnt. A CrystalDiskInfo, a meghajtók állapotát kiolvasó népszerű program mindössze három óra üzemidőt mutatott. A kis fájlokkal végzett sebességmérés 7000 MB/s-ig jutott.

## Egy nagy másolás leplezte le

A baj akkor derült ki, amikor a vevő egy 400 GB-os mappát másolt a meghajtóra. Nagyjából két perccel később az SSD már a dobozában várta a visszaküldést.

A H2testw nevű ingyenes program, amely teleírja, majd visszaolvassa a meghajtót, megerősítette, hogy a kijelzett kapacitást meghamisították.

## Három árulkodó jel

A Wccftech három további ellenőrzést emel ki az esetből:

- **A gyártó saját programja.** A SanDisk Dashboard nem ismerte fel a meghajtó firmware-ét, ezért sem ellenőrizni, sem frissíteni nem tudta az SSD-t.
- **Sebesség hosszú írás közben.** Több mint 150 GB folyamatos írás után a tempó 300 MB/s alá esett. A cikk szerint az eredeti 4 TB-os SN850X akkor is jóval 1200 MB/s fölött marad, amikor a gyors gyorsítótára betelt.
- **Az áramköri lap.** A hamisítványnak csak az egyik oldalán voltak chipek, mellettük üres forrasztási helyekkel. A Wccftech szerint az eredeti 4 TB-os modell mindkét oldalán van memória, egyoldalas csak az 1 és a 2 TB-os változat.

A háromórás üzemidő tehát semmit sem bizonyított. A cikk arra figyelmeztet, hogy a CrystalDiskInfóhoz hasonló programokat könnyű becsapni.

## Miért volt csábító az ár

A memória és a tárhely megdrágult, a Wccftech pedig a mostani memóriahiánnyal hozza összefüggésbe az ilyen csalásokat. Összehasonlításként megemlíti, hogy egy eredeti 4 TB-os Samsung 990 PRO 300 dollár kedvezménnyel is 799,99 dollár az Amazonon. Ha egy ajánlat ennek alig több mint a negyede, érdemes gyanakodni.

Ugyanez a vevő korábban is pórul járt használt hardverrel. Egy 2000 dollárért vett RTX 4090 átment a FurMark terheléses teszten, a memtest_vulkan viszont hibákat talált a videomemóriájában.

Mindez egyetlen vevő beszámolója egyetlen meghajtóról, tehát nem derül ki belőle, mennyire gyakoriak az ilyen hamisítványok.

## Mit jelent ez neked

A hamis kapacitású meghajtó azért veszélyes, mert addig működni látszik, amíg nem kell több adatot tárolnia, mint amennyi ténylegesen ráfér. Az ezután rámásolt fájlok elveszhetnek.

Ha használt vagy feltűnően olcsó SSD-t veszel, teszteld, mielőtt bármi fontosat rábízol:

- írd tele az üres meghajtót a H2testw-vel, és olvastasd vissza vele az adatokat
- nyisd meg a gyártó saját programját, és nézd meg, felismeri-e a modellt és a firmware-t
- hasonlítsd össze az áramköri lapot az azonos kapacitású eredeti fotóival
- mindezt addig végezd el, amíg még visszaküldheted

Olyan módon fizess, amelyhez vásárlóvédelem jár, és a visszaküldési határidő végéig tartsd meg a csomagolást és a mérésekről készült képernyőképeket.

Forrás: [Wccftech](https://wccftech.com/4tb-nvme-ssd-scams-counterfeit-wd-black-sn850x-221/)
