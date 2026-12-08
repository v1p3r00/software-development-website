---
title: "Teljes Kitty grafikus protokollt kapott a Ghostty 1.4 terminál"
description: "Hét hónap fejlesztés után jelent meg, és animált képeket is megjelenít."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, fejlesztés]
date: 2026-10-29 06:15
---

2026. október 27-én, hét hónap munka után megjelent a nyílt forráskódú Ghostty terminálemulátor 1.4.0-s változata. A kiadási jegyzet szerint 172 közreműködő 2889 commitot készített. A legfontosabb újdonság a Kitty grafikus protokoll teljes támogatása, animált képekkel együtt, és jelentősen kisebb memóriahasználat.

## Teljes Kitty grafikus támogatás

A Kitty grafikus protokoll lehetővé teszi, hogy a programok képeket mutassanak közvetlenül a terminálban. A Ghostty eddig is támogatta a nagy részét. Az 1.4 hozzáadja az animációt és a relatív elhelyezést, a kiadási jegyzet szerint így a megvalósítás a közzétett specifikáció 100%-át lefedi. A Ghostty csapata szerint ezzel a Kittyn kívül ez az első terminál, amely ezt elérte. A képek feldolgozása egy 64 MiB-os mérésben nagyjából 16-szor gyorsabb lett.

## Kevesebb memória

A visszagörgethető előzményeket, vagyis a képernyőről kifutott sorokat a program tétlen állapotban tömöríti. A kiadási jegyzet szerint ez szokásos szövegnél a fizikai memória 70-90%-át spórolja meg. Visszagörgetéskor vagy keresésnél a program kicsomagolja az előzményeket. Az alapértelmezett előzménykorlát 10 MB-ról 50 MB-ra nőtt. Egy üres terminál macOS-en most körülbelül 16 KiB-ot használ 128 KiB helyett, 20 rejtett macOS-fülnél pedig a GPU-memória nagyjából 385 MiB-ról 18 MiB-ra csökkent.

## Gyorsabb adatkezelés

A terminál olvasása és a kimenet feldolgozása külön szálon fut. macOS-en ez 25-55%-kal növelte az átviteli sebességet. Egy 150 MB-os fájl kiírása `cat` paranccsal 1,5 másodpercről 566 ezredmásodpercre gyorsult.

## További változások

- új `ghostty +ssh` burkoló, amely távoli gépekre telepíti a Ghostty terminálleíróját
- a Kitty vágólap-protokoll támogatása
- EGL-alapú megjelenítő Linuxon, élesebb szöveggel 125%-os és 150%-os nagyításnál
- a felosztások áthúzhatók a GTK-s változatban
- javítások macOS 27-hez

Vannak visszafelé nem kompatibilis változások is. A `copy-on-select` beállítás új értékeket kapott, néhány GTK-s gyorsbillentyű máshová került, a `scrollback-limit` neve pedig `scrollback-limit-bytes` lett.

## Ki telepítheti

A linuxos változathoz most GTK 4.18 és libadwaita 1.7 kell, ezért az Ubuntu 24.04 LTS már nem támogatott, ahogy az OMG! Ubuntu is jelzi. Az Ubuntu 26.10 saját tárolóiban van Ghostty, de nem a legújabb. macOS-en a hivatalos kiadás magától frissül. Az OMG! Ubuntu azt is megjegyzi, hogy a JetBrains fejlesztőkörnyezetei a jövőben a Ghostty `libghostty` könyvtárát használják beépített termináljukhoz.

Erről írt még: [Linuxiac](https://linuxiac.com/?p=221857)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ghostty-1-4-released), 2026. október 29.
