---
title: "Intel rozširuje prenosy USB4STREAM medzi počítačmi v Linuxe 7.5"
description: "Nová funkcia podporuje zapojenia, kde je cez USB4 prepojených viac ako dva počítače."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, jadro]
date: 2026-12-07 02:15
---

Intel rozširuje USB4STREAM, svoj protokol na priamy prenos dát medzi počítačmi cez kábel USB4 alebo Thunderbolt, o novú funkciu coupling. Zmena čaká vo vetve next repozitára thunderbolt.git a má sa objaviť v Linuxe 7.5, napísal Phoronix 6. decembra.

## Čo robí coupling

Nová funkcia je určená pre zostavy, kde sú cez USB4 alebo Thunderbolt prepojené tri alebo viac systémov. Ak sú dva počítače pripojené k tretiemu v strede, coupling umožní posielať dáta medzi dvoma krajnými počítačmi bez toho, aby prechádzali procesorom stredného stroja. Podľa Phoronixu vzniká priamy tunel medzi krajnými hostiteľmi. Odpadajú tak ďalšie kópie do používateľského priestoru a späť, čo znamená vyššiu priepustnosť a nižšiu latenciu. Na použitie treba špeciálne nastavenie cez sysfs.

## Čo je USB4STREAM

USB4STREAM napísali správca Thunderboltu v Inteli Mika Westerberg a jeho kolega z Intelu Alan Borzeszkowski. Do Linuxu sa dostal tento rok vo verzii 7.2. Skladá sa z protokolu a ovládača thunderbolt_stream a vôbec nepoužíva sieťovú vrstvu.

Každý počítač dostane znakové zariadenie `/dev/tbstreamX`. Akýkoľvek program, ktorý vie čítať a zapisovať súbory, ho môže používať bez úprav. Streamy sa nastavujú cez ConfigFS: obe strany sa nasmerujú na seba a dostanú identifikátory kanálov, automaticky alebo ručne. Jedna strana stream ohlási pod menom a druhá ho prevezme rovnakým menom. Naraz môže bežať viac streamov a ukončenie streamu sa oznámi druhej strane. Podľa It's FOSS ide o káblovú možnosť na veľké prenosy, keď WiFi nestačí a nikto nechce nastavovať sieť.

Odvtedy protokol ďalej rástol. Neskoršia úprava pridala možnosť busy poll, ktorá znižuje latenciu za cenu vyššej záťaže procesora.

## Windows robí to isté

Podľa Phoronixu Microsoft pracuje na podobnej funkcii s názvom USB4NET v najnovších vývojárskych zostavách Windows 11. Priame spojenie cez USB4 sa tak môže stať bežným spôsobom, ako presúvať veľké súbory alebo prepojiť malé skupiny počítačov bez sieťového hardvéru.

Dokumentácia k subsystému Thunderbolt a USB4 je v [príručke pre administrátorov jadra Linux](https://www.kernel.org/doc/html/v7.4-rc2/admin-guide/thunderbolt.html). O pozadí protokolu píše [článok It's FOSS](https://itsfoss.com/news/linux-usb4stream-protocol/).

Zdroj: [Phoronix](https://www.phoronix.com/news/USB4STREAM-Coupling), 6. decembra 2026
