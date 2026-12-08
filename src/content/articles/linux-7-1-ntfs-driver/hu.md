---
title: "Újraírt NTFS-meghajtót hoz a Linux 7.1"
description: "Apple Silicon akkumulátorjelzést és Steam Deck OLED hangjavítást is tartalmaz."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-06-14 23:45
---

Linus Torvalds kiadta a Linux 7.1-et, amelynek egyik fontos újdonsága egy új NTFS-driver, amely írni is tud a Windows formátumú meghajtókra. Az OMG! Ubuntu 2026. június 14-én számolt be a kiadásról, amely az AMD energiagazdálkodását is javítja, alapértelmezetten bekapcsolja az Intel FRED-et, és több mint 140 ezer sor régi kódot távolít el.

## Új NTFS-driver

Az új, opcionális NTFS-drivert Namjae Jeon készítette, aki a kernel exFAT-driverét is írta. A kernel régi, csak olvasható NTFS-driverét építi újra, írási támogatással, iomap-alapú fájlműveletekkel és a sérült meghajtók javítását segítő eszközökkel. Egy Kconfig-beállítással kapcsolható be.

Egyelőre az ntfs3 driver marad az alapértelmezett, amelyet a Paragon Software a Linux 5.15-ben adott a kernelhez. Az OMG! Ubuntu szerint ez talán nem sokáig lesz így. Az NTFS-támogatás mindenkinek fontos, aki Windows mellett is használja a gépét, vagy Windowson formázott külső meghajtókat használ.

## Processzorok és energia

- **AMD:** Az amd-pstate driver Dynamic EPP funkciója attól függően vált energiaprofilt, hogy a laptop hálózatról vagy akkumulátorról működik. Alapértelmezetten ki van kapcsolva, az `amd_pstate.dynamic_epp=1` paraméterrel kapcsolható be. Az AMDXDNA NPU-driver memórialekérdezést és energiajelentést kapott.
- **Intel:** A FRED, a megszakítások és kivételek kezelésének új módja, a támogatott hardvereken mostantól alapértelmezetten be van kapcsolva. A Phoronix 4–7 százalékos gyorsulást mért hangstúdió-teszteken.
- **Apple Silicon:** Egy új macsmc-power driver jelenti az akkumulátor és a töltő állapotát, és támogatja a töltési korlátot.

## Fájlrendszerek és tárolás

Az EXT4 javításokat és az iomapra való átállás előkészítését kapta. Az exFAT `fallocate()` előfoglalást kapott. Az io_uring BPF-támogatást, a ublk zero-copy I/O-t kapott, a Btrfs leállítási funkciója pedig stabil lett.

## Hardver és játék

A Steam Deck OLED hangja mostantól a fő kernelben is működik. Új driverek érkeztek a Lenovo Yoga ventilátoraihoz, a Legion Go kontrolleréhez és további ASUS szenzorokhoz, valamint a Rock Band és DJ Hero hangszerekhez. A Kaveri korszakából származó régebbi AMD A és E sorozatú APU-k az amdgpu driverre költöznek, ami RADV Vulkan-támogatást ad nekik.

## Nagytakarítás

A Linux 7.1 eltávolítja az ISDN-t, az AX.25 rádióamatőr protokollt, az UDP-Lite-ot, a CAIF-ot, a Bluetooth CMTP-t, a buszegér-támogatást és néhány régebbi hálózati drivert. Az Intel 486 processzorok támogatását kivezetik. Kevesebb régi kód kevesebb karbantartást és kevesebb célpontot jelent az automatikus hibajelentéseknek. A minimális Rust-verzió 1.85.0-ra emelkedik.

Az Ubuntu 26.10 fejlesztői buildjei várhatóan a következő hetekben kapják meg a Linux 7.1-et.

Erről írt még: [LWN.net](https://lwn.net/Articles/1067250/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/linux-7-1-kernel-features), 2026. június 14.
