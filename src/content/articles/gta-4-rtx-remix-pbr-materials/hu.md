---
title: "Automatikus PBR anyagokat kapott a GTA 4 RTX Remix mod"
description: "Az xoxor4d kiegészítője minden textúrára alkalmazza őket."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, játékok, modding]
date: 2026-01-27 15:45
---

A Grand Theft Auto IV rajongói RTX Remix változata, amely teljes útvonalkövetést (path tracing) ad a 2008-as játékhoz, mostantól minden textúrájához fizikai alapú anyagokat kapott. A DSOGaming 2026. január 27-én arról írt, hogy a kiegészítőt egy nappal korábban adta ki xoxor4d, a projekt mögött álló modder.

## Mit változtatnak a PBR-anyagok

A fizikai alapú renderelés (PBR) anyagai leírják, hogyan reagál egy felület a fényre: mennyire érdes vagy fényes, és hogyan befolyásolják a felület egyenetlenségei a tükröződést. Az útvonalkövetés, amely a fény jelenetbeli pattogását szimulálja, akkor a leghihetőbb, ha a felületeknek vannak ilyen adataik. A GTA IV eredeti textúrái egy 2008-as DirectX 9 megjelenítőhöz készültek, és nincsenek ilyen adataik, így az utak, falak és autók laposnak tűnhetnek a valósághű megvilágításban.

## Hogyan készültek

A DSOGaming szerint xoxor4d az RTX Remix futtatókörnyezet egy speciális változatával mentette ki a játék textúráit futás közben. Egy kompatibilitási mod a remixApi felületen keresztül textúránkénti adatokat adott át. Ebből a modder textúracsoportokat állított össze, és egy USD-fájlt, az RTX Remix által használt jelenetformátumot hozott létre a változtatásokkal. A régi DirectX 9-es normáltérképeket átalakította a Remixhez, a fényességtérképeket pedig Python-szkriptekkel érdességtérképekké alakította.

Az eredmény egy automatikus anyagkészlet, amely a játék minden textúráját lefedi, nem pedig néhány kiválasztott elem kézzel készített felújítása. A telepítéshez a z_gta4rtx_autopbr mappát kell a telepítés rtx-remix\mods mappájába tenni. A DSOGaming cikkének képernyőképeit a ResetEra fórum gabdeg nevű felhasználója készítette.

## Friss frissítések

A PBR-kiegészítő a mod egy héttel korábban megjelent 1.1.8-as frissítését követi. Ez bekapcsolta a Remix horizontalapú ködét, és a kamera ködéhez igazítva megemelte a horizont magasságát. Javította a játékbeli telefon képernyőjének elkenődését is, és csökkentette, mennyire befolyásolja a látószög a telefon méretét.

Az RTX Remix az Nvidia eszközkészlete, amellyel régebbi DirectX 8 és 9 alapú játékokhoz lehet útvonalkövetést és új elemeket adni. Ezzel készült többek között a Half-Life 2, a Portal és a Morrowind egy-egy változata is.

Forrás: [DSOGaming](https://www.dsogaming.com/mods/gta-4-rtx-remix-looks-spectacular-with-new-pbr-materials/), 2026. január 27.
