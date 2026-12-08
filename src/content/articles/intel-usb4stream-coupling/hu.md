---
title: "Bővíti az Intel a USB4STREAM gépek közötti átvitelét a Linux 7.5-ben"
description: "Egy új összekapcsolási funkció kettőnél több, USB4-en összekötött gépet is támogat."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-12-07 02:15
---

Az Intel új, coupling nevű funkcióval bővíti a USB4STREAM-et, azt a protokollt, amellyel számítógépek közvetlenül küldhetnek egymásnak adatot USB4 vagy Thunderbolt kábelen. A változás a thunderbolt.git next ágában vár, és a Linux 7.5-ben jelenhet meg, írta a Phoronix december 6-án.

## Mit csinál a coupling

Az új funkció olyan elrendezésekhez készült, ahol három vagy több gép kapcsolódik USB4-en vagy Thunderbolton. Ha két gép egy harmadik, középső géphez csatlakozik, a coupling lehetővé teszi, hogy a két szélső gép között az adat a középső gép processzorának érintése nélkül haladjon. A Phoronix szerint ez közvetlen alagutat hoz létre a szélső gépek között. Így elmaradnak a felhasználói térbe és vissza történő extra másolások, ami nagyobb átviteli sebességet és kisebb késleltetést jelent. A használatához némi speciális beállítás kell a sysfs-en keresztül.

## Mi a USB4STREAM

A USB4STREAM-et az Intel Thunderbolt-karbantartója, Mika Westerberg és intel-es kollégája, Alan Borzeszkowski írta. Idén került be a Linux 7.2-be. Egy protokollból és egy thunderbolt_stream nevű driverből áll, és egyáltalán nem használja a hálózati réteget.

Minden gép kap egy karakteres eszközt a `/dev/tbstreamX` útvonalon. Bármely program, amely fájlt tud olvasni és írni, módosítás nélkül használhatja. A streameket ConfigFS-en keresztül lehet beállítani: a két oldalt egymásra kell irányítani és csatornaazonosítókat kiosztani, automatikusan vagy kézzel. Az egyik oldal egy néven meghirdeti a streamet, a másik ugyanazzal a névvel veszi fel. Egyszerre több stream is futhat, és egy stream lezárásáról a másik fél értesítést kap. Az It's FOSS szerint ez vezetékes megoldás nagy fájlok átvitelére, amikor a wifi nem elég, és senki sem akar hálózatot beállítani.

Azóta a protokoll tovább bővült. Egy későbbi javítás busy poll opciót adott hozzá, amely több processzoridő árán csökkenti a késleltetést.

## A Windows is ezen dolgozik

A Phoronix szerint a Microsoft hasonló, USB4NET nevű funkción dolgozik a Windows 11 legutóbbi fejlesztői kiadásaiban. A közvetlen USB4-kapcsolat így bevett módja lehet nagy fájlok mozgatásának vagy kisebb gépcsoportok összekötésének hálózati eszközök nélkül.

A Thunderbolt és USB4 alrendszer dokumentációja a [Linux kernel adminisztrátori útmutatójában](https://www.kernel.org/doc/html/v7.4-rc2/admin-guide/thunderbolt.html) található. A protokoll hátteréről az [It's FOSS cikke](https://itsfoss.com/news/linux-usb4stream-protocol/) ír.

Forrás: [Phoronix](https://www.phoronix.com/news/USB4STREAM-Coupling), 2026. december 6.
