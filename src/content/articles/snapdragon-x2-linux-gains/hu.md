---
title: "Készülő Linux-javítások 27 százalékkal gyorsítják a Snapdragon X2 Elite Extreme-et a Phoronix mérésein"
description: "A Phoronix egy ASUS Zenbook A16-on mérte a Linux-Next kernelt közösségi javításokkal, és 27 százalékos átlagos gyorsulást kapott a Linux 7.3-hoz képest."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Régi processzorok gyűjteménye"
coverCredit: "Fotó: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-hírek, linux, hardver, qualcomm]
date: 2026-12-20 07:22
image: /articles/snapdragon-x2-linux-gains/share-hu.jpg
---

A Qualcomm leggyorsabb laptopprocesszora Linux alatt már azelőtt érezhetően gyorsul, hogy a kód bekerülne a fő kernelbe. Michael Larabel, a Phoronix alapítója egy Snapdragon X2 Elite Extreme-mel szerelt ASUS Zenbook A16-on tesztelte a Linux-Next kernelt közösségi javításokkal, az eredményeket december 18-án közölte. A teljes tesztsorozatban a teljesítmény mértani átlaga 27 százalékkal nőtt a korábbi mérésekben használt Linux 7.3-hoz képest.

## A tesztkörnyezet

A korábbi alapmérés Ubuntu 26.10-en, Linux 7.3-mal futott, a Canonical Qualcomm Snapdragon gépekhez készített kernelével. Az új körben Larabel egy november 27-i Linux-Next pillanatképet használt, kiegészítve a GitHubon elérhető zenbook-a16-linux projekt december 14-i állapotú javításaival. A grafikonokon ez a kernel „Linux 7.4-Next” néven szerepel. Az Intel és AMD laptopokat ugyanezen a szoftverkörnyezeten mérték újra, hogy az összehasonlítás korrekt maradjon.

A tesztek sokféle terhelést lefedtek, köztük böngésző- és grafikai méréseket, kódfordítást, videókódolást, adatbázisokat, HPC-feladatokat, Zstd-tömörítést és a Coremarkot.

## Mit mutatnak a számok

A fő adat a 27 százalékos mértani átlagos javulás. Az új kernellel a Phoronix szerint a Snapdragon X2 Elite Extreme „jócskán megelőzi a tesztelt Intel Core Ultra Series 3 (Panther Lake) laptopokat”, és „éppen az AMD népszerű Ryzen AI 9 HX 370 laptopprocesszora előtt” végez.

A chip nem nyer mindenhol. Az AMD Ryzen AI Max+ PRO 395 több Zstd-tömörítési tesztben és a Coremarkban is az élen állt, a Snapdragon X2 Elite Extreme viszont a Zstd-kicsomagolási mérések többségét megnyerte.

Larabel már a cikk első oldalán jelezte az irányt: szerinte jelentős teljesítménynövekedés érkezik a Snapdragon X2-höz Linux alatt.

## Lassú út a fő kernelig

A Snapdragon laptopok Linux-támogatása sokáig elmaradt a Windowsétól. A Qualcomm ezen dolgozik: 2026 szeptemberében bejelentette a Snapdragon X2 sorozat Linux-támogatásának korai fejlesztői előzetesét, és a Phoronix azóta folyamatosan számol be az újabb javításcsomagokról. Ezek között van három Snapdragon X2 Elite laptop támogatása, amely a Linux 7.4-be kerül, valamint a Qualcomm saját javításai éppen az X2 Elite Extreme-mel szerelt Zenbook A16-hoz.

A tesztben használt javítások még nincsenek beolvasztva. Larabel abban reménykedik, hogy a Snapdragon X2 kerneljavítások mind bekerülnek a Linux 7.5 vagy 7.6 kiadásba. Addig a gyorsuláshoz saját fordítású kernel kell a Linux-Next és a közösségi javításcsomag alapján.

Larabel szerint ha ez így folytatódik, a Snapdragon X2 Linux alatt egészen érdekes lehet 2027-ben.

## Mit jelent ez neked

Ha Snapdragon X2-es laptopod van és Linuxot futtatsz, a jelenlegi disztribúciós kernellel sok teljesítmény parlagon hever. A kísérletező kedvűek már most kipróbálhatják a zenbook-a16-linux javításokat, a fejlesztői kernelek szokásos kockázataival. Mindenki más jelentős gyorsulásra számíthat, amint a kód stabil kiadásba kerül, és a disztribúció is átveszi. Aki Linuxhoz választ Arm és x86 laptop között, annak az eredmények azt jelzik, hogy szoftveres téren szűkül a különbség, de a tanúsított, azonnal működő Snapdragon Linux laptopok még 2027-re várnak.

Forrás: [Phoronix](https://www.phoronix.com/review/snapdragon-x2-linux-next), [Phoronix (konklúzió)](https://www.phoronix.com/review/snapdragon-x2-linux-next/7)
