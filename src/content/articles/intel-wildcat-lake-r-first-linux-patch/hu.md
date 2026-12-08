---
title: "Megjelent az első Linux-patch az Intel Wildcat Lake R-hez"
description: "A pletykák szerint 2027-ben jön a Wildcat Lake frissítése az Intel 18A-P gyártástechnológiáján."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Szilíciumszelet szivárványos tükröződéssel"
coverCredit: "Fotó: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-hírek, hardver, chipek, linux]
date: 2026-12-06 22:15
---

Megjelent az első Linux kernel javítás, amely az Intel "Wildcat Lake R" processzorait említi, írta a Phoronix december 6-án. A javítás az IGEN6 EDAC driverhez adja hozzá a chipeket, amely az Intel integrált memóriavezérlőin észleli és jelenti a memóriahibákat.

## Kis javítás, nagy utalás

Maga a változás apró. Egyetlen eszközazonosítót ad hozzá, hogy az EDAC driver felismerje az új chipeket. Bekerült a ras.git tároló edac-for-next ágába, és a Linux 7.5 merge window-jában várható. Vagyis a jelenlegi stabil kernelekben nem jelenik meg.

Ami érdekessé teszi, az a név. Az Intel nem jelentette be a Wildcat Lake R-t. A javítás egy korábbi változata olyan frissítésként írta le, amely a meglévő Wildcat Lake chipek memória-alrendszerét használja. A végleges változatból ez a megfogalmazás kikerült, így nem biztos, hogy az R frissítést vagy strapabíró változatot jelent. Az Intel a második értelemben használta az R-t a Panther Lake R esetében, amely a Panther Lake zord körülményekre szánt változata, és idén korábban jelent meg Linux-javításokban.

## Mi a Wildcat Lake

A Wildcat Lake az Intel kisebb, költségre optimalizált platformja, Core Series 3 néven árulják, a Panther Lake-alapú Core Ultra Series 3 alatt. Az Intel 18A gyártástechnológiájával készül, és ugyanazokat a Cougar Cove teljesítmény- és Darkmont hatékonysági magokat használja, mint a Panther Lake, de kevesebb processzormaggal, NPU nélkül és kisebb grafikával. A jelenlegi chipek két teljesítménymagot és négy alacsony fogyasztású hatékonysági magot tartalmaznak.

## A frissítésről szóló pletykák

A Wildcat Lake frissítéséről egy éve szólnak pletykák. 2025 decemberében Jaykihn kiszivárogtató azt írta az X-en, hogy a Wildcat Lake Refresh 2+0+4 és 4+0+4 elrendezésű változatokat is tartalmaz, vagyis lesz négy teljesítménymagos változat. Későbbi beszámolók 2027-re és az Intel továbbfejlesztett 18A-P gyártástechnológiájára tették a frissítést, esetleg vPro üzleti funkciókkal. Ezek egyike sincs megerősítve.

Az Intel általában hónapokkal a megjelenés előtt adja hozzá az új chipek Linux-támogatását, így a javítás egy 2027-es megjelenéshez illik. A kiszivárgott információkról a [Wccftech](https://wccftech.com/intel-wildcat-lake-refresh-cpus-feature-6-8-core-chiplet-design-entry-level-pcs/), a javításról a [FOSS Wire](https://fosswire.org/news/first-linux-kernel-patch-adds-intel-wildcat-lake-r-support-t) írt.

Forrás: [Phoronix](https://www.phoronix.com/news/Intel-Wildcat-Lake-R-Linux), 2026. december 6.
