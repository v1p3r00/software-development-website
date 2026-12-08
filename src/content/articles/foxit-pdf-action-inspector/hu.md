---
title: "Rejtett PDF-kockázatokat jelző eszközt adott ki a Foxit"
description: "A PDF Action Inspector beágyazott JavaScriptet keres a fájlokban."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, eszközök]
date: 2026-03-31 19:45
---

A Foxit PDF Action Inspector nevű biztonsági eszközzel bővítette PDF-szerkesztőjét. A funkció a Windowsra és macOS-re készült Foxit PDF Editor 2026.1-gyel érkezik, amelyről a Help Net Security 2026. március 31-én számolt be. A PDF-fájlokban beágyazott JavaScriptet és olyan viselkedést keres, amely magától megváltoztatja a dokumentumot.

## Miért kell átvizsgálni a PDF-eket

Egy PDF statikus oldalnak látszik, de a formátum aktív tartalmat is hordozhat. A JavaScript és az automatikus műveletek lefuthatnak a fájl megnyitásakor, nyomtatásakor vagy mentésekor. A Foxit szerint az ilyen önmódosító viselkedés kijátszhatja a kitakarást, érzékeny adatokat fedhet fel, vagy megváltoztathatja, mit mutat vagy nyomtat ki a dokumentum, anélkül hogy az olvasó észrevenné.

Evan Reiss, a Foxit Software marketingért felelős alelnöke szerint a legtöbb szervezet nem tudja, hogy a hétköznapi dokumentumok is tartalmazhatnak aktív kódot. A PDF Action Inspector Reiss szerint láthatóvá teszi a csapatok számára azokat a viselkedéseket, amelyek egyébként rejtve maradnának.

Az eszköz még azelőtt keresi ezeket az elemeket, hogy a felhasználó egy dokumentumra hagyatkozna, például egy kitakart szerződés elküldése vagy egy űrlap aláírása előtt. A Foxit nem tett közzé műszaki részleteket a vizsgálat működéséről, és a bejelentésből nem derül ki, hogy a funkció külön díjba kerül-e.

## További változások a 2026.1-ben

A kiadás több más frissítést is hoz:

- A Microsoft Azure Information Protection mostantól a Mac App Store-os változatban is elérhető.
- A Foxit PDF Editor és PDF Reader Macre készült kiadásai meg tudják nyitni a FileOpen-védelemmel ellátott PDF-eket.
- Stabilabb lett a licencelés és a bejelentkezés, egy új licencoldal pedig az előfizetés részleteit mutatja.
- Frissültek a jegyzetelési, fájlfelosztási és oldalkinyerési munkafolyamatok.
- A beépített MI-asszisztens új biztonsági, irányítási és megfelelőségi beállításokat kapott.

A Foxit PDF Editor 2026.1 már elérhető.

## Miért fontos

A PDF-ek az üzleti élet, a jog és a közigazgatás leggyakoribb fájljai közé tartoznak, és gyakran hordoznak adathalász támadásokat és kártevőket. A hibás kitakarások, amelyeknél rejtett szöveg marad egy közzétett dokumentumban, korábban kínos szivárgásokat okoztak. Egy eszköz, amely megmutatja a fájlban lévő aktív tartalmat, egy újabb ellenőrzési lehetőséget ad a jogi, megfelelőségi és biztonsági csapatoknak, mielőtt a dokumentumok elhagyják a szervezetet.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/foxit-pdf-action-inspector-windows-macos/), 2026. március 31.
