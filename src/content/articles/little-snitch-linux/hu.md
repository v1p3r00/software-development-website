---
title: "Linuxra is megérkezett a macOS-es Little Snitch tűzfal"
description: "A hálózatfigyelő megmutatja, melyik program hová csatlakozik, és tiltani is lehet vele."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, biztonság, adatvédelem]
date: 2026-04-08 23:15
---

Az Objective Development, a macOS-es Little Snitch hálózatfigyelő mögött álló osztrák cég, kiadta a program linuxos változatát. Megmutatja, mely programok kapcsolódnak az internethez, és szabályokkal tilthatók le. Az OMG! Ubuntu 2026. április 8-án számolt be a megjelenésről.

## Hogyan működik

A Little Snitch for Linux Rustban íródott, és eBPF-fel kernelszinten fogja el a hálózati forgalmat. Megmutatja, mely folyamatok nyitnak hálózati kapcsolatot, és hová kapcsolódnak, a felhasználók pedig szabályokkal engedélyezhetik vagy tilthatják őket.

A Maces változattal ellentétben a linuxos alkalmazás natív ablak helyett webes felületet használ. Így távoli gépet is figyelhetünk, például Nextcloudot vagy médiaszervert futtató otthoni szervert, bármilyen böngészős eszközről.

## Miért készült

Christian Starkjohann, a Little Snitch megalkotója azután készítette el a linuxos változatot, hogy régi hardverre Linuxot telepített, és a rendszer nélküle „csupasznak” tűnt. A meglévő eszközök, köztük a nyílt forrású OpenSnitch, nem kínálták azt, amit Starkjohann keresett.

## Adatvédelmi, nem biztonsági eszköz

Az Objective Development a macOS-es eredetivel ellentétben a linuxos változatot adatvédelmi segédeszköznek, nem biztonsági eszköznek tekinti. Az okok technikaiak. Az eBPF-programokra szigorú erőforráskorlátok vonatkoznak, a folyamatok kijátszhatják a megfigyelést, és Linuxon nehéz a hálózati csomagokat az őket küldő folyamatokhoz kötni.

## Mit talált Ubuntun

Egy alap Ubuntu-telepítésen végzett egyhetes teszt során a fejlesztő kilenc rendszerfolyamatot látott internetkapcsolatot nyitni, szemben a macOS-en számolt több mint százzal. A Firefox induláskor a Mozilla hirdetési és telemetriai szervereihez kapcsolódott, a Visual Studio Code is küldött telemetriát. A LibreOffice használat közben nem nyitott hálózati kapcsolatot.

## Követelmények és licenc

A Little Snitch for Linuxhoz BTF-támogatással fordított 6.12-es vagy újabb kernel kell, vagyis Ubuntu 25.04 vagy újabb. Deb csomagok érhetők el x86-64, ARM64 és 64 bites RISC-V rendszerekre.

Az alkalmazás ingyen letölthető és használható. Nem teljesen nyílt forrású: az eBPF kernelkomponens és a felhasználói felület nyílt, a háttérrész zárt. A fejlesztő szerint ingyenes, működőképes, és ott nyílt, ahol számít. A letöltés az Objective Development honlapján érhető el.

## Miért fontos

A hálózatfigyelés régóta hiányterület a linuxos asztalon a macOS-hez képest. Egy ismert fejlesztő kiforrott eszköze egyszerű módot ad a Linux-felhasználóknak, hogy lássák, mit küldenek a programjaik, még ha nem is érdemes tűzfalként támaszkodni rá elszánt kártevők ellen.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/little-snitch-linux), 2026. április 8.
