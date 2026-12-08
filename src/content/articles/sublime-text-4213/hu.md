---
title: "Python 3.14-re vált a Sublime Text 4213"
description: "A kiadás újraírt C#-kiemelést és fájlikon-témákat is hoz."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, fejlesztés, alkalmazások]
date: 2026-09-21 20:15
---

A Sublime HQ kiadta a Sublime Text 4213-as buildjét, ez a kódszerkesztő első nagy frissítése 2025 májusa óta. A legnagyobb változás a háttérben történt: a bővítmények alapértelmezésben már Python 3.14-en futnak a Python 3.8 helyett. Az OMG! Ubuntu 2026. szeptember 21-én írt a kiadásról.

## Python 3.14 a bővítményeknek

A Sublime Text bővítményrendszere beágyazott Python futtatókörnyezetre épül. A Python 3.8 támogatása 2024-ben véget ért, így a 3.14-re váltással a bővítmények fejlesztői friss nyelvet és szabványos könyvtárat kapnak. A régi Python 3.3-as környezet még benne van a csomagban, de alapból ki van kapcsolva, és a fejlesztők szerint egy későbbi buildből eltávolítják. Az erre épülő bővítményeket frissíteni kell.

## Szerkesztő funkciók

A 4213-as build átírt C# szintaxisdefiníciót tartalmaz, ami pontosabb kiemelést adhat a modern C# kódhoz. A fájlikon-témák mostantól JSON-ban is megadhatók, így a csomagok lecserélhetik az oldalsávban és a füleken látható ikonokat. Az új `open_terminal` parancs terminált nyit az aktuális mappában. A hatókör-szelektorok új `>` operátort kapnak, amely csak a közvetlen gyermek hatókörökre illeszkedik, ez a témák és szintaxisok készítőinek segít.

Ha egy fájl a szerkesztőn kívül megváltozott, a visszavonási előzmény már nem töltődik vissza, így nem lesznek zavaros visszavonási lépések. A build támogatja a reftables formátumot használó Git tárolókat, és új `io_workers` beállítást hoz a háttérben futó fájlműveletek szabályozására.

## Linuxos javítások

A linuxos felhasználók hosszú hibajavítási listát kapnak. Ez érinti a modális párbeszédablakokat, a Chrome-ból a szerkesztőbe húzást, az elsődleges kijelölés vágólapját, a beragadó módosítóbillentyűket, a KDE alternatív karaktereit, a fülek húzását Wayland alatt, valamint a pkexec vagy gksudo segítségével történő mentéskor használt PATH változót.

## Hogyan szerezhető be

Ubuntun és más Debian-alapú rendszereken a Sublime Text DEB csomagból vagy a hivatalos APT tárolóból telepíthető, utóbbi automatikusan hozza a frissítéseket. Létezik nem hivatalos Snap csomag is, amelyet a Snapcrafters közösség tart karban, telepítése: `sudo snap install sublime-text --classic`. A Sublime Text ingyen kipróbálható, folyamatos használathoz licenc kell.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/sublime-text-python-3-14-update), 2026. szeptember 21.
