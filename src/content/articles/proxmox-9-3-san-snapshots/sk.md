---
title: "Proxmox VE 9.3 podporuje snapshoty VM na úložisku SAN"
description: "Snapshoty fungujú aj na zdieľanom LVM cez iSCSI a Fibre Channel."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source]
date: 2026-11-26 08:45
---

Proxmox Server Solutions vydal Proxmox Virtual Environment 9.3, v ktorom sú snímky virtuálnych strojov na úložisku SAN pripravené na produkčné nasadenie. O vydaní informoval web Help Net Security 26. novembra 2026 v článku s podpisom Anamarija Pogorelec.

## Základ

Proxmox VE 9.3 stavia na Debiane 13.8 a predvolene používa jadro Linux 7.0, jadro 7.3 je voliteľné. Existujúce inštalácie sa dajú aktualizovať cez APT a pre nové inštalácie priamo na hardvér je k dispozícii plný obraz ISO.

## Snímky na zdieľanom SAN

Hlavnou novinkou je podpora snímok na zdieľanom úložisku LVM cez iSCSI a Fibre Channel SAN, teraz označená ako pripravená na produkciu. Snímky fungujú ako reťazce zväzkov na LVM s pevným pridelením miesta. Správcovia ich zapínajú v pokročilých nastaveniach úložiska voľbou "Allow Snapshots as Volume-Chain". Pre firmy, ktoré majú disky virtuálnych strojov na existujúcom SAN, to bola jedna z hlavných medzier oproti VMware a mnohé z nich sa na Proxmox pozerajú od zmien licencií VMware pod Broadcomom.

## Jednoduchšie nastavenie SAN

Nový sprievodca nastaví viaccestné pripojenia na všetkých uzloch klastra pre iSCSI, Fibre Channel a NVMe over Fabrics. Nové zobrazenie Datacenter > SAN ukazuje stav každej cesty k LUN v reálnom čase, takže výpadok cesty je hneď vidieť.

## Ďalšie zmeny

Hosťovské systémy si teraz zachovajú identitu aj po pridelení nového VMID alebo obnovení do iného klastra, čo pomáha nástrojom na zálohovanie a správu. Webové rozhranie pridáva farebne odlíšený filtrovateľný systémový záznam, záznam prístupov k API a históriu APT. Jednoduché zóny SDN môžu používať vlastný VRF so statickými trasami a siete WireGuard hlásia stav rozhraní a partnerov.

Na strane úložiska je stabilnou verziou Ceph Tentacle 20.2. Ceph Umbrella 21.2 je dostupný ako technologická ukážka so sprísnenou predvolenou šifrou CephX a výmenou kľúčov démonov za chodu.

## Dostupnosť

Proxmox VE je open source a dá sa používať zadarmo. Firma predáva voliteľné predplatné s prístupom k podnikovému repozitáru a podpore.

Písali o tom aj [Proxmox](https://www.proxmox.com/).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/11/26/proxmox-9-3-adds-production-snapshots-for-san-backed-vms/), 26. novembra 2026
