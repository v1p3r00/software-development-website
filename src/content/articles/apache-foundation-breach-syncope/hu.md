---
title: "Nyilvános demón keresztül jutottak be az Apache Software Foundation rendszereibe"
description: "A Syncope tesztszervere rendszergazdai belépést adott a látogatóknak. Az alapítvány szerint a projektek forráskódja és kiadásai nem érintettek."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, security, open-source]
date: 2026-12-31 07:44
image: /articles/apache-foundation-breach-syncope/share-hu.jpg
---

Illetéktelen behatoló jutott be az Apache Software Foundation (ASF) belső infrastruktúrájának egyes részeibe. Az alapítvány több száz nyílt forráskódú projekt mögött áll. A hozzáférést 2026. december 8-án észlelték, a biztonsági közlemény december 21-i keltezésű. A behatoló egy nyilvános demószerveren át jutott be, amely minden látogatónak rendszergazdai belépést adott a kipróbáláshoz.

„Nem gondoljuk, hogy bármelyik ASF-projekt forráskódja vagy kiadása érintett lenne” - közölte az alapítvány.

## Hogyan nyitott utat egy demó

A demón az Apache Syncope futott, az alapítvány saját szoftvere a felhasználói azonosítók és jogosultságok kezelésére. A rendszergazdai belépés szándékosan volt nyilvános, hogy bárki kipróbálhassa a terméket.

A gondot egy olyan összetevő okozta, amelyet a Syncope alapból tartalmaz. Ezzel a rendszergazda magán a szerveren is futtathat parancsokat. Aki belépett a demóba, az így az alkalmazáson kívülre is eljuthatott. A hiba azonosítója CVE-2026-149407.

A behatoló innen elért néhány belső rendszert, biztonsági mentést és az ezekben tárolt belépési adatokat. Az ASF lekapcsolta a demót, lezárta a használt útvonalakat, és lecserélte az esetleg kikerült belépési adatokat. Azokat a projekteket és partnereket is megkereste, amelyeknek teendőjük van.

## Amiről a közlemény nem beszél

A The Hacker News több hiányosságra is rámutat. A közleményből nem derül ki, hogy másoltak-e le adatokat, felhasználták-e máshol a kikerült belépési adatokat, és ki állt a behatolás mögött.

A súlyossági pontszámot is érdemes a helyén kezelni. A Syncope projekt „fontos” besorolást adott a hibának, az amerikai sebezhetőségi adatbázisban pedig 7,2 pont szerepel a 10-ből. Ez abból indul ki, hogy a támadónak már van rendszergazdai joga. A demószerveren viszont mindenkinek volt.

## Mely verziók érintettek

- **4.1.x:** a 4.1.4-ig bezárólag érintett. Frissíts a 4.1.5-ös vagy a 4.2.0-s verzióra.
- **4.0.x:** a 4.0.9-ig bezárólag érintett. Ehhez az ághoz nincs külön javítás, itt is a 4.1.5 vagy a 4.2.0 a megoldás.
- **3.0.x:** a 3.0.16-ig bezárólag érintett, a teendő ugyanaz.

Mindkét javított verzió december 18-án jelent meg. Összesen 24 hibát zárnak le, és ezek közül több külön lépéseket is igényel.

A frissítés önmagában kevés. A projekt azt kéri, hogy a rendszergazdák ellenőrizzék, nincs-e ott a ConnId CMD connector fájlja a beállított bundles könyvtárban, és ha ott van, töröljék. Ezután minden Syncope Core példányt újra kell indítani.

## Mit jelent ez a vállalkozásodnak

Ha csak valamelyik másik Apache-szoftvert használod, például a webszervert, az alapítvány nem kér tőled semmit. Azt ígéri, hogy ha ez változik, további érintetteket is megkeres. Ha Syncope-ot futtatsz, frissíts most, és végezd el a fenti lépéseket is.

Az eset annak is tanulságos, aki nyilvános demót vagy tesztoldalt üzemeltet:

- **Különítsd el.** A demóból ne vezessen hálózati út a belső rendszerekhez vagy a mentésekhez.
- **Ne legyen rajta valódi belépési adat.** Olyan fiókot és kulcsot használj, amely sehol máshol nem működik.
- **Számíts rossz szándékú látogatókra.** Kapcsolj ki minden funkciót, amely parancsot futtat vagy fájlt olvas.
- **Állítsd vissza gyakran.** Építsd újra a szervert rendszeresen tiszta másolatból, és állítsd le, ha már senkinek sem kell.

Forrás: [Apache Software Foundation](https://infra.apache.org/blog/security-notice-2026.html), [The Hacker News](https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html)
