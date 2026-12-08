---
title: "Megjelent az Ubuntu 26.04 LTS bétája"
description: "A stabil kiadást 2026. április 23-ra tervezik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-03-27 01:45
---

A Canonical kiadta az Ubuntu 26.04 LTS bétáját, amelynek kódneve Resolute Raccoon. Az OMG! Ubuntu 2026. március 26-án számolt be róla. A végleges kiadás 2026. április 23-ra várható, nagyjából négy héttel később. Hosszú távú támogatású kiadásként a 26.04 lesz az a változat, amelyet sok cég és otthoni felhasználó évekig futtat.

## Kernel, asztal és meghajtók

A béta a Linux 7.0-s kernelt hozza, amely akkor még kiadásra jelölt állapotban volt, valamint a GNOME 50-et. A grafikus támogatásról az NVIDIA 590-es meghajtó és a Mesa 26.0.2 gondoskodik.

Mivel a GNOME 50 megszüntette az X11-munkamenetet, az alapértelmezett Ubuntu asztal már nem kínál X11-es bejelentkezést. A régebbi X11-es alkalmazások az Xwaylanden keresztül továbbra is futnak. A változatok közül a Lubuntu kivétel, az továbbra is X11-et használ.

## Új alkalmazások, frissebb kinézet

Két GNOME-alkalmazás lesz alapértelmezett. A Resources váltja a régi rendszerfigyelőt, a Showtime pedig az új videolejátszó, bár a Showtime csak akkor települ, ha a telepítőben a bővített csomagválasztást kérik.

A kinézet több ponton frissült: új mappaikonok, átlátszatlan Ubuntu Dock, új alapértelmezett háttérkép és új indítási animáció.

## Változások a háttérben

- A kernel firmware 17 gyártóspecifikus csomagra bomlik, így a rendszer csak azt telepíti, amire szüksége van.
- Az AMD ROCm és az NVIDIA CUDA csomagok bekerültek a tárolóba.
- Az OpenJDK 25 az alapértelmezett Java.
- A sudo csillagokat mutat jelszó beírásakor.
- Az apt bővebb bash-kiegészítést, valamint why és why-not parancsot kap.
- TPM alapú teljes lemeztitkosításnál a rendszer firmware-frissítést kér, ha újraindítás után helyreállítási kulcsra lenne szükség.
- Az időszinkronizálást a Chrony 4.8 végzi.
- A Szoftverek és frissítések már nincs előre telepítve, a szülői felügyelethez a malcontent-gui csomag kell.

## Ismert hibák

Az OMG! Ubuntu néhány béta hibát is felsorolt: furcsa ikontávolság az alkalmazásmappákban, a Papers dokumentumnézegető összeomlása a tollas eszközök használatakor, és megbízhatatlan Snap-találatok az Áttekintő keresésében. Az oldal megjegyezte, hogy a béta kiadások nem napi használatra valók, és nem szabad rájuk támaszkodni.

## Letöltés és változatok

A béta a releases.ubuntu.com oldalról tölthető le 64 bites Intel és AMD gépekre, emellett van általános ARM és Raspberry Pi kép is. A változatok közül béta érhető el a Kubuntuból KDE Plasma 6.6-tal, a Xubuntuból Xfce 4.20.1-gyel és a Lubuntuból LXQt 2.3.0-val.

## Miért fontos

Az LTS kiadások öt év normál támogatást kapnak, így a mostani döntések, például a csak Waylandes GNOME-munkamenet és a szétbontott firmware-csomagok, sokáig meghatározzák az Ubuntu telepítéseket. A béta az utolsó nagy lehetőség a tesztelőknek, hogy az áprilisi kiadás előtt jelezzék a hibákat.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-26-04-beta-is-now-available-to-download), 2026. március 27.
