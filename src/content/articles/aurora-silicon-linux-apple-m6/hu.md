---
title: "Megjelent az Aurora Silicon bétája, amely M1-től M6-ig hoz Linuxot az Apple gépeire"
description: "Az Asahira épülő projekt Omarchy, Fedora, Debian, Ubuntu és más kiadásokat kínál, de a támogatás szintje chipenként eltér."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini asztali számítógép"
coverCredit: "Fotó: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-hírek, linux, apple]
date: 2026-12-24 07:25
image: /articles/aurora-silicon-linux-apple-m6/share-hu.jpg
---

December 22-én kiadta első bétáját az Aurora Silicon, egy nyílt forráskódú projekt, amellyel Linux futtatható az Apple számítógépein. A béta az Apple saját chipjeire épülő Maceket célozza az M1-től az M6-ig, valamint az A18 Pro processzoros MacBook Neót. A Phoronix MI-re támaszkodó projektként írja le, és hangsúlyozza, hogy a támogatás chipenként változik.

## Miért szokatlan ez a kínálat

Az Apple nem ad linuxos meghajtókat, ezért önkénteseknek kell kideríteniük, hogyan működik a hardver. Ez minden új generációnál időbe telik.

A Phoronix szerint a hivatalos Linux-kernel az M1-et és az M2-t támogatja jól. A terület legismertebb projektje, az Asahi Linux az M3-ig jutott el. Egy másik projekt, a Gravity Linux csak egy héttel korábban adott hozzá M4-támogatást. Az Aurora Silicon most azt állítja, hogy az M6-ig lefedi a kínálatot.

Az új projekt az Asahi Linuxra épül, és nem áll kapcsolatban az Apple-lel.

## Mi működik

Jelenleg egy olcsóbb laptop, a MacBook Neo a legjobb példa. A projekt 31 működő és három részben működő funkciót sorol fel hozzá. A belső kijelző, a grafikus gyorsítás, a Vulkan 1.4, a Touch ID, a hangszórók, a kamera, a wifi és a Bluetooth is működőként szerepel. A Phoronix szintén a Neót tartja a gyakorlatban legjobban támogatott modellnek.

Az Aurora Silicon saját Vulkan és OpenGL grafikus meghajtót használ. Futtat x86-os processzorra írt játékokat és más programokat, és a videógyorsítást is támogatja.

A többi modell állapotát nyilvános hardverlista követi a GitHubon, chipek és termékek szerint. Ezek a projekt saját közlései, független tesztet egyik forrás sem tartalmaz.

## Melyik Linux telepíthető

Két út van. A projekt fő kiadása az Omarchy Mac, amelynek külön letöltése van. A másik az Aurora telepítője, jelenleg a 0.2.0-beta.3 verzió, amely ezeket kínálja:

- Fedora, Arch Linux ARM, Debian és NixOS KDE Plasma vagy GNOME asztallal, illetve minimális felülettel
- Ubuntu-alapú kiadás GNOME-mal vagy minimális felülettel

A projekt olyan meghajtókon is dolgozik, amelyekkel a Windows közvetlenül indulna el a Macen. Az oldal csak annyit ír, hogy hamarosan jön, dátumot nem ad.

## Két megközelítés ugyanarra a feladatra

A hivatalos Linux-kernel lassabban halad. A készülő Linux 7.5 módosításai csak minimális támogatást adnak az M5-ös laptopokhoz, ami szöveges konzolig elég, ahogy december 12-én megírtuk. Ennek az útnak az az előnye, hogy a kód átmegy a kernel ellenőrzésén, és később minden disztribúcióba eljut.

Az Aurora Silicon hamarabb ad több funkciót, cserébe a frissítéseknél és a javításoknál egyetlen fiatal projektre vagy utalva. Hogy az MI segítségével készült kód hosszabb távon mennyire lesz megbízható, azt egy első bétából nem lehet megítélni.

## Mit jelent ez neked

Ha a Maceddel dolgozol, azon egyelőre ne kísérletezz. Ez béta szoftver, amely a lemezen lévő rendszert módosítja.

Ha van tartalék géped, ebben a sorrendben haladj:

- Keresd meg a pontos modelledet a projekt eszközlistájában, és nézd meg az összes fontos funkciót, például az alvó módot, a külső kijelzőt vagy a mikrofont.
- Készíts teljes biztonsági mentést, és próbáld ki, hogy vissza is tudod állítani.
- Kezdés előtt olvasd el a telepítési dokumentációt, az eltávolításról szóló részt is.

M1-es vagy M2-es gépen előbb hasonlítsd össze az Asahi Linuxszal, mert ezeknek a chipeknek a támogatása érett a leghosszabb ideig.

Források: [Phoronix](https://www.phoronix.com/news/Aurora-Silicon-Beta), [Aurora Silicon](https://aurorasilicon.org/)
