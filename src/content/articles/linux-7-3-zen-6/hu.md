---
title: "Korai AMD Zen 6-támogatást hoz a Linux 7.3"
description: "A kernel natív RGB-vezérlést ad a Ryzen AI Halo gépekhez, és laptopos javításokat is tartalmaz."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, kernel, chipek]
date: 2026-08-31 16:15
---

A Linux 7.3 lerakja az AMD következő generációs Zen 6 processzorainak korai alapjait. Az új kernelbe bekerült illesztőprogram-változtatások Zen 6 támogatást adnak az AMD rendszerkezelő és energiagazdálkodási illesztőprogramjaihoz. A Wccftech 2026. augusztus 31-én számolt be a változásokról a Phoronix beszámolója alapján.

## Mi került a kernelbe

Két AMD-illesztőprogram kap Zen 6 támogatást. A HSMP (Host System Management Port) illesztőprogram mostantól támogatja a protokoll 7-es verzióját, amelyet az 1Ah család 80h modelljébe tartozó Zen 6 processzorok használnak. A HSMP lehetővé teszi, hogy a rendszeren futó szoftver kiolvassa és módosítsa például az AMD processzorok fogyasztási korlátait és turbó viselkedését, főleg szervereken.

Az AMD Platform Management Framework (PMF) illesztőprogramja is kiegészítéseket kap ugyanehhez a processzorcsaládhoz. A PMF segít a laptopoknak egyensúlyt tartani a teljesítmény, a hőmérséklet és az üzemidő között. Új ioctl interfészt is kap, amely az eszköz mérőszámait teszi elérhetővé a felhasználói programok számára.

## Miért fontos a korai támogatás

Az AMD és az Intel általában hónapokkal a megjelenés előtt küldi be az új processzorok támogatását a Linux kernelbe. Így a megjelenés körül kiadott disztribúciók már ismerik az új chipeket, a szerverek és laptopok pedig az első naptól rendesen futtathatják a Linuxot. A Linux 7.3 Zen 6-os munkája arra utal, hogy a hardver közeledik a piachoz, de a kernelváltozások nem árulnak el megjelenési dátumot. A kapcsolódó beszámolók szerint a Zen 6 termékek, például a Medusa APU-k 2027-ben érkezhetnek.

## Más hardverek a Linux 7.3-ban

Ugyanez a platform-illesztőprogram csomag új LED-illesztőprogramot hoz a Ryzen AI Halo mini PC-hez, amely a LED-jeit és RGB világítását vezérli. Az Asus, az LG, a HP, a Lenovo, a Samsung és az Uniwill laptopjai javításokat és új funkciókat kapnak, az MSI Claw és a OneXPlayer X2 Mini Pro kézi konzolok támogatása pedig javul.

## Mi következik

A következő néhány kernelkiadásban további Zen 6 elemek várhatók, például teljesítményfigyelés, hőmérséklet-jelentés és grafikus támogatás az APU-khoz. A felhasználók akkor látják a hasznát, amikor a disztribúciók ezt a kódot tartalmazó kernelt adnak ki, nagyjából akkor, amikor a Zen 6 hardver kapható lesz.

## Miért fontos

A világ szervereinek többsége Linuxot futtat, és az AMD EPYC szerverchipjei a piac nagy részét adják. A korai, fő ágba került támogatás miatt az adatközpontok gyorsabban állhatnak át az új chipekre, az asztali Linux-felhasználóknak pedig nem kell hosszan várniuk az illesztőprogramokra, ami évekkel ezelőtt gyakori volt.

Forrás: [Wccftech](https://wccftech.com/linux-7-3-introduces-early-zen-6-support/), 2026. augusztus 31.
