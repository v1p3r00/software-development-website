---
title: "Neo98: virtuális gép nélkül futnak a Windows 98 programjai az Apple chipes Maceken"
description: "Andreas Horvath ingyenes projektje saját kóddal váltja ki a DOS-t és a Windows 98 magját. Eredeti telepítő-CD és termékkulcs kell hozzá."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "1980-as évekbeli 8 bites otthoni számítógépek gyűjteménye"
coverCredit: "Fotó: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-hírek, software, retro]
date: 2026-12-30 07:28
image: /articles/neo98-windows-98-apple-silicon/share-hu.jpg
---

Az Apple saját chipjeire épülő Maceken és linuxos PC-ken is futtatja a Windows 98-at és programjait a Neo98, Andreas Horvath ingyenes projektje. A Hackaday 2026. december 29-én mutatta be. Nem egy teljes régi számítógépet utánoz, hanem lecseréli a Windows 98 alsó rétegeit, és a feladataikat a mai operációs rendszernek adja át.

## Mit cseréltek ki

A Windows 98 csak x86-os processzorra készült, vagyis a hagyományos PC-k chipcsaládjára, és a DOS-ra épült. Horvath a lehető legközvetlenebbül akarta futtatni egy MacBookon, amelyben ARM-chip van.

A projekt ezért kihagyja a DOS-t, az eredeti `KERNEL32` és `USER32.DLL` fájlt, valamint a GDI nevű grafikus réteget. Saját kódja ugyanazokat a funkciókat kínálja a programoknak, a hívásokat pedig a macOS-nek vagy a Linuxnak továbbítja. A látható részek, például az Intéző, a Start menü és a párbeszédablakok a felhasználó saját Windows 98 CD-jéről származnak.

Macen az x86-os utasításokat futás közben fordítja ARM-ra. A 64 bites linuxos PC-n közvetlenül a processzor hajtja végre őket.

## Miben más, mint a hasonló eszközök

A 86Box, a PCem és az UTM egy egész PC-t utánoz vagy virtualizál. A Wine fordított úton jár, és magát a Windowst nem használva írja újra a funkcióit. A Neo98 a kettő között áll: új alapot tesz a valódi Windows 98 asztal alá.

## Mit tud

- Minden régi program kaphat saját ablakot a Mac asztalán, de a teljes Windows 98 asztal is kitöltheti a képernyőt.
- Támogatja a Direct3D 5-9, a DirectDraw, az OpenGL és a 3dfx Glide felületet használó 3D-s játékokat.
- A DOS-os játékok a DOSBox Pure segítségével futnak.
- A régi és az új programok között működik a másolás és a beillesztés, és bármelyik mappa megjelenhet D: meghajtóként.
- A windowsos programok elérik a hangot, a játékvezérlőket és az internetet.

A projekt oldala szerint a kilencvenes évek végéről és a kétezres évek elejéről származó játékdemókkal és shareware programokkal tesztelik. A példák között szerepel a StarCraft, az Age of Empires, a Max Payne és a Midtown Madness.

## Mire van szükséged

- M1-es vagy újabb chipes Mac macOS 13-mal vagy későbbivel, illetve 64 bites x86-os PC Linux 5.11-gyel vagy újabbal.
- Teljes értékű angol vagy német Windows 98 Second Edition CD képfájlja. A frissítő CD nem elég.
- A példányod termékkulcsa és körülbelül 2 GB szabad hely.

CD nélkül semmi sem működik, mert a letöltés nem tartalmaz Microsoft-szoftvert. A telepítés Macen a projekt szerint nagyjából 20 perc.

## A korlátok

A dokumentáció nyíltan írja, hogy sok program már működik, néhány viszont még nem. A játékállás mentése nem minden helyzetben sikerül, és előfordulhat, hogy egy új verzió nem tölti be a régi mentéseket. A linuxos kiadás újabb, és kevesebb programmal próbálták ki. A német Windowst is keveset tesztelték.

A Neo98 a GPL licenc 2-es vagy későbbi változata alatt jelent meg, és nem áll kapcsolatban a Microsofttal.

## Mit jelent ez neked

Ha megvan még a régi CD-d a kulccsal együtt, így egy mai Macen is elindíthatod gyerekkorod játékait, vagy megnyithatsz egy régi fájlformátumot. A fontos fájlokról készíts másolatot, mielőtt régi programmal nyitod meg őket. A Windows 98 már nem kap biztonsági frissítéseket, ezért ne használd levelezésre, bankolásra vagy mindennapi böngészésre.

Forrás: [Hackaday](https://hackaday.com/2026/12/29/windows-on-arm-try-98-on-apple-silicon/), [Neo98 a GitHubon](https://github.com/horvath456/neo98)
