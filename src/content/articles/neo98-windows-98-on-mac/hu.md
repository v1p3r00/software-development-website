---
title: "Virtuális gép nélkül futtatja a Windows 98 asztalát Macen és Linuxon a Neo98"
description: "Andreas Horvath ingyenes projektje megtartja a Windows 98 felső rétegeit, az alsókat pedig új kóddal váltja ki. Eredeti telepítő és termékkulcs kell hozzá."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum otthoni számítógép kiegészítőkkel"
coverCredit: "Fotó: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-hírek, open-source]
date: 2027-01-01 07:08
image: /articles/neo98-windows-98-on-mac/share-hu.jpg
---

Apple Silicon Maceken és 64 bites linuxos PC-ken futtatja a Windows 98 asztalát és programjait a Neo98, Andreas Horvath fejlesztő ingyenes, nyílt forráskódú projektje. Virtuális gép nem kell hozzá. A Hackaday 2026. december 29-én mutatta be, két nappal a 0.2.39-es verzió megjelenése után.

A Neo98 nem tartalmaz Windows-fájlokat. Saját Windows 98 SE-példányra és termékkulcsra van szükséged.

## Régi felső rész, új alap

Egy emulátor vagy virtuális gép általában teljes számítógépet utánoz, és azon indítja el a régi rendszert. A Neo98 kettéosztja a Windows 98-at. Az Intéző, az asztal és sok rendszerkönyvtár eredeti marad. A DOS, a GDI grafikus réteg, valamint a központi KERNEL32 és USER32 könyvtár kikerül.

Ezek helyére a Neo98 saját kódja lép, amely a hívásokat a macOS-nek vagy a Linuxnak adja tovább. A közismert Wine másként működik, mert a teljes Windowst helyettesíti, és nem kell hozzá eredeti példány.

A linuxos PC-kben ugyanolyan típusú processzor van, amilyenre a Windows 98 készült, ezért a programok közvetlenül futnak rajta. Az Apple chipjei ARM felépítésűek. Ott a FEX nevű összetevő futás közben fordítja le a 32 bites kódot, a régebbi 16 bites részeket pedig a Unicorn kezeli.

## Mi működik, és mi nem

Az asztal teljes képernyőn és ablakban is megjeleníthető. Macen a Finderből is elindíthatod a régi programokat, amelyek a többi ablak között jelennek meg. A DirectDraw, Direct3D, OpenGL vagy a 3dfx kártyákhoz való Glide felületet használó játékok grafikáját a mai rendszer rajzolja ki.

A német BornCity szerint a fejlesztő többek között a Max Payne, a StarCraft, az Age of Empires és a Midtown Madness demóját próbálta ki. A 0.2.40-es verzió megjavította a Worms 2 és a Warcraft II telepítőjét, és gyorsította a grafikát Macen. A fejlesztő saját mérésében 1920×1080-as felbontáson 174-ről 721-re nőtt a másodpercenkénti képkockák száma. Ezt független mérés nem erősítette meg.

A korlátok is ismertek:

- A Windows 98 SE-vel való kompatibilitás hiányos, egyes programok nem futnak.
- Az újabb programokat Windows 98-on lehetővé tevő KernelEx még nem működik.
- A hardvert közvetlenül elérő DOS-os játékok DOSBoxban futnak.
- Az alapértelmezett képfrissítés 60 Hz, mert egyes játékok sebessége ettől függ.

Horvath elmondása szerint a projekt a Claude jelentős segítségével készült, és még vannak benne hibák. A nem működő programokat a GitHubon lehet jelezni.

## Mi kell hozzá

Angol, német vagy spanyol nyelvű Windows 98 SE lemezkép, termékkulcs és nagyjából 2 GB szabad hely szükséges. Macből legalább M1 chipes kell. A rendszerverzióról eltérnek a források. Egyes beszámolók macOS 15-öt írnak, a projekt saját leírása macOS 13-at.

A kód a GNU GPL licenc 2-es vagy későbbi verziója alatt érhető el, tehát bárki tanulmányozhatja és módosíthatja.

## Mit jelent ez neked

A Neo98 akkor hasznos, ha vannak régi játékaid, oktatóprogramjaid vagy olyan dokumentumaid, amelyeket csak egy kilencvenes évekbeli alkalmazás nyit meg. Másolatokkal dolgozz, az eredeti fájlokat tartsd máshol.

A Microsoft 2006 júliusában megszüntette a Windows 98 támogatását. Ne használd levelezésre, böngészésre vagy jelszavakhoz, és csak megbízható forrásból származó programot indíts el benne. Ha valami nem fut a Neo98-ban, egy teljes PC-t utánzó hagyományos emulátor lassabban ugyan, de még elindíthatja.

Forrás: [Hackaday](https://hackaday.com/2026/12/29/windows-on-arm-try-98-on-apple-silicon/), [BornCity](https://borncity.com/news/neo98-windows-98-desktop-laeuft-auf-apple-silicon-und-linux-ohne-vm/)
