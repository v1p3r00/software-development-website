---
title: "Adathalászat-álló telefonszám-ellenőrzésen dolgozik a FIDO Alliance"
description: "A PNPV az SMS-ben küldött egyszeri jelszavakat váltaná le egy egységes módszerrel."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, mobil]
date: 2026-12-05 20:45
---

A passkeyek mögött álló iparági szervezet, a FIDO Alliance szabványt kezdett fejleszteni annak ellenőrzésére, hogy valóban valakinél van-e egy telefonszám, SMS-kód küldése nélkül. A kezdeményezés neve Phone Number Possession Verification (PNPV). A Help Net Security 2026. december 7-én írt a bejelentésről.

## Mi a gond az SMS-kódokkal

A szöveges üzenetben küldött egyszer használatos kódok még mindig a leggyakoribb második azonosítási tényezők. A bejelentés szerint a többlépcsős azonosítást bekapcsoló amerikai felnőttek 83 százaléka SMS-kódot használ. Ezeket a kódokat viszont el lehet halászni, el lehet fogni és social engineeringgel meg lehet szerezni, ami fiókok átvételéhez vezet.

Andrew Shikiar, a FIDO Alliance ügyvezető igazgatója és vezérigazgatója szerint az SMS-ben küldött egyszeri kódok ma az online biztonság egyik leginkább kihasznált gyenge pontjai. Hozzátette, hogy mindenki csak annyira erős, mint a leggyengébb láncszeme, és túl sok szolgáltatásnál ez még mindig az SMS-kód.

## Hogyan működne a PNPV

A begépelt kód helyett a PNPV mobilszolgáltatók által hitelesített kriptográfiai igazolásokra és nulla tudású bizonyításokra épül. Ezekkel egy telefon igazolhatja, hogy egy adott szám hozzá tartozik, anélkül, hogy magát a számot feltétlenül felfedné.

Minden ellenőrzést kérő weboldal vagy alkalmazás egyedi, csak rá érvényes álnévi azonosítót kapna. Ez megakadályozza az oldalak közötti követést, és azt is, hogy a szolgáltatók megtudják, mely alkalmazásokba lép be a felhasználó. A tervezett felhasználási esetek közé tartozik a fióknyitás, a második tényezős ellenőrzés és a fiók-visszaállítás, vagyis éppen azok a helyzetek, ahol ma SMS-kódot használnak.

## Kik vesznek részt

A munka a FIDO mobil operációs rendszert fejlesztő tagjainak koncepcióira és egy telefonszám-birtoklási API korai terveire épül. Az ötlet a Google-től ered, amely elsőként kínált kriptográfiai telefonszám-ellenőrzést Androidon. A FIDO Alliance a W3C-vel, a Linux Foundationnel és szolgáltatói szervezetekkel dolgozik együtt, konkrét szolgáltatót nem neveztek meg. A protokollokat a FIDO2 műszaki munkacsoport egyik alcsoportja írja.

## Mi jön ezután

A bejelentés nem ad menetrendet. A cél egy olyan módszer, amely iOS-en, Androidon és a weben is ugyanúgy működik. Ha a szolgáltatók és a platformok átveszik, a PNPV a telefonszám-ellenőrzésnek az lehet, ami a passkey a jelszavaknak, de a sikere azon múlik, hány szolgáltató csatlakozik.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/fido-alliance-pnpv-solution/), 2026. december 7.
