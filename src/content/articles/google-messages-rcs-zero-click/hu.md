---
title: "Érintés nélkül futtatható kód a Google Üzenetekben: egy kutató RCS-melléklettel mutatta meg"
description: "A támadási lánc egy Pixel 9 Pro XL-en az alkalmazáson belül futtatott kódot. A Google a Play Áruházból érkező frissítéssel zárta le a belépési pontot."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Három androidos okostelefon"
coverCredit: "Fotó: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-hírek, security, android]
date: 2026-12-23 07:39
image: /articles/google-messages-rcs-zero-click/share-hu.jpg
---

Gabriele Digregorio biztonsági kutató olyan támadási láncot tett közzé, amellyel a Google Üzenetek alkalmazásban kódot lehetett futtatni egy androidos telefonon úgy, hogy a tulajdonos semmire sem koppintott. A támadás egy RCS-en küldött melléklettel indul. Az RCS az SMS-t felváltó üzenetküldési szabvány. A kutatásról a The Hacker News december 21-én számolt be. A Google az alkalmazás újabb verzióiban már lezárta a belépési pontot.

Kutatói bemutatóról van szó, a cikk nem említ valódi felhasználók elleni támadást.

## Hogyan működött a támadás

A Google Üzenetek alapbeállítás szerint a háttérben letölti a beérkező RCS-mellékleteket. Az alkalmazás a küldő által megadott fájlnevet használta, és nem távolította el belőle az útvonalat jelölő karaktereket. Egy "../" kezdetű névvel ezért a mellékletek mappáján kívülre, az alkalmazás belső fájljai közé is lehetett fájlt tenni.

A lánc többi része több lépésből állt:

- A támadó hamis beállításfájlokat helyezett el a spamszűrő összetevőhöz.
- Az alkalmazás ezeket a következő újraindításkor betöltötte.
- Egy ismeretlen számról érkező egyszerű SMS elindította a spamellenőrzést, az pedig lefuttatta az elhelyezett kódot.
- Egy memóriakezelési hiba révén ezután a támadó saját programja is elindulhatott.

Az elhelyezett fájlok az alkalmazás összeomlását is túlélték. Hátsó ajtóként működtek, amíg a tulajdonos nem törölte az alkalmazás adatait.

## A módszer korlátai

A kutató egy Pixel 9 Pro XL-en készítette és tesztelte a láncot. Nem sikerült minden alkalommal, mert a memóriát érintő lépés a telefon állapotától és az alkalmazás pontos verziójától is függött. Sikertelen kísérlet után a támadó egy újabb üzenettel ismét próbálkozhatott.

Működő RCS-fiókra is szükség volt, és a fájlt közvetlenül az RCS-szolgáltatáson át kellett elküldeni, mert az alkalmazás saját küldési funkciója megtisztítja a fájlneveket. A kód a Google Üzenetek folyamatán belül futott, vagyis ott, ahol az alkalmazás a beszélgetéseidet kezeli.

## Mit javított a Google

Digregorio szeptember 2-án jelentette a problémát. A Google szeptember 23-án fogadta el, november 19-én pedig 5000 dolláros különdíjat adott az újszerű módszerért a mobilos hibavadászprogramjában.

A kutató az alkalmazás 47 nyilvános verzióját elemezte. Eszerint a fájlnevek javítása a 328483063-as buildben jutott el mindenkihez, a 329290063-as build pedig két olyan összetevő-formátumot is letilt, amelyet a támadás kihasznált. Az elemzés AI-modell segítségével készült, és a lehető legjobb becslésként kell kezelni.

Maradtak gyenge pontok. A kutató szerint egy második útvonalhiba és a memóriahiba a jelenlegi verziókban is megvan, de a támadás csak a most lezárt belépési ponton át érhette el őket.

## Egyelőre nincs CVE-szám

A hibák nem kaptak CVE-azonosítót. A kutató rákérdezett erre a Google-nél, de nem kapott választ. Ez azoknak a cégeknek fontos, amelyek biztonsági eszközei ismert CVE-számokat keresnek, mert ezek lehet, hogy nem jelzik az alkalmazás elavult verzióját.

## Mit jelent ez neked

A javítás az alkalmazással érkezik, nem a havi androidos biztonsági frissítéssel. Nyisd meg a Play Áruházat, keresd meg a Google Üzeneteket, és telepítsd a felkínált frissítést. Ha be van kapcsolva az automatikus frissítés, valószínűleg már megkaptad. Azokat a telefonokat viszont nézd meg, amelyek ritkán csatlakoznak Wi-Fi-hez, vagy kevés rajtuk a szabad hely.

Ha a cégedben központilag kezelitek az androidos telefonokat, állíts be minimális verziót a Google Üzenetekhez. A legfrissebb Android-javítás mellett is futhat a telefonon elavult üzenetküldő, ezért a rendszer mellett az alkalmazások verzióját is ellenőrizd.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/researcher-chains-rcs-attachment-flaw.html)
