---
title: "Beta Audacity 4.0 prechádza na rozhranie v Qt"
description: "Zvukové jadro zostáva na staršom kóde a rozhranie opúšťa wxWidgets."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Posuvné regulátory zvukového mixážneho pultu"
coverCredit: "Foto: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-správy, kreatívne nástroje, zvuk, open source]
date: 2026-06-18 02:15
---

Vyšli prvé verejné betaverzie Audacity 4.0 a najväčšiu zmenu používatelia uvidia hneď: bezplatný zvukový editor dostal nové rozhranie postavené na Qt. OMG! Ubuntu 18. júna 2026 informoval o Audacity 4.0.0 beta 2, ktorá je dostupná pre Windows, macOS aj Linux.

## Nová tvár, známy motor

Rozhranie Audacity prešlo z knižnice wxWidgets na Qt. Pod ním však veľa zostáva po starom. Zvukový engine vrátane vstupu a výstupu súborov, ukladania projektov a vstavaných efektov je stále staršia kódová základňa, ktorú s novým rozhraním spája modul au3wrap. Podľa OMG! Ubuntu nejde o úplne nové Audacity.

Tím tak môže modernizovať časti, s ktorými používatelia pracujú, a ponechať overené jadro, ktoré spracúva zvuk.

## Novinky

Beta prináša viacero nástrojov a zmien v práci:

- Prepracovaný nástroj obálky na zmeny hlasitosti
- Spektrálnu úpravu vybraných frekvenčných oblastí
- Editor metadát
- Nahrávanie s predstihom (lead-in), predtým punch and roll
- Viac otvorených projektov naraz s kopírovaním klipov medzi nimi
- Prispôsobiteľné pracovné plochy
- Farebné klipy
- Prehľad projektu
- Vstavané ukladanie do cloudu cez Audio.com

## Zásuvné moduly a čo chýba

Moduly Nyquist a VST3 fungujú na všetkých platformách, na macOS aj AudioUnits a na Linuxe LV2. Niektoré funkcie zatiaľ zmizli: tempové stopy, moduly LADSPA a analyzátory Vamp. Zatiaľ nie je jasné, či sa vrátia pred stabilným vydaním.

## Opatrne

Projekty z Audacity 3 sa v 4.0 otvoria, no projekty uložené v 4.0 sa v 3.x pravdepodobne neotvoria. OMG! Ubuntu odporúča pred skúšaním bety zálohovať projekty a pri testovaní zaznamenal niekoľko tvrdých pádov, takže beta nie je pripravená na dôležitú prácu.

Betu možno stiahnuť zo stránky audacityteam.org/next alebo z GitHubu projektu. Pre Linux je zatiaľ k dispozícii len 64-bitový AppImage pre Intel a AMD, verzia pre ARM64 chýba.

## Audacity 3.7.8

Spolu s betou tím vydal aj Audacity 3.7.8 na bežné použitie. Opravuje import viackanálového FLAC a predvoľby efektu Distortion a zlepšuje zobrazenie HiDPI na Linuxe. Dátum finálneho vydania 4.0 nebol oznámený.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/audacity-4-0-beta), 18. júna 2026
