---
title: "SAN-tárolón futó virtuális gépekről is készít pillanatképet a Proxmox VE 9.3"
description: "A pillanatképek már iSCSI-n és Fibre Channelen elért megosztott LVM-en is működnek."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód]
date: 2026-11-26 08:45
---

A Proxmox Server Solutions kiadta a Proxmox Virtual Environment 9.3-at, amelyben a SAN tárolón futó virtuális gépek pillanatképei éles használatra is alkalmasak lettek. A kiadásról Anamarija Pogorelec írt a Help Net Securityn 2026. november 26-án.

## Az alap

A Proxmox VE 9.3 a Debian 13.8-ra épül, alapértelmezetten Linux 7.0 kernelt használ, a 7.3-as kernel választható. A meglévő telepítések APT-vel frissíthetők, új, közvetlenül hardverre történő telepítéshez teljes ISO-képfájl is van.

## Pillanatképek megosztott SAN-on

A fő újdonság a pillanatképek támogatása iSCSI és Fibre Channel SAN-on futó megosztott LVM tárolón, amely most éles használatra kész. A pillanatképek kötetláncként működnek vastagon kiosztott LVM-en. A rendszergazdák a speciális tárolóbeállításokban, az "Allow Snapshots as Volume-Chain" opcióval kapcsolhatják be. A virtuális gépek lemezeit meglévő SAN-on tartó cégek számára ez volt az egyik fő hiányosság a VMware-hez képest, és közülük sokan a Broadcom alatti VMware-licencváltozások óta nézegetik a Proxmoxot.

## Egyszerűbb SAN-beállítás

Egy új, lépésenként vezetett folyamat a fürt összes csomópontján beállítja a többutas kapcsolatokat iSCSI, Fibre Channel és NVMe over Fabrics esetén. Az új Datacenter > SAN nézet valós időben mutatja az egyes LUN-útvonalak állapotát, így egy kiesett útvonal azonnal látszik.

## További változások

A vendégrendszerek most megtartják azonosságukat, ha új VMID-t kapnak vagy másik fürtbe állítják vissza őket, ami segíti a mentő- és felügyeleti eszközöket. A webes felület színkódolt, szűrhető rendszernaplót, API-hozzáférési naplót és APT-előzményeket kapott. Az egyszerű SDN-zónák saját VRF-et használhatnak egyedi statikus útvonalakkal, a WireGuard hálózatok pedig jelentik az interfészek és partnerek állapotát.

Tárolóoldalon a Ceph Tentacle 20.2 a stabil változat. A Ceph Umbrella 21.2 technológiai előzetesként érhető el, szigorúbb alapértelmezett CephX titkosítással és a démonkulcsok működés közbeni cseréjével.

## Elérhetőség

A Proxmox VE nyílt forrású és ingyenesen használható. A cég opcionális előfizetést árul a vállalati tárolóhoz és a támogatáshoz.

Erről írt még a [Proxmox](https://www.proxmox.com/).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/11/26/proxmox-9-3-adds-production-snapshots-for-san-backed-vms/), 2026. november 26.
