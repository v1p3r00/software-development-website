---
title: "Akár 90 százalékkal kisebb távoli frissítéseket hoz az Ubuntu Core 26"
description: "A delta snapek egy alapfrissítést 16 MB-ról 1,5 MB-ra csökkentenek, és Arm64-en a Livepatch is működik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, DevOps]
date: 2026-05-20 23:15
---

A Canonical kiadta az Ubuntu Core 26-ot, a beágyazott eszközökre szánt, módosíthatatlan, snap-alapú operációs rendszerének új, hosszú távú támogatású változatát. Az OMG! Ubuntu 2026. május 20-án számolt be a kiadásról. A fő változás a jóval kisebb vezeték nélküli (OTA) frissítés: a legtöbb snap letöltési mérete akár 90 százalékkal csökken.

## Mi az Ubuntu Core

Az Ubuntu Core az Ubuntu minimális változata, amely teljes egészében snapekből, a Canonical önálló csomagformátumából épül fel. A rendszer módosíthatatlan: a központi fájlok normál működés közben nem változtathatók, a frissítések pedig teljes, ellenőrizhető csomagokként érkeznek, amelyek hiba esetén visszaállíthatók. IoT-eszközökre, robotokra, ipari átjárókra és peremhálózati számításra szánták, ahol a gépek gyakran évekig felügyelet nélkül futnak. Asztali változat is készül, de ez még fejlesztés alatt áll.

## Kisebb frissítések

A legnagyobb javulás egy új snap-delta formátumból jön. A teljes csomag letöltése helyett az eszközök csak a már meglévő verzióhoz képesti különbségeket töltik le. A core alap-snap frissítése így 16 MB-ról 1,5 MB-ra csökken. A mobil- vagy műholdas kapcsolaton lévő eszközöknél, ahol drága az adatforgalom, ez valódi különbséget jelenthet költségben és frissítési időben.

Az alap-snapek mostantól egy Chisel-alapú új rendszerrel készülnek, amely minden fájlt visszakövet ahhoz a csomag-„szelethez”, amelyből származik. Így könnyebb pontosan látni, mi van egy képfájlban, és az alap képfájl mérete 7 százalékkal csökken.

## Gyorsabb telepítés és élő javítás

A telepítő mostantól initramfs-alapú, és kihagyja a felesleges újraindításokat a beüzemelés során, így az eszközök gyorsabban készülnek el a gyártósoron. A Livepatch, a Canonical élő kerneljavító szolgáltatása mostantól Arm64-es eszközökön is működik. A kritikus és magas súlyosságú kernelbiztonsági javításokat újraindítás nélkül telepíti, ami a nehezen leállítható berendezéseknél fontos.

## Kijelzők, biztonság és megfelelés

Az Ubuntu Frame, a kioszkokhoz és beágyazott kijelzőkhöz készült megjelenítőszerver mostantól több alkalmazást is képes egy képernyőn mutatni, beállítható elrendezésekkel. Egy új `gpu-2604` interfész GPU-gyorsítást biztosít.

További újdonság a Snapcraft-komponensek támogatása, az OP-TEE, egy Arm processzorokhoz készült megbízható végrehajtási környezet natív integrációja, valamint a lemeztitkosításhoz a LUKS2 fejlécben tárolt, TPM-mel lezárt kulcsok. A naplók és mérőszámok Grafanába, Lokiba és Prometheusba továbbíthatók.

A Canonical az Ubuntu Core 26-ot az EU kiberrezilienciáról szóló rendeletének (Cyber Resilience Act) való megfeleléshez is ajánlja. A rendelet a csatlakoztatott termékek gyártóitól megköveteli majd, hogy a termék élettartama alatt kezeljék a sebezhetőségeket és biztonsági frissítéseket adjanak ki. A kisebb frissítések, az élő javítás és a visszakövethető képfájlok mind ezt segítik.

Erről írt még: [Canonical blog](https://canonical.com/blog/canonical-launches-ubuntu-core-26)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-core-26-release), 2026. május 20.
