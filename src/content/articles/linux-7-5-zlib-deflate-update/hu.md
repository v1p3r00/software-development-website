---
title: "A Linux 7.5 lecseréli az 1998-as zlib-kódot"
description: "A kernel tömörítőkódja a zlib 1.1.3-on alapul, és a legfrissebb upstream verzióra frissül."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-12-06 17:15
---

A Linux kernel végre frissíti zlib tömörítőkódját, amelynek egyes részei 1998-ból származnak. Greg Kroah-Hartman egy javítássorozatot állított sorba, amely a kernel DEFLATE kódját az upstream zlib aktuális állapotához igazítja, írta a Phoronix december 6-án. A változások a char-misc-next ágban várnak, és a Linux 7.5 december végén nyíló merge window-jában kerülhetnek be.

## Kód a múlt századból

A kernel saját másolatot tart a zlib tömörítőkódjából a `lib/zlib_deflate` könyvtárban. Ez a zlib 1.1.3-as verzióján alapul, amely 1998 júliusában jelent meg. Kora ellenére több fontos helyen is használják: a Btrfs és az F2FS fájlrendszer tömörítéshez, a kernel Crypto API-ja is kínálja, és összeomlások, pánikok után a diagnosztikai adatokat is ezzel tömöríti.

## Verzióról verzióra

Kroah-Hartman nem ugrik egyből a legújabb kiadásra. A javítások egyenként, upstream verzióról verzióra viszik előre a kódot: 1.1.3-ról 1.1.4-re, majd 1.2.0-ra, és tovább a 2005-ös 1.2.3-on át. Ha minden verzió külön lépés, könnyebb megtalálni a hiba okát, ha valami elromlik, mert a fejlesztők bisect segítségével pontosan látják, melyik frissítés hozta a regressziót.

## Új karbantartó

Kroah-Hartman, aki a stabil kernelsorozatot és több alrendszert is karbantart, a kernel zlib-karbantartójaként is felvette magát. Szerepét szerényen írta le: valójában nem karbantartja a kódot, de felel azért, hogy a kernelben lévő változatot szinkronban tartsa az upstream zlib változásaival.

A Phoronix szerint a kernel másolata hosszú ideje kevés figyelmet kapott. Ez gyakori az olyan kódnál, amely elég jól működik. Egy régi másolatból azonban hiányoznak az upstreamben közel három évtized alatt elkészült hiba- és biztonsági javítások, és minden eltérés nehezebbé teszi a későbbi szinkronizálást.

## Mit vesznek észre a felhasználók

Eleinte valószínűleg keveset. A Phoronix nem közölt teljesítményadatokat a frissítésről. A fő haszon a karbantartás: ha a kernel követi az upstream zlibet, a jövőbeli javítások sokkal kevesebb munkával kerülhetnek be. A Btrfs és F2FS tömörítés felhasználói a Linux 7.5-tel kapják meg a változást, amely 2027 első hónapjaiban várható.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Zlib-Update), 2026. december 6.
