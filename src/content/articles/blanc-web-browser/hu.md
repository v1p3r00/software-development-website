---
title: "Fülsáv nélkül készül a nyílt forrású Blanc böngésző"
description: "Eszköztár helyett egy lebegő felső sáv mutatja a webcímet és a biztonsági adatokat."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-09-30 19:15
---

A Blanc egy új, nyílt forráskódú webböngésző, amely a hagyományos fülsáv és eszköztár helyett egy kis lebegő sávot használ az ablak tetején. Anthony J. Loria fejlesztette Linuxra, Windowsra és macOS-re, az OMG! Ubuntu 2026. szeptember 30-án próbálta ki. A böngésző magát kicsit kevesebb böngészőként jellemzi.

## Lebegő sziget fülek helyett

A böngésző fő ötlete egy úgynevezett sziget, egy tabletta alakú sáv, amely az ablak tetején lebeg. Mutatja az oldal címét és a biztonsági információkat, gombokkal új fülhöz, vissza-előre lépéshez és könyvjelzőhöz. Kattintásra vagy Super+L-re kinyílik. A kinyitott szigetbe „/” jelet írva parancsokat lehet futtatni.

Fülsáv nincs, de a rögzített fülek és a fülcsoportok, amelyeket a Blanc „tasks” néven nevez, a szigeten keresztül elérhetők. A Glance nevű funkció ideiglenes osztott nézetet nyit.

## Electronra épül

A Blanc Electronnal készült, így a Chromium jeleníti meg az oldalakat. MIT licenc alatt jelent meg, a forráskód a [GitHubon](https://github.com/bnfy/blanc) van. A fejlesztő szerint hat nehéz hírportállal megnyitva nagyjából negyedannyi memóriát használ, mint a Vivaldi vagy a Chrome. Ezt az OMG! Ubuntu közli, de nem mérte.

## Adatvédelmi funkciók

- beépített hirdetés- és nyomkövető-blokkolás az EasyList és EasyPrivacy szűrőlisták alapján
- privát fülek és külön böngészőprofilok
- választható, végpontok között titkosított szinkronizálás
- nincs beépített AI-asszisztens vagy oldal-összefoglaló
- böngészéshez nem kell fiók

Loria azt szeretné, ha a weboldalak újra a fő szereplők lennének, AI-robot, felesleges extrák és kötelező azonosítás nélkül.

## Korlátok

A Blanc nem támogatja a böngészőbővítményeket, így a szokásos jelszókezelő kiegészítők sem használhatók. A munkaterületekhez havi 4 dollártól induló fizetős „patron” előfizetés kell, és az ezt reklámozó gomb az új fül oldalán jelenleg nem rejthető el. A böngészőben Mahjong játék és több új fül elrendezés is van. Az OMG! Ubuntu szerint a GitHub-tároló alapján a kód egyes részei AI-kódolóeszközökkel készültek, bár a weboldal ezt nem említi.

## Hogyan lehet hozzájutni

Linuxon AppImage tölthető le a projekt [legfrissebb kiadásából](https://github.com/bnfy/blanc/releases/latest). Windowsra és macOS-re telepítő is van. Mobilváltozat nincs.

## Miért fontos

A böngészőpiacot a Chrome és rokonai uralják, és a legtöbb új böngésző is Chromiumra épül. A Blanc a felületével és azzal tűnik ki, hogy nem ad hozzá AI-funkciókat, miközben sok böngésző asszisztenseket épít be. A váltáson gondolkodóknak a fő kérdés az, hogy egy kis projekt lépést tud-e tartani a biztonsági frissítésekkel.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/blanc-web-browser-new), 2026. szeptember 30.
