---
title: "Bármely modern GPU-ra többképkockás generálást ígér a Liquid Frames"
description: "A Liquid Frames nevű ReShade-kiegészítő NVIDIA, AMD és Intel kártyákon is képkockagenerálást hozna. Van Crysis-demó, megjelenési dátum nincs."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, játékok, grafika]
date: 2026-12-17 07:06
image: /articles/liquid-frames-multi-frame-generation/share-hu.jpg
---

Egy Liquid Frames nevű új eszköz minden modern NVIDIA, AMD és Intel videokártyára elhozná a többképkockás generálást (multi frame generation). A projekt a népszerű utófeldolgozó injektor, a ReShade kiegészítőjeként fut, a fejlesztője pedig a Crysis Remastered segítségével mutatta be az első játékmenet-demót. Megjelenési dátum még nincs. A DSOGaming hétfőn, december 14-én azt írta, egyelőre semmilyen várható időpont nem ismert.

A GameGPU szerint a fejlesztő a LumeniteFX álnevet használja. A projekt aktív fejlesztés alatt áll, a korai buildekre a fejlesztő oldalán lehet előre jelentkezni.

## Mit csinál a Liquid Frames

A képkockagenerálás a játék által kirajzolt képek közé extra képkockákat illeszt, így a mozgás simábbnak tűnik. Az NVIDIA DLSS Frame Generation és az AMD FSR Frame Generation ezt a támogatott játékokon belül végzi. A Lossless Scalinghez hasonló eszközök szinte bármilyen játékra ráhúzzák ugyanezt, némi képminőség árán.

A Liquid Frames ez utóbbi utat járja, de a ReShade-en keresztül kapcsolódik a játékhoz. A DSOGaming szerint a DirectX 10, 11 vagy 12, Vulkan vagy OpenGL alapú 64 bites játékokat támogatja. Windows 11 és add-on támogatással rendelkező ReShade 6.8.0 kell hozzá. A GameGPU szerint a telepítés annyi, hogy a kiadott fájlokat a játék futtatható állományának mappájába kell másolni.

Három üzemmódja van:

- A Fixed és Fractional módok meghatározott képkockaszám-növelést állítanak be.
- Az Adaptive mód egy választott célérték közelében igyekszik tartani a képkockasebességet.

Támogatja a fix frissítésű kijelzőket egy külön simító móddal, valamint a VRR, HDR, G-Sync és FreeSync megoldásokat. VRR kijelzőn kitanulja a panel valódi frissítési határát, és ahhoz igazítja az időzítést. A GameGPU szerint pufferelés, képkocka-ütemezés és alap fps-korlátozó is van benne, a generált képkockákra pedig más ReShade shaderek is ráhúzhatók. A készítő akár hatszoros skálázást ígér minimális GPU-terheléssel.

## A Crysis Remastered demó

A videó Crysis Remastered játékmenetet mutat 3840x2160-as felbontásban, magas beállításokkal, SMAA 1TX élsimítással és Quality módú DLSS-sel, sugárkövetés nélkül. A GameGPU szerint a Liquid Frames három helyzetben nagyjából megduplázta a képkockasebességet: 25-ről 50-re, 30-ról 60-ra és 60-ról 120 fps-re. A videokártya típusát nem nevezték meg.

A csapat saját mérései szerint a Liquid Frames jelentősen gyorsabb a Lossless Scalingnél, és jobb képminőséget céloz. A GameGPU egy gyakorlati előnyt is kiemel: a Lossless Scalinggel szemben a játékot nem kell keret nélküli ablakos módba kapcsolni. Ezek a fejlesztő állításai, független teszt még nem igazolta őket.

## Óvatos várakozás

A DSOGaming szerzője, John Papadopoulos korábban több hasonló eszközt is tesztelt. 2025-ben úgy találta, hogy a Lossless Scaling LSFG 3.0 gyengébb a DLSS 3 képkockagenerálásnál. Az NVIDIA Smooth Motion szerinte jobb volt az AMD AFMF-nél, és kevesebb hibát mutatott a Lossless Scalingnél, de mindegyik elmaradt a játékba épített hivatalos megoldásoktól. A Liquid Frames megjelenésekor újra összehasonlítja őket.

A képkockagenerálás a bemeneti késleltetésen sem javít. Egy 25 fps-sel futó játék simábbnak látszhat, de ugyanúgy reagál, mint 25 fps-en.

## Mit jelent ez neked

Ha a videokártyád nem támogat hivatalos többképkockás generálást, a Liquid Frames a Lossless Scaling alternatívája lehet. Az árát még nem jelentették be. Amíg nincs nyilvános build, nincs mit telepíteni. Számolj azzal, hogy Windows 11 és add-on támogatású ReShade kell hozzá, és a csalásvédelemmel ellátott játékok nem feltétlenül fogadják el a ReShade-kiegészítőket.

Forrás: [DSOGaming](https://www.dsogaming.com/news/liquid-frames-will-bring-multi-frame-gen-to-all-nvidia-amd-and-intel-gpus-promises-to-be-better-than-lowssless-scaling/), [GameGPU](https://en.gamegpu.com/news/igry/testirovanie-liquid-frames-v-crysis-remastered-prodemonstrirovalo-rost-s-25-do-50-fps)
