---
title: "Stabil a SteamOS 3.9.10, a 3.10.3 béta pedig HDMI 2.1-et és Linux 7.3-at hoz"
description: "A stabil frissítés töltőfigyelmeztetéseket és egy kontrollerhibát javít. A bétában új kernel, HDMI 2.1 AMD-n és jobb NVIDIA-támogatás érkezik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, steam]
date: 2026-12-23 07:20
image: /articles/steamos-3-9-10-stable/share-hu.jpg
---

A Valve mindenkinek kiadta a stabil csatornán a SteamOS 3.9.10-et, a jóval nagyobb SteamOS 3.10.3 pedig bétába lépett. A két kiadásról a GamingOnLinux írt december 22-én. A stabil frissítés néhány javítást tartalmaz, a bétában viszont új kernel, frissebb asztali felület és AMD-s HDMI 2.1-funkciók is vannak.

## Mit javít a stabil verzió

A SteamOS 3.9.10 változáslistája rövid:

- ritkábban jelenik meg tévesen a lassú töltőre figyelmeztető üzenet, főleg beállított töltési korlátnál vagy éppen elég erős adapternél
- újra rendesen működnek egyes Victrix Xbox-kontrollerek, amelyeknél a 3.9.8 óta volt hiba
- biztonsági és stabilitási frissítések

## HDMI 2.1 és újabb alapok a bétában

A SteamOS 3.10.3 a Linux 7.3-ra és frissített Arch Linux-alapra épül. AMD grafikán a HDMI 2.1 három elemét támogatja: a változó képfrissítést (VRR), az automatikus alacsony késleltetésű módot (ALLM) és a gyorsabb FRL-kapcsolatot, amely a nagy felbontáshoz és képfrissítéshez kell. Ennek akkor veszed a legtöbb hasznát, ha tévére kötöd a gépedet. A legalább 240 Hz-es külső kijelzők sem ragadnak többé kicsivel a valódi képfrissítésük alatt.

Az asztali módban a Plasma 6.7.3-ról 6.8.2-re frissült. A push-to-talk funkcióhoz már egyetlen billentyű, például a Control vagy az Alt is elég, a Bluetooth-panel pedig újra mutatja a DualShock 4 és a DualSense töltöttségét.

## Kézi gépek, Steam Machine és Steam Frame

Több javítás egy-egy eszköznek szól:

- **ASUS ROG Xbox Ally X20:** HDR, állítható fényerő és működő hangkimenet
- **MSI Claw A8:** a beépített mikrofon támogatása
- **Legion Go 2 és más AMD-s eszközök:** jobb grafikus teljesítmény bekapcsolt IOMMU mellett
- **Steam Machine:** jobb együttműködés egyes HDMI ARC és eARC hangrendszerekkel, és gyorsabb leállás ott, ahol eddig elhúzódott
- **Steam Frame:** nagyobb vezeték nélküli sebesség és kisebb késleltetés

Változó képfrissítésnél egyenletesebb a képkockák időzítése a képkockakorlátozóval, és kevésbé villog a Steam felülete. Megjelenítési hibákat javítottak többek között a Minecraftban, a Controlban és az UBOAT-ban.

## Előrelépés NVIDIA-n

A béta stabilabb és gyorsabb NVIDIA-kártyákon, a Turing és az újabb GPU-kon pedig támogatja a mesh shadereket. Eltűnt a képhiba a Shadow of the Tomb Raiderből és a The Surge 2-ből is.

A háttérben is van változás. A régebbi ntfs-3g meghajtó helyét a kernel saját NTFS-támogatása veszi át, és folytatódik a saját mappa kísérleti titkosításának fejlesztése. A lista nyolc azonosítóval ellátott biztonsági hiba javítását említi, a kernel hibáit nem számítva.

## Mit jelent ez neked

Ha jól működik a géped, maradj a stabil csatornán, és telepítsd a 3.9.10-et. Ha új kézi konzolod, HDMI 2.1-es tévére kötött AMD-s géped vagy NVIDIA-kártyád van, a béta megoldhat egy létező gondodat. A Settings, System, System Update Channel menüpontban válthatsz.

A béta új hibákat is hozhat, ezért ne közvetlenül utazás vagy hosszú játékest előtt válts. Előbb nézd meg, hogy a mentéseid fent vannak-e a felhőben. A közzétett leírásban nincs dátum arra, mikor lesz stabil a 3.10.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/steamos-3-9-10-and-steamos-3-10-3-beta-released-with-major-upgrades/)
