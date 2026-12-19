---
title: "Az X-Ray DXR mod natív DirectX 12-es path tracinget hoz az eredeti S.T.A.L.K.E.R.: Shadow of Chernobylba"
description: "A zxcchel nevű modder X-Ray DXR bétája path tracinges fényeket, DLSS Ray Reconstructiont és 3D esőt ad a 2007-es lövöldözőshöz. Egyelőre csak Nvidia RTX-en fut."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gamer PC monitorral, billentyűzettel és hangszórókkal"
coverCredit: "Fotó: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-hírek, modding, gaming, ray-tracing]
date: 2026-12-19 07:26
image: /articles/stalker-soc-path-tracing-mod/share-hu.jpg
---

Egy zxcchel néven ismert modder kiadta az X-Ray DXR nevű modot, amely natív DirectX 12-es path tracinget ad a S.T.A.L.K.E.R.: Shadow of Chernobylhoz, a GSC Game World 2007-es, a csernobili tiltott zónában játszódó lövöldözős játékához. A megjelenésről a DSOGaming 2026. december 17-én számolt be. A mod nyilvános béta, a GitHubon érhető el, és egyelőre csak Nvidia GeForce RTX videokártyákon fut.

https://youtu.be/MMM-pcXoT9I

## Mit változtat a mod

A path tracing azt szimulálja, hogyan halad és verődik vissza a fény egy jelenetben, ahelyett hogy a játék eredeti, régebbi technikáival közelítené. Az X-Ray DXR-ben ez path tracinggel számolt lágy árnyékokat, a sötét sarkokat visszavert fénnyel megvilágító, többszörös visszaverődésű globális megvilágítást, valamint tiszta tükröződéseket jelent üvegen és vízen.

A modder a hangulatot és az időjárást is átdolgozta. A mod 3D-s volumetrikus fényeket és ködöt hoz, így a napsugarak, zseblámpák, tábortüzek és játékbeli események fizikailag hitelesebben világítják meg a világot. Az eső mostantól 3D-ben jelenik meg, reagál a szélre, és fodrokat vet a pocsolyákban. További újdonság a HDR bloom, a szemadaptáció, a mélységélesség és a 3D-s lövedéknyomok.

A tiszta kép és a játszható képfrissítés érdekében a mod az Nvidia DLSS Ray Reconstruction technológiáját használja, amely a kézzel hangolt zajszűrők helyett MI-modellt alkalmaz, valamint SHARC sugárzási gyorsítótárat. Az Insert billentyűvel megnyitható élő vezérlőpanelen játék közben lehet presetet, DLSS-módot, fényeket és ködöt állítani. A csomag egy előre hangolt presetet is tartalmaz. A Home billentyű egy teljesítménymérő réteget kapcsol be és ki.

## Követelmények

A projekt GitHub-oldala szerint az X-Ray DXR-hez a következők kellenek:

- 64 bites Windows 10 vagy 11, 2004-es vagy újabb verzió
- Nvidia GeForce RTX 20-as, 30-as, 40-es vagy 50-es sorozatú kártya friss illesztőprogrammal
- A Shadow of Chernobyl tiszta, 1.0006-os verziója Steamről, GOG-ról vagy az eredeti kiadásból
- A Microsoft Visual C++ 2015-2022 x64 újraterjeszthető csomag

Viszonyítási alapként a fejlesztő 65-85 képkocka/másodpercet ad meg 1080p-ben egy 10 GB-os RTX 3080-on, 720p-ről történő DLSS-felskálázással. A DSOGaming szerint a mod csúcskategóriás GPU-kat céloz.

A telepítéshez ki kell csomagolni a béta archívumot a játék mappájába, majd a bin_x64 mappában lévő 64 bites motorfájlt kell indítani, Enhanced Full Dynamic Lighting renderelőre állítva.

## A béta korlátai

A GitHub-oldal ismert hibákat is felsorol: alkalmanként hibás részecskemegjelenítés és szellemkép, furcsa ködviselkedés egyes átmeneteknél vagy kameraszögeknél, valamint zajos tükröződés a szereplők védőruháinak sisakrostélyán.

A mod az OGSR-Engine-re épül, amely a játék X-Ray motorjának közösségi változata. A motoron végzett módosítások nyílt forráskódúak a tárolóban, maga a renderelő és a lefordított shaderek viszont egyelőre csak bináris formában érhetők el, a forráskódot később ígérik. Az Nvidia DLSS-könyvtára az Nvidia saját licence alatt kerül terjesztésre.

## Mi várható

A modder AMD és Intel GPU-k támogatását is tervezi, beleértve az FSR-t és az XeSS-t a felskálázáshoz és a zajszűréshez. Tervben van a renderelő átültetése az xray-monolith motorra is, ami a S.T.A.L.K.E.R. Anomaly és a GAMMA modcsomag játékosai számára is elérhetővé tenné.

## Mit jelent ez neked

Ha megvan az eredeti Shadow of Chernobyl és van Nvidia RTX kártyád, már most kipróbálhatod a modot, lehetőleg a játék egy külön, tiszta példányán, mivel béta. Az AMD vagy Intel hardverrel játszóknak egy későbbi frissítésre kell várniuk. Az Anomaly és a GAMMA rajongóinak a tervezett átültetést érdemes figyelniük.

Forrás: [DSOGaming](https://www.dsogaming.com/mods/s-t-a-l-k-e-r-shadow-of-chernobyl-mod-adds-path-tracing/), [GitHub: X-Ray DXR](https://github.com/zxcchel/X-Ray-DXR)
