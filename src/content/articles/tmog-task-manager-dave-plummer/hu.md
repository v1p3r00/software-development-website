---
title: "Linuxra is kiadta TMOG feladatkezelőjét Dave Plummer, a Microsoft egykori fejlesztője"
description: "A platformfüggetlen béta Windowson és macOS-en is fut."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, alkalmazások]
date: 2026-09-24 01:15
---

Dave Plummer, a Microsoft egykori fejlesztője, aki a 90-es években az eredeti Windows Feladatkezelőt írta, kiadta a TMOG bétáját, egy új rendszerfigyelőt Windowsra, macOS-re és Linuxra. A név a Task Manager OG rövidítése. Az OMG! Ubuntu 2026. szeptember 23-án számolt be a linuxos változatról.

## Mit mutat a TMOG

A TMOG valós idejű áttekintést ad arról, mit csinál a számítógép. Mutatja a folyamatonkénti erőforrás-használatot, az energiafelvételt, a processzor sebességét, az egyes magok állapotát, a hálózati kapcsolatokat és a lemezhelyet. Retró színtémái is vannak, és egy minimód, amely kis figyelőablakot nyit, választható skinekkel, köztük egy Winamp zenelejátszó stílusúval.

## MI-alapú kódoló ügynökkel készült

Plummer a Claude Code segítségével készítette a TMOG-ot, egy több mint 100 oldalas specifikáció alapján. Az OMG! Ubuntu szerint Plummer azt mondta, ha egyszerűen csak egy rendszerfigyelőt kérne az MI-eszköztől, használhatatlan szemetet kapna. A részletes specifikáció tette használhatóvá az eredményt.

Az alkalmazás mindhárom platformon közös C++ magot használ, mindegyiken natív felülettel: Linuxon Qt 6, macOS-en Swift és AppKit, Windowson Direct2D. Így minden rendszeren natív alkalmazásként néz ki és viselkedik, nem egyetlen platformfüggetlen eszközkészlettel.

## Ingyenes és fizetős funkciók

Az élő figyelés ingyenes. A Flight Recorder funkció, amellyel visszatekerhető, mit csinált a rendszer egy korábbi pillanatban, és egy processzor-teljesítménymérő eszköz a 39,95 dolláros fizetős Pro csomag része. Az OMG! Ubuntu nem írta meg, milyen licenc alatt jelent meg az alkalmazás.

## Telepítés Linuxra

A linuxos TMOG a tmog.org oldalról tölthető le .deb csomagként, AppImage-ként vagy önálló futtatható fájlként, 64 bites Intel és AMD processzorokra, valamint Arm64-re. Bétaként még lehetnek benne hibák és hiányzó funkciók.

## Miért fontos

Linuxra már rengeteg rendszerfigyelő létezik, a terminálos htoptól és btoptól a GNOME Rendszerfigyelőig és a KDE System Monitorig. A TMOG a szerzője miatt emelkedik ki, és mert látható példája annak, hogy egy tapasztalt fejlesztő MI-ügynökkel készít egy teljes, több platformon futó alkalmazást. A projekt azt is megmutatja, milyen szerepe van a részletes specifikációnak az ilyen eszközökkel végzett munkában.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/tmog-task-manager-linux-beta), 2026. szeptember 23.
