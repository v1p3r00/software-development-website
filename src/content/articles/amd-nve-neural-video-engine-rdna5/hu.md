---
title: "Az AMD megkezdte az NVE, egy új neurális videómotor Linux-támogatását, valószínűleg az RDNA5-höz"
description: "Új AMDGPU-javítások hozzák az NVE nevű Neural Video Engine blokkot, amely az RDNA5 videokártyákban a VCN-t válthatja, AV1, HEVC és H.264 kódolással és dekódolással."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardver, amd, linux]
date: 2026-12-12 07:13
image: /articles/amd-nve-neural-video-engine-rdna5/share-hu.jpg
---

Az AMD egy új videós hardverblokk támogatását kezdte beépíteni nyílt forráskódú Linux grafikus driverébe. Az ezen a héten véleményezésre beküldött javítások az NVE, azaz a Neural Video Engine alapszintű támogatását hozzák az AMDGPU kerneldriverbe. A javításokról a Phoronix számolt be december 10-én, csütörtökön, és szerinte a blokk nagy valószínűséggel az AMD következő grafikus chipgenerációjához készül, amelyet a driver GFX13 néven ismer, és várhatóan RDNA5 néven kerül piacra. Az AMD RDNA5 termékeket még nem jelentett be, és az NVE-ről sem közölt semmit nyilvánosan.

## Mit mutatnak a javítások

Az új kód a blokk két változatát kapcsolja be, az NVE 0.5-öt és az NVE 0.5.1-et. Az AMD saját leírása „multimédiás motornak” (multimedia engine) nevezi. A Phoronix szerint a támogatott kodekek a szokásos modern formátumokat fedik le. Dekódolásra az NVE a H.264 (MPEG-4 AVC), a HEVC, a JPEG, a VP9 és az AV1 formátumot kezeli, kódolásra az AV1-et, a HEVC-t és a H.264-et. Az újabb AV2 vagy H.266/VVC kodekekre ebben az első kódkörben nincs utalás.

A blokk a JPEG-kezelést és a videó-utófeldolgozást (VPP) is lefedi. A Phoronix egy „VPP_ML” elemet is észrevett a kódban, ami gépi tanulásos utófeldolgozásra utalhat, de ez nincs megerősítve. A javítások hivatkoznak az SMU15-re is, arra a rendszerfelügyeleti egységre, amely feltehetően a GFX13 hardverhez tartozik.

Az első beszámolóban a Phoronix úgy tippelt, hogy az N a „New” vagy a „Next” rövidítése. Később pontosított: „Az NVE a Neural Video Engine rövidítése” (NVE stands for the Neural Video Engine). A javítás egy AMD-s mérnöktől származik, vagyis a kódot maga az AMD küldte be.

## A VCN utódja

Az AMD a Raven Ridge és Picasso APU-k óta a Video Core Next (VCN) blokkot használja videókódolásra és dekódolásra. A VCN a régebbi UVD dekódert és VCE kódolót váltotta. A GFX13-hoz eddig nem jelentek meg VCN 6.0 javítások, ezért a Phoronix arra számít, hogy az RDNA5 chipekben az NVE veszi át a VCN szerepét. Az új név általában nagyobb változást jelez egy kisebb frissítésnél, a „Neural” szó pedig arra utal, hogy a hardvert AI-alapú és gépi tanulásos videófeldolgozásra is tervezték. Az AMD nem árulta el, mit jelent ez a gyakorlatban, például a felskálázásnál, a zajszűrésnél vagy a kódolási minőségnél.

Az NVE-munka az első GFX13 grafikus javítások után érkezik, amelyeket Alex Deucher, az AMD driverkarbantartója november 9-én küldött be. Az a nyolc javításból álló sorozat több mint 12 600 sor kódot adott a GFX 13.0.1 és 13.0.4 változatokhoz. Az AMD ugyanehhez a generációhoz a kijelzővezérlő oldalon Display Core Next 6 (DCN6) javításokat is beküldött már.

## Mikor kerül be

Az NVE-javítások most a levelezőlistán várnak véleményezésre. A Linux 7.5-be várhatóan nem kerülnek be, legkorábban a Linux 7.6-ban jelenhetnek meg. Ez illik az AMD megszokott gyakorlatához, amely hónapokkal az új hardver megjelenése előtt juttatja be a driver-támogatást a kernelbe, hogy a Linux-disztribúciók már a megjelenéskor kezelni tudják a kártyákat.

## Mit jelent ez neked

Ha Linuxot használsz, a korai munka jó hír. Ha az AMD tartja ezt a tempót, az RDNA5 kártyák nem sokkal a megjelenés után működhetnek nyílt forráskódú driverrel és hardveres videógyorsítással. Ha videót kódolsz vagy streamelsz, az AV1-kódolás megmarad, azt viszont még nem tudni, mit tesz hozzá a „Neural” rész. Egyelőre a javítások főként azt erősítik meg, hogy az AMD áttervezett videómotort készít a következő GPU-ihoz.

Forrás: [Phoronix](https://www.phoronix.com/news/AMDGPU-Linux-Enabling-NVE), [Phoronix (GFX13 javítások)](https://www.phoronix.com/news/AMDGPU-Patches-GFX13), [TechPowerUp](https://www.techpowerup.com/354637/amds-rdna-5-inches-closer-as-gfx13-support-lands-in-linux-driver-patches)
