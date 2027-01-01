---
title: "Már UEFI-n keresztül is elindul a GNU Hurd, és megérkezett a korai NVMe-támogatás"
description: "A GNU Hurd 2026 negyedik negyedéves jelentése UEFI-indításról, első NVMe-támogatásról és egy hálózati javításról számol be, amely százszoros gyorsulást hozott."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, open-source]
date: 2027-01-01 07:25
image: /articles/gnu-hurd-uefi-nvme/share-hu.jpg
---

A GNU Hurd, vagyis a GNU projekt saját operációsrendszer-magja már UEFI-n keresztül is el tud indulni, és korai támogatást kapott az NVMe SSD-khez. Ez a projekt 2026 negyedik negyedévéről szóló jelentéséből derül ki, amelyről a Phoronix december 30-án írt.

Mindkét funkció évek óta alap a PC-ken. A Phoronix emlékeztet rá, hogy a Linux 2008-ban, a 2.6.25-ös verzióval kapott UEFI-támogatást a 64 bites PC-ken, a saját NVMe-meghajtója pedig 2012-ben, a 3.3-as verzióban jelent meg.

## Indulás újabb gépeken

Az UEFI a modern számítógépeket elindító firmware, a régi BIOS utódja. Mike Kelly ehhez készült javításai bekerültek a kódba, és a fejlesztő valódi gépen is elindította így a Hurdot. A kezdeti framebuffer-támogatás, amely képet ad a monitorra, szintén Kelly munkája.

A projekt óvatos. A jelentés szerint a megoldásnak QEMU-ban működnie kell, valódi hardveren viszont csak nagy szerencsével fog. Egy másik Hurd-fejlesztő már UEFI-vel és NVMe meghajtóval indít fizikai gépet.

## NVMe a NetBSD kódjával

Az NVMe az a protokoll, amelyen a gyors SSD-k PCI Expressen át kommunikálnak. A támogatást Gianluca Cannata adta hozzá a rump segítségével, és Kelly is dolgozott a területen. A rump olyan technika, amellyel a NetBSD meghajtói a rendszermagon kívül, közönséges programként futnak.

Ez illik a Hurd felépítéséhez. A Hurd a kis GNU Mach mikrokernelre épül, a fájlrendszer vagy a hálózat kezelése pedig külön programok dolga. A meglévő meghajtókkal a kis csapatnak nem kell sajátot írnia. Az NVMe-támogatáson még dolgoznak.

## Egyetlen elszámolás lassította a hálózatot

A jelentés legfeltűnőbb adata a hálózatról szól. Michael Beecher eggyel való elszámolást talált a rumpnetben, a hálózati meghajtókat futtató összetevőben. Egy Intel 82579LM hálózati chippel szerelt gépen a HTTPS-letöltés akár 12 kB/s-ra is lelassult. A javítás után 1,2 MB/s lett.

Gyorsabb kiszolgálóról ugyanez a gép 9 MB/s-ot ért el, négy párhuzamos letöltéssel pedig 30 MB/s-ot. A javítás egy másik változata már benne van a Debian GNU/Hurdban, és a projekt a többi Hurd-disztribúciónak is az átvételét javasolja. Több Atheros és Realtek Ethernet-chip támogatása is elkészült.

## Hang és ARM

- **Hang:** egy felhasználó ThinkPad T400-on, a Hurd Guix-változatán játszott le hangot. A támogatás régebb óta létezik, de gyengén integrált, és kevés eszközt ismer.
- **ARM:** Luís Vitório Cargnini olyan javítást küldött, amellyel a GNU Mach valódi 64 bites ARM hardveren is elindul. A Phoronix a Raspberry Pi 5-öt nevezi meg. Ez egyelőre véleményezésre küldött javaslat, nem része a kódnak.

## Mit jelent ez neked

A Hurd továbbra is fejlesztőknek és kíváncsi felhasználóknak való. A fejlesztése 1990-ben kezdődött, de a neki szánt szerepet a GNU rendszerben hamar átvette a Linux. A hardvertámogatás a Phoronix szerint összességében ma is gyenge.

Ha kipróbálnád, a legegyszerűbb egy kész QEMU-lemezkép, amelyre a projekt oldala is hivatkozik. Virtuális gépben a hiányzó meghajtók sem zavarnak, és az adataid is biztonságban maradnak. Olyan gépre ne telepítsd, amelyre a munkádhoz szükséged van.

Forrás: [GNU Hurd](https://www.gnu.org/software/hurd/news/2026-q4.html), [Phoronix](https://www.phoronix.com/news/GNU-Hurd-NVMe-SSD-UEFI)
