---
title: "Linux 7.5: kikerül 54 ezer sornyi régi 32 bites ARM-kód, érkezik az M5 és az M4 Max"
description: "A kernelből eltűnik a megmaradt ARM32-es alaplapfájlok többsége. Közben új Apple, Qualcomm, Rockchip, Ambarella és RISC-V chipek kerülnek be."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Próbapanelhez kötött Arduino lap"
coverCredit: "Fotó: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-25 07:12
image: /articles/linux-7-5-drops-arm32-boards/share-hu.jpg
---

A következő Linux-kernel elbúcsúzik a régi 32 bites ARM-eszközök nagy csoportjától. Az ARM és RISC-V chipekhez készült, a Linux 7.5-be beolvasztott csomag nagyjából 54 ezer sort töröl, írta december 23-án a Phoronix. Ugyanezzel a lépéssel alapszintű támogatást kap az Apple M4 Pro, M4 Max és M5 chipje, valamint sok más új processzor és kártya.

## Ami eltűnik

Törölték a még meglévő ARM32-es alaplapfájlok többségét. Ezek közvetlenül a kernel forráskódjában írják le egy-egy konkrét eszköz hardverét. Abból az időből valók, amikor még nem volt Device Tree, vagyis olyan külön adatfájl, amely megmondja a kernelnek, mi van a gépben.

Két további csoport is távozik, ezeket korábban már elavultnak jelölték:

- a memóriakezelő egység nélküli (NOMMU) ARM-platformok
- az ARM1136r2 magra épülő chipek

A memóriakezelő egység nélküli Linux nem szűnik meg teljesen. A Phoronix szerint az ilyen m68k ColdFire és SuperH J2 platformokat továbbra is karbantartják.

Az időzítés nem véletlen. [A Linux 7.3 lett az idei hosszú támogatású kernel](/hu/articles/linux-7-3-lts/), így az érintett eszközök tulajdonosainak marad egy verzió, amelyet legalább 2028 októberéig karbantartanak. Ez nyitotta meg az utat a takarítás előtt.

## Az Apple-chipek konzolig jutnak

Az M4 Pro, az M4 Max és az M5 támogatása csak az első lépés. A gépek szöveges konzolig indulnak el, minimális funkciókkal. A részleteket a [Linux 7.5 Apple-támogatásáról szóló korábbi cikkünkben](/hu/articles/linux-7-5-apple-m4-m5-support/) találod.

## További új hardverek

A teljes csomag körülbelül 50%-kal nagyobb, mint a Linux 7.4-é volt. Néhány újdonság:

- a nyolc Oryon-3 magos Qualcomm Maili és a kis, egymagos Kuno
- a három Cortex-A7 magos Rockchip RK3506
- az Allwinner A733, amelyet a cég leggyorsabb chipjeként írnak le
- az Ambarella CV75, a gépi látásra szakosodott gyártó első chipje a fő kernelágban
- a Tenstorrent Atlantis nyolc Ascalon RISC-V maggal

Bekerült két Snapdragon X2-es számítógép, az ASUS Ascent QN10 és egy HP OmniBook Ultra modell is. A Raspberry Pi tápellátást kezelő chipjének drivere már a fő kernelág része. Új újraindítási mód is készült a firmware A/B frissítési rendszeréhez.

## Mit jelent ez neked

A hagyományos PC-ket és laptopokat nem érinti a törlés, ahogy a 64 bites ARM-kártyákat sem. Új 32 bites chipek, például az RK3506, most is bekerülnek, tehát nem a teljes ARM32-támogatás szűnik meg.

Akkor nézz utána a hardverednek, ha régi ARM-eszközt használsz, például ipari vezérlőt vagy korai fejlesztőkártyát, és magad fordítod hozzá a kernelt. Ha az eszköz alaplapfájlra támaszkodik, derítsd ki, van-e hozzá Device Tree leírás. Ha nincs, maradj a Linux 7.3 ágon, amelynek támogatási ideje alatt megtervezheted a cserét.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.5-SoC)
