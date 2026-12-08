---
title: "Csoportházirenddel terjeszt kártevőt egy kínai kötődésű csoport az ESET szerint"
description: "A LongNosedGoblin délkelet-ázsiai és japán kormányokat támadott."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, APT, Windows]
date: 2025-12-18 12:15
---

Az ESET egy korábban ismeretlen, Kínához köthető kémcsoportot írt le, amelyet LongNosedGoblinnak nevez. A Help Net Security 2025. december 18-án számolt be a kutatásról. A csoport délkelet-ázsiai és japán kormányzati intézményeket támad, és a Windows csoportházirendjével terjeszti kártevőit a hálózatokon belül.

## A felfedezés

Az ESET 2024-ben bukkant a csoportra, amikor egy délkelet-ázsiai kormányzati szervezet hálózatában vizsgált gyanús tevékenységet. Az elemzés szerint a műveletek legalább 2023 szeptembere óta tartanak, 2025 szeptemberében pedig újabb aktivitást láttak ugyanabban a térségben. A kutatást Anton Cherepanov és Peter Strýček végezte.

## Terjedés csoportházirenddel

A csoportházirend (Group Policy) a Windows olyan funkciója, amellyel a rendszergazdák Active Directoryval egyszerre sok gép beállításait kezelik. A LongNosedGoblin ezzel juttat kártékony összetevőket a tartomány többi gépére. Így újabb sebezhetőségek kihasználása nélkül terjed, és beleolvad a szokásos adminisztratív forgalomba.

## Felhő mint vezérlőcsatorna

A kártevő felhőszolgáltatásokon keresztül kap parancsokat és cserél adatot, az ESET a Microsoft OneDrive és a Google Drive használatát figyelte meg. Egy uniós ország szervezete ellen bevetett NosyDoor-változat a Yandex Disket használta vezérlőszerverként.

## Az eszközkészlet

- NosyHistorian: böngészési előzményeket gyűjt Chrome-ból, Edge-ből és Firefoxból
- NosyDoor: adatokat gyűjt a gépről, fájlokat lop vagy töröl, parancsokat futtat
- NosyStealer: böngészőadatokat lop
- NosyDownloader: közvetlenül a memóriába tölt kártevőket
- NosyLogger: billentyűzetnaplózó, a nyílt forráskódú DuckSharp módosított változata
- Fordított SOCKS5 proxy és egy program, amely egy esetben hang- és képfelvételt indított

Anton Cherepanov, az ESET kutatója szerint a NosyDoor-változat használata arra utal, hogy a kártevőn több kínai csoport is osztozhat.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/eset-china-aligned-apt-group-policy/), 2025. december 18.
