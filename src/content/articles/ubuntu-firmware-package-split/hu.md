---
title: "Tizenhét részre bontja 600 MB-os firmware-csomagját az Ubuntu 26.04"
description: "A gyártónkénti csomagok kisebb frissítéseket hoznak."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-02-16 02:45
---

Az Ubuntu 26.04 LTS a hatalmas linux-firmware csomagot 17 kisebb, gyártócsoportonkénti csomagra bontja, hogy a firmware-frissítéseknél csak a megváltozott rész töltődjön le. Az OMG! Ubuntu 2026. február 16-án számolt be a változásról. A szétbontás már bekerült a kiadás építéséhez használt resolute archívumba.

## Miért nőtt túl nagyra a csomag

A linux-firmware csomag tartalmazza azt a bináris firmware-t, amelyre sok eszköznek, a Wi-Fi-kártyáktól a grafikus chipekig, szüksége van a Linux alatti működéshez. A letöltendő méret 500 MB fölé nőtt, az Ubuntu 25.10-ben 600 MB fölé, telepítve pedig nagyjából 1 GB helyet foglalhat. Mivel egyetlen csomag volt, még egy apró változás, például egy elírás javítása az Intel vezeték nélküli firmware-ben is azt jelentette, hogy minden Ubuntu-felhasználónak újra le kellett töltenie az egészet.

## Az új csomagok

A 17 új csomag:

- linux-firmware-amd-graphics, -intel-graphics, -nvidia-graphics és -qualcomm-graphics,
- linux-firmware-intel-wireless, -broadcom-wireless, -marvell-wireless és -qualcomm-wireless,
- linux-firmware-intel-misc, -qualcomm-misc és -misc,
- linux-firmware-mediatek és -realtek,
- linux-firmware-mellanox-spectrum, -netronome, -qlogic és -marvell-prestera.

Az utolsó csoport speciális hardvereket fed le, például a főként vállalati adatközpontokban használt Mellanox és Netronome hálózati kártyákat. A legtöbb alcsomag alapból telepítve marad, a linux-firmware pedig metacsomagként megmarad, és mindegyiket telepíti. Az előny a frissítéseknél jelentkezik, mert csak azokat a csomagokat kell letölteni, amelyekben változott a firmware.

## A szervereknek is könnyebb

A változás egy 2022-ben bejelentett Launchpad-hibát zár le. Juerg Haefliger, a Canonical mérnöke egy, a biztonsági frissítésekkel kapcsolatos problémára is rámutatott: a firmware biztonsági javításai korábban a -security tárolóba kerültek, amelyet nem tükröznek sok szerverre, így a nagy frissítések miatt az egész világ egyszerre ugyanazt az egy szervert terhelte. A kisebb, célzott csomagok csökkentik ezt a terhelést.

## Mikor érkezik

Ha nem merül fel komoly probléma, a szétbontás az Ubuntu 26.04 LTS 2026 áprilisi megjelenésekor már a helyén lesz. A felhasználóknak semmit sem kell tenniük, mert a metacsomag miatt a meglévő telepítések tovább működnek. Akik karcsúbb rendszert szeretnének, például a szerverüzemeltetők, eltávolíthatják azoknak a hardvereknek a firmware-csomagjait, amelyekkel nem rendelkeznek.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-firmware-split), 2026. február 16.
