---
title: "Újabb QEMU-t és libvirtet hozó virtualizációs csomagot kap az Ubuntu 26.04"
description: "A Canonical két éven át félévente frissíti."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, DevOps]
date: 2026-07-28 21:15
---

A Canonical a virtualizációs szoftverekre is kiterjesztette a hardvertámogatási (HWE) programját. Az Ubuntu 26.04 LTS felhasználói mostantól a meglévő hosszú távú támogatású telepítésükre a QEMU, a libvirt és a kapcsolódó firmware-ek újabb verzióit is felrakhatják, ha akarják. Erről az OMG! Ubuntu 2026. július 28-án írt. A frissítések két éven át hathavonta érkeznek, az Ubuntu saját csomagtárolójából, külső tárolók nélkül.

## Mit jelent a HWE

Az Ubuntu LTS kiadásait évekig támogatják, alapcsomagjaik stabilak maradnak. Ez a szervereknek jó, de azt jelenti, hogy az új hardverek és funkciók elérhetetlenek maradhatnak. Az Ubuntu meglévő HWE programja ezt a Linux-kernelnél és a grafikus drivereknél oldja meg: az LTS felhasználói hathavonta átválthatnak a legújabb köztes kiadás kernelére. Az Ubuntu 26.10 kernele és GPU-driverei például a 2027 elejére tervezett 26.04.2-es HWE frissítéssel érkeznek.

Az új virtualizációs HWE csomag ugyanezt az elvet alkalmazza a virtuális gépeket futtató szoftverekre.

## A csomagok

A csomag négy részből áll:

- qemu-hwe, az emulátor és virtuálisgép-felügyelő.
- libvirt-hwe, a felügyeleti réteg, amelyet például a virt-manager is használ.
- edk2-hwe, amely a virtuális gépek OVMF UEFI firmware-ét tartalmazza.
- seabios-hwe, a régi típusú BIOS firmware.

Egyik sincs alapból telepítve, a felhasználóknak tudatosan kell átváltaniuk rájuk.

## Miért most

A fő cél a bizalmas számítástechnika (confidential computing), ahol a virtuális gépek titkosított memóriában futnak, amelyet még a gazdagép sem tud olvasni. Az Ubuntu 26.04 már támogatja az erre szolgáló AMD SEV-SNP és Intel TDX technológiát. A Canonical szerint azonban a bizalmas számítástechnikai funkciók ritkán érkeznek egyszerre minden érintett összetevőbe. Egy új funkcióhoz a kernel, a QEMU, a libvirt és a firmware együttes módosítása is kellhet. A HWE-vel mindezek egyszerre léphetnek előre.

Ijlal Loutfi, a Canonical munkatársa szerint a cél az, hogy a felhasználók megkapják egy LTS kiadás üzembiztonságát, és közben legyen útjuk az újabb virtualizációs képességekhez, amikor szükségük van rájuk.

## Hogyan lehet átváltani

1. A segédprogram telepítése: `sudo apt install ubuntu-helper-virt-hwe`.
2. A jelenlegi állapot ellenőrzése az `ubuntu_virt_helper` paranccsal, amely base, hwe vagy none értéket ad.
3. Átváltás: `sudo ubuntu_virt_helper switch`.
4. A kernel HWE csomagjának telepítése: `sudo apt install linux-generic-hwe-26.04`.
5. Újraindítás.

A változás nem érinti a VirtualBox és a VMware Workstation felhasználóit, mert ezek saját virtualizációs szoftvert hoznak. A KVM-et QEMU-val és libvirttel használó szervereknek és asztali gépeknek szól.

Erről írt még a [Canonical](https://ubuntu.com/blog/ubuntu-virtualization-hwe-stack-confidential-computing).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-26-04-virtualization-hwe-stack), 2026. július 28.
