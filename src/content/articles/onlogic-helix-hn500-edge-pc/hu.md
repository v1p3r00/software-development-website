---
title: "Az OnLogic Helix HN500 ventilátor nélküli Jetson mini PC, legfeljebb 157 TOPS-szal"
description: "Az olcsóbb modell kisebb Jetson Orin NX modult kap, és kevesebb csatlakozója van, mint a HN800-nak."
cover: "/images/library/lib-hw-minipc/cover.webp"
coverAlt: "Egy kézben elférő mini PC"
coverCredit: "Fotó: VIA Gallery from Hsintien, Taiwan / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZOTC_ZBOX_mini-PC_-_In_Hand_(5763974959).jpg"
tags: [it-hírek, hardver, mini PC]
date: 2026-12-07 07:15
---

Az ipari számítógépeket gyártó OnLogic bemutatta a Helix HN500-at, egy ventilátor nélküli mini PC-t peremhálózati MI-feladatokra, amely az Nvidia Jetson Orin NX moduljaira épül. Legfeljebb 157 TOPS MI-teljesítményt ad, és a csúcskategóriás HN800 olcsóbb, kisebb testvére, írta a Notebookcheck december 7-én a FanlessTechre hivatkozva.

## Két Jetson-változat

A HN500 kétféle Jetson Orin NX modullal kapható. A 8 GB-os változatban 6 magos ARM processzor, 128 bites buszon 8 GB LPDDR5 memória, 1024 CUDA-maggal és 32 Tensor-maggal rendelkező, legfeljebb 1173 MHz-es GPU és egy NVDLA 2.0 mélytanulási gyorsító van. A 16 GB-os változatban 8 magos ARM processzor, 16 GB memória, ugyanaz a GPU és két NVDLA gyorsító dolgozik. Mindkettőben van egy PVA v2.0 képfeldolgozó gyorsító.

Ritka INT8 műveletekben a 8 GB-os modell 70 TOPS-ot ér el, az Nvidia „super” módjában 117-et. A 16 GB-os modell 100 TOPS-ot, super módban 157-et.

## Kamerákhoz és gépekhez

A HN500 ipari és MI-feladatokra készült, például automatizált ellenőrzésre, raktári robotokhoz és több kameraképes forgalomfigyeléshez. Ezt tükrözik a csatlakozói is. Két USB 3.2 Type-A port, egy HDMI 2.0 kimenet, két gigabites Ethernet-port és négy, IP-kamerákhoz való PoE-port van rajta. Négy FAKRA-Z csatlakozó a járművekben és robotokban használt GMSL2 kamerakapcsolatot támogatja. Egy 20 tűs csatlakozó két I²C-t, két UART-ot, négy GPIO-t és egy CAN-buszt kínál, és 4G vagy 5G modul is beépíthető.

A tárhely M.2 2280-as foglalatba kerül, az alapmodell 128 GB-os PCIe 4.0 SSD-vel érkezik. További két M.2 foglalat, egy E- és egy B-kulcsos, vezeték nélküli vagy mobilhálózati kártyákat fogad.

A ház 209 x 78 x 96 mm, tömege 3,5 kg, ennek nagy része a hűtőbordaként működő fémház. Ventilátor nincs, így nem jut be por, és eltűnik egy gyakori meghibásodási pont a gyárakban.

## Szoftver és ár

A HN500 támogatja az Nvidia CUDA-t, a TensorRT-t és a JetPack SDK-t, a Jetson-eszközök szokásos eszközkészletét. Az ár 2332 dollártól indul a 8 GB-os, 128 GB SSD-s modellnél. A 16 GB-os változat 666 dollárral drágább, összesen nagyjából 2998 dollár.

A csúcskategóriás HN800 a nagyobb Jetson AGX Orin modult használja, legfeljebb 64 GB memóriával. A HN500 olcsóbb belépőt kínál azoknak a projekteknek, amelyeknek kevesebb kamera és kisebb MI-teljesítmény kell.

Lásd az [OnLogic HN500 termékoldalát](https://www.onlogic.com/store/hn500/). Erről írt még a [FanlessTech](https://www.fanlesstech.com/2026/12/nvidia-powerhouses-for-edge.html).

Forrás: [Notebookcheck](https://www.notebookcheck.net/Onlogic-introduces-Nvidia-Jetson-equipped-fanless-mini-PC-with-up-to-157-TOPS-of-compute-for-edge-AI.1469620.0.html), 2026. december 7.
