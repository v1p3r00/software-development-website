---
title: "Forgó Nipkow-dobokkal és négy LED-del mutatja az időt egy házilag épített karóra"
description: "Sebastian Kraus csuklóméretűre kicsinyítette a 19. századi tévés letapogatás elvét. Az atompunk órát ESP32 és egy apró drónmotor hajtja."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Otthoni elektronikai munkapad szerszámokkal és alkatrészekkel"
coverCredit: "Fotó: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-hírek, maker, viselhető-eszközök, barkács]
date: 2026-12-08 07:00
---

Sebastian Kraus olyan karórát épített, amely forgó Nipkow-dobokkal jeleníti meg az időt, vagyis azzal a mechanikus letapogatási módszerrel, amely a televízió legkorábbi kísérleteihez nyúlik vissza. A Hackaday.io oldalon dokumentált projektet a Hackaday december 7-én mutatta be. Az óra mindössze négy LED-del rajzolja ki az idő mind a négy számjegyét.

Kraus Atompunk Nipkow-Display Wristwatchnak nevezte az órát. Elismeri, hogy egy digitális órába senkinek sincs szüksége mozgó alkatrészekre, de szerinte egy hétköznapi, OLED-kijelzős okosórából hiányzik a lélek.

## 1884-től a csuklóig

A Nipkow-tárcsa 1884-ből származik: egy forgó korong, amelyen spirálisan elhelyezett lyukak sorról sorra tapogatják le a képet, és a korai mechanikus televíziók alapja volt. Kraus arra volt kíváncsi, kicsinyíthető-e az elv csuklóméretűre, és a projektoldala szerint a válasz egyértelmű igen.

Lapos korong helyett az óra dobokat használ. A Hackaday úgy írta le, hogy olyan, mint egy Nipkow-tárcsa, csak 90 fokban körbehajlítva. A projektoldal szerint két dob van, az egyik az órákat, a másik a perceket mutatja, mindkettő egy átlátszó üvegcsőben forog, a kettőt pedig egy polírozott rozsdamentes acél híd választja el.

## Hogyan működik a kijelző

A dobok belsejében számjegyenként egy LED mikroszekundumra időzített felvillanásokat küld a dob falán futó lyukakon keresztül. Minden számjegyhez öt, spirálban elhelyezett nyílás tartozik, ezek oszlopról oszlopra pásztáznak végig egy 5x7 pixeles mátrixot. A látás tehetetlensége miatt a szem úgy érzékeli, mintha a számok a hengerek felszínén lebegnének. Minden számjegynek nagyjából 72 fok jut a dob kerületéből, néhány fok levonásával, hogy ne legyenek szellemképek.

A Hackaday külön kiemelte, milyen elegáns megoldás, hogy mindössze négy LED kell hozzá.

Az első változat, a Mark-I egy olcsó ESP32-S3 fejlesztői panelen fut, amely az akkumulátor töltését is intézi, és ellenállásokon keresztül közvetlenül meg tudja hajtani a LED-eket. A dobokat egy 10 milliméteres drónmotor forgatja, amelyet egy olcsó mikrodrón-fordulatszám-szabályzó vezérel, a meghajtást pedig apró, 0,5 milliméteres O-gyűrűk viszik át szíjként. Az óra a tok oldalának dupla megérintésére ébred, az érintőgomb egy rézszalag-darab, amely az ESP32 kapacitív bemenetére csatlakozik.

## Időmérés kvarc nélkül

Az ESP32 panelen nincs külső 32,768 kHz-es órakvarc, és a belső oszcillátor alvó módban óránként perceket csúszott. Kraus szoftveresen oldotta meg a problémát: a chip négymásodpercenként felébred, a fő kvarchoz méri a belső oszcillátort, és kiegyenlíti az eltérést. Saját mérése szerint így naponta csak néhány másodperc a hiba.

## Fogyasztás és a következő változat

A forgó dobok sok energiát esznek. Készenlétben több napig bírja az óra, bekapcsolt kijelzővel azonban a Mark-I prototípus Kraus szerint valamivel kevesebb mint egy órát üzemel. A Hackaday cikke pár órás aktív időt említett.

Kraus már a Mark-II-n dolgozik. Ebben a drónmotort és a gumiszíjakat egy nyomtatott áramköri lapba épített, 12 milliméteres, saját fejlesztésű axiális fluxusú motor váltja, amely közvetlenül hajtja a dobokat. Az új változat saját, alacsony fogyasztású alaplapot, hőmérséklet-kompenzált órát és ipari Multi Jet Fusion eljárással készült nejlonházat kap. A cél egy nagyjából 20 százalékkal kisebb óra, körülbelül félnapos kijelzési idővel.

A külső az 1970-es évek ék alakú „autós óráit" és az 1950-es évek atomkorszakbeli stílusát ötvözi, az üveghengerek pedig elektroncső-hatást keltenek. Kraus a Mark-II motorjánál Carl Bugeja nyomtatott áramköri motorokkal kapcsolatos munkáját említi inspirációként.

Forrás: [Hackaday](https://hackaday.com/2026/12/07/our-favorite-atompunk-nipkow-drum-wristwatch/), [Hackaday.io projektoldal](https://hackaday.io/project/207451-atompunk-nipkow-display-wristwatch)
