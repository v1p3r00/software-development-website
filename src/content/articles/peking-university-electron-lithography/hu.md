---
title: "4 nanométeres mintát készítettek egy pekingi laborban, a gyors gyártás viszont csak számítás"
description: "A Pekingi Egyetem módszere a laborban óránként 15 kis szeletet bírt. Az 532 nagy szelet elméleti adat, valódi áramkört pedig még nem tudnak így készíteni."
cover: "/images/library/lib-hw-wafer-2/cover.webp"
coverAlt: "Mintázott szilíciumszelet közelről"
coverCredit: "Fotó: Rob Bulmahn / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5C2A5953R_-_49913961083_%E2%80%93_Silicon_Wafer_20200519.jpg"
tags: [it-hírek, hardware, chips]
date: 2027-01-02 07:33
image: /articles/peking-university-electron-lithography/share-hu.jpg
---

A Pekingi Egyetem vezette kutatócsoport 4 nanométeres mintákat hozott létre egy új elektronlitográfiai eljárással, amely egyszerre nagy felületet világít meg. A még nem lektorált tanulmányról január 1-jén a Wccftech számolt be. Az eljárás laborkísérlet, a sokat idézett óránkénti 532 szeletet pedig senki nem mutatta be a gyakorlatban.

A módszer neve Diffuse Electron Projection Lithography, röviden DEPL. A munkában a nankingi Southeast University kutatói is részt vettek. A preprint olyan tanulmány, amelyet független szakértők még nem ellenőriztek.

## Hogyan működik

A hagyományos elektronsugaras gépek vákuumban, vonalról vonalra rajzolják meg a mintát. Ez nagyon pontos, de lassú. A DEPL inkább arra hasonlít, amikor egy lámpa sablonon keresztül világít.

A 10-20 keV energiájú elektronok nagyon vékony membránablakokon át jutnak ki a levegőre. Ott gázmolekulákkal ütköznek, és néhány milliméterrel a szelet fölött egyenletes felhővé szóródnak. Magát a szeletet nem kell vákuumba tenni, és mágneses lencsék sem kellenek.

A sablon egyetlen réteg arany nanorészecske, amely közvetlenül az érzékeny bevonaton fekszik. A tanulmány kiegészítő anyaga szerint az 5 keV-os elektronok 54 százaléka jut át egy 20 nanométeres aranyrétegen. A többit az arany megfogja, és a cikk szerint ez a különbség elég ahhoz, hogy kirajzolódjon a minta. Az aranyat a végén lemossák.

## Laboreredmény és számítás

A kétféle adatot érdemes különválasztani.

**Ezt mutatták be a laborban:**

- 4 nanométeres részletek, szabályosan ismétlődő formákban
- óránként 15 szelet
- 4 hüvelykes, nagyjából 100 milliméter átmérőjű szeletek

**Ezt számolta ki a csapat:**

- óránként legfeljebb 532 szelet egy nagyobb gépen
- 300 milliméteres szeletek, amilyeneket a modern gyárak használnak

A Wccftech szerint a nagyobb szám „tisztán elméleti”. Egy 300 milliméteres szelet felülete körülbelül kilencszerese a 4 hüvelykesének, tehát a becslés hatalmas méretugrással számol.

## Miért nem 4 nm-es csip ez

Az aranyrészecskék maguktól rendeződnek ismétlődő mintába. Egy processzorhoz több milliárd különböző, pontosan elhelyezett alakzat kell, és ezt az eljárás még nem tudja. A csipgyártásban a „4 nm” ráadásul egy gyártási generáció neve is. Nem azt jelenti, hogy a csip minden része 4 nanométeres.

A Wccftech további akadályokat is felsorol:

- Az elektronfelhőnek egy sokkal nagyobb szelet fölött is egyenletesnek kell maradnia.
- A szelethez érő maszk szennyeződést, karcolást és hibát okozhat.
- Nem bizonyított, hogy tömeggyártásban fémszennyezés nélkül el lehet távolítani az aranyat.
- A levegőben szóródó elektronok elmoshatják a sűrűn elhelyezett szerkezetek szélét.

A lap szerint az eljárásból egyhamar nem lesz csúcscsip. Különleges nanoszerkezeteknél, memóriánál vagy fejlett tokozásnál viszont hasznos lehet, ha megoldják a mintázás és a szennyeződés gondját.

## Miért keres Kína más utat

A legfejlettebb csipek a holland ASML extrém ultraibolya (EUV) gépein készülnek. Ezek 13,5 nanométeres hullámhosszú fénnyel és a Zeiss bonyolult tükreivel dolgoznak. Kína az exportkorlátozások miatt nem veheti meg őket. A Wccftech szerint az Egyesült Államok állítólag az ASML régebbi gépeihez való hozzáférést is szűkítené.

A kínai egyetemek és cégek ezért egyszerre több megoldást próbálnak ki, köztük saját EUV-fényforrást és elektronsugaras gépeket is. Egy érdekes laboreredmény csak az egyik lépés. Általában sok év, mire olyan gép lesz belőle, amely éjjel-nappal, kevés hibával működik.

## Mit jelent ez neked

Ha számítógépet vagy telefont vennél, semmi nem változik. Az eredmény a közeljövőben sem a csipek árára, sem a kínálatra nincs hatással.

Hasonló híreknél három dolgot figyelj meg: mekkora volt a szelet, valódi áramkör volt-e a minta, és hány működő csip készült. Most a szelet kicsi volt, a minta ismétlődő, működő csipről pedig nem írnak a források.

Forrás: [Wccftech](https://wccftech.com/forget-asml-peking-universitys-new-electron-lithography-teases-4nm-chips-for-china-at-532-wafers-per-hour/), [Research Square (kiegészítő anyag)](https://assets-eu.researchsquare.com/files/rs-9432451/v1/8cf882f6a34cb262161b22e8.pdf)
