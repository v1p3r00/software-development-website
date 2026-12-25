---
title: "AMD videokártyával fut a macOS 27 egy 128 magos Arm munkaállomáson"
description: "Jeff Geerling Arm Hackintosht épített egy System76 Thelio Astrából, és Windfall néven Metal-meghajtót készített Radeon kártyákhoz."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Alaplap az alkatrészeivel"
coverCredit: "Fotó: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-hírek, hardware, reverse-engineering]
date: 2026-12-25 07:26
image: /articles/arm-hackintosh-amd-metal-driver/share-hu.jpg
---

Jeff Geerling fejlesztő és blogger natívan futtatja a macOS 27-et egy System76 Thelio Astrán, vagyis egy 128 magos Ampere Altra Max processzorra épülő Arm munkaállomáson. A gép AMD Radeon kártyákkal grafikus gyorsításra is képes, ehhez egy új, Windfall nevű Metal-meghajtó kell. A projektről Geerling december 24-én írt a blogján.

## Meghajtó, amelyet az Apple nem készített el

A Windfall natív Arm-meghajtó a Metalhoz, az Apple grafikus és számítási felületéhez. Geerling szerint nagyrészt AI-segédlettel, úgynevezett vibe codinggal született. Az AMD három hardvergenerációját támogatja, a Polarist, az RDNA2-t és az RDNA3-at. Az RDNA4 tesztelése is tervben van.

A meghajtó a Pectinnel és a Project Malummal működik együtt, vagyis azokkal a projektekkel, amelyek [a Raspberry Pi 5-re is elviszik a macOS-t](/hu/articles/macos-raspberry-pi-5-pectin/). Ugyanezek a kártyák így egy átalakítóval a Raspberry Pi-hez is csatlakoztathatók.

https://www.youtube.com/watch?v=0pWoH1fNruA

## A mért eredmények

- Az Astrába szerelt Radeon RX 6700 XT megelőzi az M4 Prót a Geekbench Metal-tesztjében.
- A Raspberry Pi 5-höz kötött Radeon RX 580 a Llama 3.2 3B nyelvi modellel gyorsabban generál szöveget, mint az alap M4-es Mac mini.
- A HPL-tesztben 126 mag 1,5 teraflopsot ért el macOS alatt. Linuxon mind a 128 mag dolgozott, ott 1,6 teraflops lett az eredmény. Egy tavaly mért M3 Ultra 1,3 teraflopsig jutott.

Vannak ellenpéldák is. Az M3 Ultra gyorsabban dolgozza fel a promptokat ezeknél a kártyáknál, és a szöveggenerálásban is kicsit előttük jár. M5 Ultrát Geerling nem tesztelt. Az Ampere chip egy-egy magja csak alig gyorsabb a Raspberry Pi 5 magjainál, így a gép csak párhuzamos feladatokban erős.

## 126 mag a 128-ból

Az Apple XNU kernelében 64 magos korlát van rögzítve, ezért a kernelt is módosítani kellett. Egyelőre 126 mag működik a 128-ból. A munkaállomásban 512 GB memória van, PCIe 4.0 x16 foglalatai pedig egyenként 252 Gbps sebességet értek el. A Thunderbolt 5 ezzel szemben 64 Gbps-mal viszi át a PCIe-forgalmat.

## Messze van a mindennapi géptől

Hosszú a hiányosságok listája. Az Apple semmit sem támogat ebből, és ki kell kapcsolni a System Integrity Protection védelmet. Az Apple TV, az Üzenetek és az Apple Music még nem működik, a régebbi inteles programokat futtató Rosetta is csak részben. A Safariban grafikus hibák vannak, az alkalmazások lassan indulnak. Egy hétig tartott néhány száz megjelenítési hiba kijavítása, utána már a legtöbb alkalmazás elfutott.

## Mire lehet jó

Geerling az egyik gyakorlati felhasználást a hardveresen elkülönített macOS-gépekben látja, amelyek automatikusan fordítanak és tesztelnek szoftvert. A másik a szabad kísérletezés sok Arm-maggal és PCIe-sávval. Ilyen gépet az Apple már nem kínál, mióta nem gyárt Mac Prót. A bejegyzés szerint ezen a hardveren a Linux egyszerűbb, és valószínűleg hatékonyabb is.

Forrás: [Jeff Geerling](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/)
