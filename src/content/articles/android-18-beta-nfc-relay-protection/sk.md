---
title: "Beta Androidu 18 pridáva oddelené povolenia NFC proti podvodom s platbami"
description: "Aplikácie čítajúce karty a služby, ktoré ich emulujú, potrebujú rôzne povolenia. Pribudol aj PNG kodek v Ruste."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, mobil]
date: 2026-12-05 22:15
---

Google vydal prvú betaverziu Androidu 18 a jedna z hlavných bezpečnostných zmien mieri na podvody s bezkontaktnými platbami. Aplikácie, ktoré cez NFC čítajú platobné karty, a služby, ktoré karty emulujú, teraz potrebujú samostatné oprávnenia. Anamarija Pogorelec z Help Net Security o vydaní písala 7. decembra 2026.

## Rozdelené NFC oprávnenia

Doteraz ten istý NFC prístup pokrýval čítanie karty aj vydávanie sa za kartu. Podľa Googlu rozdelenie mieri na relay phishing. Pri takom útoku obeť presvedčia, aby priložila kartu k telefónu, a údaje karty sa naživo prenášajú do zariadenia zločinca pri platobnom termináli alebo pri bankomate s NFC, čo vedie k podvodným transakciám. So samostatnými oprávneniami aplikácia, ktorá kartu len číta, sa nemôže správať ako karta a naopak.

## PNG dekodér v Ruste

Prvá beta prináša aj PNG kodek napísaný v Ruste do grafického systému Androidu. Matthew McCullough, viceprezident produktového manažmentu pre vývojárov Androidu, uviedol, že má aplikácie lepšie chrániť pred zraniteľnosťami poškodenia pamäte pri vykresľovaní nedôveryhodných obrázkov. Dekodéry obrázkov sú častým cieľom, pretože spracúvajú súbory z cudzích zdrojov.

## Ďalšie zmeny súkromia

Vydanie sprísňuje aj ďalšie oblasti. Prepínač polohy vo Photo Pickeri teraz pokrýva aj ďalší spôsob, ktorým si aplikácie pýtajú fotky, takže používateľ rozhodne, či zdieľa údaje o polohe. Aplikácie cielené na Android 18 musia v niektorých tokoch zdieľania a fotoaparátu výslovne udeliť prístup k súborom. Vo WebView je prístup k Android content URI predvolene vypnutý, takže škodlivá stránka nemôže využiť práva hostiteľskej aplikácie na čítanie údajov. Vstavané inteligentné služby bežia v prísnejšom sandboxe a majú obmedzené možnosti skrývať indikátory mikrofónu a kamery.

## Pre vývojárov

Medzi ďalšie zmeny patria mäkké limity pamäte pre služby na pozadí, predvolený časovo riadený garbage collector, prevod fotiek HEIF na JPEG priamo v zariadení vo Photo Pickeri a inštalátor webových aplikácií v zariadení, cez ktorý môžu prehliadače inštalovať podporované webové aplikácie. Okná na desktope si pri otočení displeja zachovajú polohu.

Beta beží na podporovaných telefónoch Pixel a v Android Emulatore. Google plánuje aktualizácie približne každé dva týždne a stabilitu platformy chystá na február 2027. Podrobnosti sú v [príspevku na blogu pre vývojárov](https://developer.android.com/blog/posts/the-first-beta-of-android-18).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/google-android-18-beta-1-released/), 7. decembra 2026
