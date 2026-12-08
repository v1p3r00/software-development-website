---
title: "Gyorsabb swap és Rock Band 4 kontroller-támogatás a Linux 7.0-ban"
description: "A kiadás az Intel TSX kezelésén is változtat."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-04-13 01:45
---

Linus Torvalds kiadta a Linux 7.0-t. Az új kernel gyorsabb swapkezelést, fájlrendszer-fejlesztéseket, jobb laptoptámogatást és Rock Band 4 Bluetooth-gitárok támogatását hozza, és ez lesz az Ubuntu 26.04 LTS kernele is. Torvalds 2026. április 12-én jelentette be a kiadást a kernel levelezőlistáján, az OMG! Ubuntu még aznap összefoglalta a változásokat.

## Miért 7.0

Az új főverziószám nem jelent különleges mérföldkövet. Torvalds akkor emeli az első számot, amikor a második túl nagyra nő, ahogy az 5.0-ra és a 6.0-ra váltáskor is történt.

## Gyorsabb swap

A Linux 7.0 tartalmazza a swaptábla átdolgozásának második szakaszát. Tesztekben akár 20 százalékkal nőtt az átviteli teljesítmény, amikor a folyamatok kiswappolt memóriát osztanak meg, például a perzisztenciával futó Redisnél. Átlagos asztali gépeken kisebb a nyereség. A tömörített swapot a memóriában tartó zram most közvetlenül egy lemezen lévő háttéreszközre is írhatja a tömörített adatokat.

## Fájlrendszerek

- az EXT4 gyorsabban kezeli a párhuzamos közvetlen I/O írásokat
- az NTFS3 késleltetett foglalást, iomap-alapú fájlműveleteket és jobb előreolvasást kap
- az exFAT egyszerre több klasztert olvas, ami egy 512 bájtos klaszterekkel végzett tesztben nagyjából 10 százalékkal gyorsabb olvasást hozott
- egy új általános keretrendszer az fsnotify-on keresztül jelzi a fájlrendszerhibákat a felhasználói térnek
- az XFS egy systemd által kezelt háttérdémonnal önmagát is javíthatja

## Hardver

Az Intel TSX utasításai „auto” beállítással ismét alapból engedélyezettek, az érintett processzorokon kikapcsolva maradnak. A Rockchip RK3588 és RK3576 lapokon a hardveres H.264 és H.265 dekódolás már a fő kernelben működik, a Rockchip saját kernele nélkül. A régebbi GCN 1.0 és 1.1 Radeon GPU-k stabilitási javításokat kapnak, az Nvidia-kártyákhoz készült nyílt NVK driver visszakapja a nagy lapok támogatását, az Intel Arc B sorozatú GPU-k pedig D3cold energiatakarékos állapotba léphetnek.

Az ASUS, a HP, a Lenovo és a TUXEDO laptopjai fejlesztéseket kapnak. Az új bemeneti támogatás a PS4-hez és PS5-höz készült Rock Band 4 Bluetooth-gitárokra és a Bluetooth-on csatlakozó Logitech K980 billentyűzetre terjed ki.

## Egyéb változások

A Rust támogatása a kernelben már nem kísérleti. További változások: ML-DSA kvantumbiztos aláírások, az SHA-1 alapú modulaláírás eltávolítása, kezdeti AV1-dekódolás V4L2-n keresztül, USB-C támogatás Apple Silicon gépekhez, SpacemiT K3 támogatás és BPF-szűrés az io_uringhoz. A régi laptop_mode funkció kikerült. Johannes Weiner indoklása szerint már nem éri meg a vele járó munkát.

## Ki kapja meg

Az Ubuntu 26.04 LTS a Linux 7.0-val érkezik. A gyors kiadási ciklusú disztribúciók, például a Fedora és az Arch Linux általában heteken belül átveszik az új kerneleket. Más Ubuntu-verziók felhasználói telepíthetnek mainline buildeket, de az OMG! Ubuntu a legtöbbeknek nem javasolja, mert ezekből hiányoznak egyes Ubuntu-specifikus javítások, és az Ubuntu fejlesztői nem támogatják őket.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/linux-7-0-kernel-features), 2026. április 13.
