---
title: "Akár négy hétig is elérhetetlen maradhat az Archive of Our Own egy biztonsági incidens után"
description: "A rajongói fikciós oldal állapotjelentéseit két óra alatt több millióan nézték meg."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, web]
date: 2026-10-29 23:15
---

Az Archive of Our Own (AO3), az internet egyik legnagyobb fanfiction-oldala 2026. október 29-én egy biztonsági incidens után leállt, és akár négy hétig is elérhetetlen maradhat. Az oldalt a nonprofit Organization for Transformative Works (OTW) működteti. A leállásról Amanda Silberling írt a TechCrunchon.

## Mi történt

Az oldal egy rutinszerűnek szánt éjszakai karbantartás után állt le. Az OTW első, az állapotoldalán közzétett közleménye szerint aznap egy biztonsági incidens nyomait észlelték az AO3-on. Az állapotoldal bejegyzései két órán belül milliós nézettséget értek el, ami mutatja, milyen sokan használják az oldalt.

Az AO3 Status fiók ezután az X-en becslést adott: a szolgáltatás helyreállítása nagyjából két hétig tart, de akár négy hét is lehet. Az OTW nyilvánosan nem magyarázta meg az incidens okát.

## Felhasználói adatok

Egy órákkal később közzétett hosszabb közleményben az OTW azt írta, hogy jelenleg nem hiszik, hogy a felhasználói adatbázist ellopták volna, de kizárni sem tudják. Az AO3 adatbázisa olyan fiókadatokat tartalmaz, amelyek között felhasználónév, e-mail-cím, IP-cím és hash-elt jelszó lehet. A jelszavakat iparági szabványnak megfelelő hash-eljárással tárolják, ami megnehezíti, de nem mindig teszi lehetetlenné a feltörésüket.

A felhasználóknak gyakorlati tanács, hogy változtassák meg a jelszavukat minden olyan oldalon, ahol ugyanazt használták, mint az AO3-on. Amikor az oldal visszatér, magát az AO3-jelszót is érdemes lesz megváltoztatni.

## Nem kapcsolódik a PHP-hibákhoz

Egyes rajongók a leállást az előző héten jelentett súlyos PHP-sérülékenységekkel hozták összefüggésbe, amelyeket a TechCrunch „PHP Armageddonnak” nevezett. A TechCrunch megjegyzi, hogy az AO3 Ruby on Railsre épül, nem PHP-ra, így az összefüggés valószínűtlen. Az OTW és az AO3 nem válaszolt a TechCrunch megkeresésére.

## Miért fontos

Az AO3 több millió művet tárol, és nagyon nagy írói és olvasói közössége van. Önkéntesek működtetik, adományokból, hirdetések nélkül. Egy ekkora oldalnak több hét leállás komoly csapás, de egy betörés után a vizsgálat és az újraépítés idejére való lekapcsolás az óvatos döntés. A leállás arra is emlékeztet, hogy a közösségi projektek is rengeteg személyes adatot tárolnak, és ugyanazokkal a fenyegetésekkel néznek szembe, mint a kereskedelmi platformok, gyakran sokkal kisebb költségvetéssel.

Erről írt még az [OTW Status](https://www.otwstatus.org/incidents/g12jnxck9g6h).

Forrás: [TechCrunch](https://techcrunch.com/2026/10/29/fan-fiction-site-archive-of-our-own-could-be-offline-for-up-to-4-weeks/), 2026. október 29.
