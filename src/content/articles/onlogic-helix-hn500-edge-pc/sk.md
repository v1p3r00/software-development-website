---
title: "OnLogic Helix HN500 je mini PC s Jetsonom bez ventilátora a až 157 TOPS"
description: "Lacnejší model má menší modul Jetson Orin NX a menej portov ako HN800."
cover: "/images/library/lib-hw-minipc/cover.webp"
coverAlt: "Mini PC, ktoré sa zmestí do dlane"
coverCredit: "Foto: VIA Gallery from Hsintien, Taiwan / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZOTC_ZBOX_mini-PC_-_In_Hand_(5763974959).jpg"
tags: [it-správy, hardvér, mini PC]
date: 2026-12-07 07:15
---

Výrobca priemyselných počítačov OnLogic predstavil Helix HN500, mini PC bez ventilátora pre AI na okraji siete postavené na moduloch Nvidia Jetson Orin NX. Dosahuje až 157 TOPS výpočtového výkonu pre AI a je lacnejším a menším súrodencom výkonnejšieho HN800, informoval Notebookcheck 7. decembra s odvolaním na FanlessTech.

## Dve možnosti Jetson

HN500 sa dodáva s jedným z dvoch modulov Jetson Orin NX. Verzia s 8 GB má 6-jadrový procesor ARM, 8 GB pamäte LPDDR5 na 128-bitovej zbernici, GPU s 1 024 jadrami CUDA a 32 jadrami Tensor s taktom do 1 173 MHz a jeden akcelerátor hlbokého učenia NVDLA 2.0. Verzia so 16 GB má 8-jadrový procesor ARM, 16 GB pamäte, rovnaké GPU a dva akcelerátory NVDLA. Obe majú akcelerátor videnia PVA v2.0.

V riedkych operáciách INT8 dosahuje model s 8 GB 70 TOPS, v režime „super“ od Nvidie 117 TOPS. Model so 16 GB dosahuje 100 TOPS, v režime super 157 TOPS.

## Pre kamery a stroje

HN500 je určený na priemyselné úlohy a AI, napríklad automatizovanú kontrolu, skladové roboty a monitorovanie dopravy s viacerými kamerami. Zodpovedajú tomu aj porty. Má dva porty USB 3.2 Type-A, jeden výstup HDMI 2.0, dva gigabitové porty Ethernet a štyri porty PoE pre IP kamery. Štyri konektory FAKRA-Z podporujú GMSL2, kamerové spojenie používané vo vozidlách a robotoch. 20-pinový konektor ponúka dve rozhrania I²C, dve UART, štyri GPIO a jednu zbernicu CAN a pridať sa dajú moduly 4G alebo 5G.

Úložisko ide do slotu M.2 2280 a základný model má SSD PCIe 4.0 so 128 GB. Ďalšie dva sloty M.2, s kľúčom E a B, sú pre bezdrôtové alebo mobilné karty.

Skriňa meria 209 x 78 x 96 mm a váži 3,5 kg, z veľkej časti vďaka kovovému telu, ktoré slúži ako chladič. Ventilátor nemá, takže dovnútra nejde prach a v továrňach odpadá častý zdroj porúch.

## Softvér a cena

HN500 podporuje CUDA, TensorRT a JetPack SDK od Nvidie, štandardnú sadu nástrojov pre zariadenia Jetson. Ceny začínajú na 2 332 dolároch za model s 8 GB a 128 GB SSD. Model so 16 GB stojí o 666 dolárov viac, spolu asi 2 998 dolárov.

Výkonnejší HN800 používa väčší modul Jetson AGX Orin s až 64 GB pamäte. HN500 ponúka lacnejší vstup pre projekty, ktoré potrebujú menej kamier a menej výkonu pre AI.

Pozrite si [stránku OnLogic HN500](https://www.onlogic.com/store/hn500/). Písal o tom aj [FanlessTech](https://www.fanlesstech.com/2026/12/nvidia-powerhouses-for-edge.html).

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Onlogic-introduces-Nvidia-Jetson-equipped-fanless-mini-PC-with-up-to-157-TOPS-of-compute-for-edge-AI.1469620.0.html), 7. decembra 2026
