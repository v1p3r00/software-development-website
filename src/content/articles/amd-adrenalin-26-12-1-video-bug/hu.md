---
title: "A felhasználók szerint az AMD Adrenalin 26.12.1 elrontja a hardveresen gyorsított videólejátszást"
description: "Akadozásról és ismétlődő képkockákról számolnak be Chrome-ban, Firefoxban, Edge-ben, VLC-ben és PotPlayerben a december 16-i AMD-driver után. A 26.11.2-re visszaállás segít."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardver, amd, driverek]
date: 2026-12-19 07:12
image: /articles/amd-adrenalin-26-12-1-video-bug/share-hu.jpg
---

Az AMD legújabb Radeon grafikus drivere, az Adrenalin 26.12.1 a jelek szerint hibát vitt a hardveresen gyorsított videólejátszásba Windowson. A Redditen felhasználók erős akadozásról és hurokban ismétlődő képkockákról számolnak be, miközben a hang rendesen szól tovább, írta a Wccftech 2026. december 18-án. A hiba böngészőkben és önálló médialejátszókban is jelentkezik. Az AMD a cikk írásakor nem szerepeltette az ismert hibák között.

## Mit tapasztalnak a felhasználók

A Wccftech által idézett r/AMDHelp és r/Amd bejegyzések szerint a videó szaggatottá válik, egyes esetekben pedig néhány képkockából álló rövid részlet ismétlődik a végtelenségig. Az érintett alkalmazások között van a Google Chrome, a Mozilla Firefox, a Microsoft Edge, a VLC és a PotPlayer. Mivel ennyi programban jelentkezik, a közös tényező a driver. A hiba állítólag akkor jön elő a legkönnyebben, ha egyszerre több videó fut.

A beszámolókban csak egy kártyatípus szerepel név szerint, egy Radeon RX 7900 XTX. Nem tudni, hány más modell érintett.

Több szokásos megoldás sem segített a jelentések szerint: a shader-gyorsítótár törlése, a Windows Multiplane Overlay (MPO) beállításainak módosítása és a driver tiszta újratelepítése sem.

## Mit kellett volna javítania a drivernek

Az Adrenalin 26.12.1 december 16-án jelent meg. Az AMD kiadási jegyzetei szerint támogatást hoz a Warhammer 40,000: Dawn of War 4, a Rayman Legends Retold és a Silver Palace játékokhoz, valamint a Microsoft DirectX Compute Graph Compilerhez a Radeon RX 9070 és 9060 sorozaton, a Radeon AI PRO R9700 modelleken és a Ryzen AI MAX processzorokon.

A javítások között szerepel egy kernelmemória-szivárgás, amely Radeon RX 5000-es és újabb kártyákon alkalmazások ismételt megnyitásakor és bezárásakor jelentkezett, valamint képkockaesés teljes képernyős YouTube-lejátszásnál a Naver Whale böngészőben, bekapcsolt FreeSync mellett. Más javítások olyan játékokban szüntetnek meg összeomlásokat és driver-időtúllépéseket, mint a Crimson Desert, a Delta Force és a Cyberpunk 2077, illetve RX 7000-es kártyákon az OBS-sel való streamelés közben. Az ismert hibák listáján az Assassin's Creed Black Flag Resynced, a Sea of Thieves, az Overwatch 2 és Call of Duty-címek problémái szerepelnek, általános videólejátszási hiba viszont nem.

## Kerülőutak

A Wccftech három lehetőséget sorol fel az érintetteknek:

- Visszaállás az előző driverre, az Adrenalin 26.11.2-re. A jelenlegi verzió alapos eltávolításához a lap Wagnard Display Driver Uninstaller (DDU) programját ajánlja.
- A hardveres gyorsítás kikapcsolása az érintett böngészőkben és lejátszókban. Ilyenkor a dekódolás a processzorra kerül, ami lejátszás közben növelheti a CPU-terhelést és a fogyasztást.
- A hardveresen gyorsított GPU-ütemezés (HAGS) kikapcsolása Windows 11-ben a Gépház, Rendszer, Kijelző, Grafika, Speciális grafikus beállítások útvonalon, majd újraindítás. A Wccftech figyelmeztet, hogy ez ronthatja a képkockák egyenletességét és több képtörést okozhat az AMD FSR Frame Generation használatakor, amelyhez az AMD bekapcsolt HAGS-t javasol.

Azoknak, akiknek nincs szükségük a 26.12.1 új játéktámogatására vagy konkrét javításaira, a Wccftech szerint a visszaállás a jobb választás.

## Mi várható

A Wccftech szerint az AMD eddig nem adott ki hivatalos közleményt. A következő lépés az lesz, felkerül-e a hiba a 26.12.1 ismert problémái közé, és javítja-e egy gyorsjavítás vagy a következő rendes driver. Az érintettek az Adrenalin szoftverhez tartozó hibabejelentő eszközzel küldhetnek részleteket, így az AMD adatokat kap a hiba reprodukálásához.

## Mit jelent ez a vállalkozásodnak

Azoknak a cégeknek, amelyek Radeon alapú munkaállomásokat vagy PC-ket használnak videókonferenciára, oktatóvideókhoz vagy médiamunkára, érdemes a felügyelt gépeken visszatartani a 26.12.1-et, amíg az AMD meg nem erősíti vagy ki nem javítja a hibát. Ahol a driver már kint van, és a felhasználók akadozó videóról panaszkodnak, a 26.11.2-re visszaállás a legtisztább megoldás, mert a hardveres gyorsítás kikapcsolása növeli a CPU-terhelést, a HAGS kikapcsolása pedig más alkalmazásokra is hathat. Ez is azt mutatja, hogy az üzleti gépeken a grafikus drivereket érdemes rövid várakozás után telepíteni, nem a megjelenés napján.

Forrás: [Wccftech](https://wccftech.com/amds-latest-adrenalin-26-12-1-driver-reportedly-breaks-hardware-accelerated-video-playback-causing-stuttering-and-endless-frame-loops/), [AMD kiadási jegyzetek](https://www.amd.com/en/resources/support-articles/release-notes/RN-RAD-WIN-26-12-1.html)
