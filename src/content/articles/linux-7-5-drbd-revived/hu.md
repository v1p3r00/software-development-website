---
title: "A Linux 7.5 tizenöt év lemaradást pótol a DRBD-nél, jön a DRBD 9 támogatás"
description: "A Linux 7.5-be szánt összevonás mintegy 62 ezer sort ad a kernel DRBD-meghajtójához, így a mainline utoléri a Linbit külön fejlesztett DRBD 9-es kódját."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe SSD meghajtó"
coverCredit: "Fotó: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-12-17 07:19
image: /articles/linux-7-5-drbd-revived/share-hu.jpg
---

A Distributed Replicated Block Device, röviden DRBD, több mint egy évtized óta a legnagyobb változása előtt áll a hivatalos Linux kernelben. A meghajtó nagyszabású átdolgozása bekerült a blokk-alrendszer „for-next” Git-ágába, így a Linux 7.5 beolvasztási ablakában érkezhet. Erről a Phoronix számolt be hétfőn, december 14-én.

A DRBD egy blokkeszközt tükröz hálózaton keresztül két vagy több gép között. Gyakori alapeleme a magas rendelkezésre állású tárolórendszereknek: ha az egyik szerver kiesik, a másikon már ott van az adatok friss másolata.

## Mit hoz az összevonás

Az új kód DRBD 9.x kompatibilitást ad a kernelbe épített meghajtónak. A Phoronix szerint az átdolgozás része egy TCP-alapú átviteli réteg, az átviteli réteg absztrakciója, DAX/PMEM támogatás a metaadatok eléréséhez, valamint a DRBD 9 többi eleme.

A változás mérete jól mutatja, mennyire eltávolodott egymástól a két kódbázis. Az összevonás 61 956 új sort hoz és 14 956 sort töröl. A merge commit Jens Axboe blokk-karbantartó fájában található a git.kernel.org oldalon.

## Miért maradt le a meghajtó

A DRBD 2009-ben, a Linux 2.6.33-mal került a hivatalos kernelbe. Azóta a fejlesztés nagy része a kernelen kívül zajlott a Linbitnél, amely a DRBD mögött álló cég, és külön építette fel a kereskedelmi DRBD 9 termékvonalát. A mainline meghajtó a régebbi 8.x generáción ragadt, így aki az újabb funkciókat akarta, a Linbit külső kernelmodulját kellett telepítenie.

A lemaradás felszámolása 2026 nagy részében nyilvánosan zajlott. A Phoronix márciusban írt arról, hogy nagyjából 15 évnyi változást akarnak a fő ágba juttatni. A Linux kernel levelezőlistáján Christoph Böhmwalder március 27-én küldte be a 20 javításból álló „DRBD 9 rework” sorozatot, akkor még a Linux 7.1-et célozva. Axboe kérte a kerneldoc-figyelmeztetések és más apróbb hibák javítását, és jelezte, hogy az egyik javítás nem illeszkedett tisztán, így a munka további körökön ment át, mielőtt most bekerült.

## Mi jön ezután

A blokk „for-next” ágban lévő kód a következő beolvasztási ablakra vár. Ha az átnézés során nem merül fel gond, a DRBD 9 támogatás a Linux 7.5-tel érkezik. A 7.5 pontos megjelenési ideje még nem ismert, és egy ekkora változást a végén is visszatarthatnak, ha hiba bukkan fel.

A disztribúcióknak a kernelbe épített DRBD 9 eggyel kevesebb külső modult jelentene, amelyet minden kernelfrissítésnél újra kell fordítani és szinkronban kell tartani. A Linbitnek pedig kevesebb párhuzamos karbantartást a saját kiadásai és a mainline között.

## Mit jelent ez neked

- Ha a Linbit külső moduljával futtatsz DRBD-fürtöket, nézd meg, hogyan kezeli majd a disztribúciód az átállást, amikor megérkeznek a 7.5-ös kernelek. Ugyanazon a gépen a beépített és a külső modul keverése zavart okozhat.
- Ha eddig azért kerülted a DRBD-t, mert a mainline változat elavult volt, az újabb kód a szabványos kernelekkel könnyebben bevezethető lesz.
- Mielőtt éles gépeket 7.5-ös kernelre állítasz, teszteld a feladatátvételt és az újraszinkronizálást egy tesztfürtön. Egy ekkora változás óvatos bevezetést kíván.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.5-DRBD), [LKML](https://lkml.iu.edu/2604.0/05384.html)
