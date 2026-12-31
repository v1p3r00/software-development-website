---
title: "A ReactOS olyan változással zárja 2026-ot, amely segíthet az indulásban modern PC-ken"
description: "A nyílt forráskódú Windows-alternatíva 66 commitot olvasztott be a hardver erőforrásainak kezelésére. Idén USB 3.0 és NTFS-meghajtó is érkezett."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Alaplap az alkatrészeivel"
coverCredit: "Fotó: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-hírek, open-source, windows]
date: 2026-12-31 07:12
image: /articles/reactos-2026-modern-hardware/share-hu.jpg
---

Az év egyik utolsó nagy kódmódosításával zárja 2026-ot a ReactOS, az a nyílt forráskódú operációs rendszer, amely windowsos programokat és meghajtókat szeretne futtatni. A Phoronix 2026. december 29-i cikke szerint a projekt beolvasztotta az úgynevezett arbiterek támogatását. A változás segíthet abban, hogy a rendszer modern hardveren is elinduljon, és sok meghajtóprobléma is megoldódhat tőle.

A Phoronix szerint a munka évek óta készült. 66 commitból, vagyis önálló kódmódosításból áll, és a rendszer nagy részét érinti.

## Mit csinál egy arbiter

A számítógép minden eszközének erőforrásokra van szüksége, például memóriatartományra és megszakítási vonalra. A megszakítás az a jelzés, amellyel a hálózati kártya vagy a billentyűzet a processzor figyelmét kéri. Két eszköz nem kaphatja meg tévedésből ugyanazt az erőforrást.

Az arbiter a rendszernek az a része, amely kiosztja ezeket, és elsimítja az ütközéseket. A ReactOS így már kezelni és kiosztani is tudja a valódi hardver erőforrásait. A támogatás a hardverabsztrakciós rétegbe, a HAL-ba került, amely a rendszer és a gép között helyezkedik el.

## Miért számít ez az újabb gépeken

A gyakorlati haszon a többmagos, 64 bites számítógépeken jelentkezik. Ezek az APIC nevű összetevővel osztják el a megszakításokat a magok között. A Phoronix szerint a ReactOS megfelelő változatai ezzel már valódi 64 bites, többmagos gépeken is el tudnak indulni.

Attól, hogy elindul, a rendszer még nem alkalmas mindennapi használatra. A Phoronix az indításnál és a meghajtóknál vár javulást, és nem közöl listát arról, mely gépek működnek mostantól.

## Eredményes év

A Phoronix sikeresnek nevezi a projekt 2026-os évét, és több lépést is felsorol:

- előrelépés több processzormag használatában
- az USB 3.0-s meghajtók első csomagja
- telepítés és futtatás NTFS-meghajtóról, a projekt saját driverével
- a játékokhoz szükséges DirectX-összetevők nagy frissítése
- több működő program és játék, köztük a Half-Life 2

Az USB 3.0 kódja november elején érkezett. A fejlesztője „elég stabilnak” nevezte, és azt írta, hogy egy ideje naponta használja Windows 11 alatt. Egy következő lépés az USB4 előtt készítené elő a terepet. A támogatást egyelőre kezdetinek írják le.

## Mi a ReactOS, és mi nem

A ReactOS önálló rendszer, amely a Windows működését követi, hogy a meglévő programok és meghajtók a Microsoft kódja nélkül is fussanak rajta. Ebben különbözik a Linuxtól, amely egy külön réteggel, például a [Wine-nal](/hu/articles/wine-11-released/) futtat windowsos programokat.

A fejlesztőknek emiatt távol kell maradniuk a kiszivárgott Microsoft-kódtól. A téma akkor került elő újra, amikor [kiszivárgott a Windows 3.1 forráskódja](/hu/articles/windows-3-1-source-code-leak/).

## Mit jelent ez neked

A ReactOS akkor érdekes számodra, ha kíváncsi vagy az operációs rendszerek működésére, vagy szívesen segítenél a tesztelésben. Virtuális gépen vagy fontos adatot nem tartalmazó régi számítógépen van a helye.

- **Ne cseréld le rá a Windowst.** A projekt még olyan alapokon dolgozik, mint az USB 3.0 és a többmagos működés.
- **Régi programhoz vagy géphez** kísérletképpen kipróbálhatod virtuális gépen, de az eredeti rendszert tartsd meg, amíg ki nem derül, hogy minden működik.
- **Ha el akarod hagyni a Windowst,** egy elterjedt Linux-disztribúció kiforrottabb választás.

A Phoronix 2027-re újabb mérföldköveket vár. A változás első próbája az lesz, beszámolnak-e a felhasználók olyan gépekről, amelyeken a ReactOS korábban nem indult el, most viszont igen.

Forrás: [Phoronix](https://www.phoronix.com/news/ReactOS-2026-Arbiter), [Phoronix az USB 3.0-ról](https://www.phoronix.com/news/ReactOS-Initial-USB-3.0)
