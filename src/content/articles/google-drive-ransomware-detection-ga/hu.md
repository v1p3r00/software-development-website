---
title: "Mindenkinek elérhető a Google Drive zsarolóvírus-észlelése"
description: "A Google szerint az újabb modell tizennégyszer több fertőzést talál."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, zsarolóvírus, felhő]
date: 2026-03-31 11:45
---

A Google általánosan elérhetővé tette a zsarolóvírus-észlelést és a fájlvisszaállítást a Google Drive-ban. A két funkció, amely 2025 szeptemberében került bétába, arra szolgál, hogy észlelje a zsarolóvírust, miközben az titkosítja a fájlokat egy számítógépen, majd lehetővé tegye a felhasználóknak a fájlok visszaállítását. A Help Net Security 2026. március 31-én számolt be az általános kiadásról.

## Hogyan működik az észlelés

Az észlelés a Drive for desktop alkalmazásban fut, amely a számítógép és a Google Drive között szinkronizálja a fájlokat. Bekapcsolt állapotban a fájlokat a felhőbe szinkronizálás közben ellenőrzi. Ha a rendszer zsarolóvírus által titkosított fájlokat ismer fel, automatikusan szünetelteti a szinkronizálást, így a sérült változatok nem írják felül a felhőben lévő jó példányokat. A cél, hogy a felhasználók figyelmeztetést kapjanak, mielőtt minden fájljuk érintett lenne.

A felhasználók a Drive-ban és e-mailben kapnak értesítést. A rendszergazdák a Google Admin konzol Biztonsági központjában és e-mailben kapnak riasztást.

A Google szerint az általánosan elérhető változat a legújabb MI-modelljét használja, és többféle zsarolóvírus-titkosítást ismer fel, gyorsabban, mint a béta idején. A Google közleménye szerint a legújabb modell tizennégyszer több fertőzést észlel, így szélesebb védelmet nyújt.

## A fájlok visszaszerzése

Ha zsarolóvírus titkosította a fájlokat egy számítógépen, a felhasználók a Drive-ból visszaállíthatják a korábbi, titkosítatlan változatokat. A Drive megmutatja, mikor kezdődött a gyanús tevékenység, és végigvezeti a felhasználót a helyreállításon. A felhasználók és a rendszergazdák egyszerre sok fájlt állíthatnak vissza egy korábbi állapotra. A visszaállítás az elmúlt 25 napban módosított fájlokra vonatkozik a Saját meghajtón, a Velem megosztott mappában, valamint a belső és külső megosztott meghajtókon.

## Beállítások szervezeteknek

Mindkét funkció alapból be van kapcsolva a szervezeteknél. A rendszergazdák az Admin konzolban szervezeti egységenként kapcsolhatják be vagy ki őket, így az, hogy egy felhasználó látja-e őket, a cég beállításaitól függ. A Help Net Security által átnézett anyagban a Google nem sorolt fel konkrét Workspace-kiadásokat vagy árakat.

## Miért fontos

A zsarolóvírus továbbra is az egyik legnagyobb kárt okozó fenyegetés a cégek számára, és a felhős szinkronizálás tovább is terjesztheti a kárt: a laptopon titkosított fájlok a felhőbe másolódnak, és felülírják a tiszta változatokat. Ha a szinkronizálás a titkosítás első jelére leáll, és tömeges visszaállítás érhető el, a Drive helyreállítási eszközzé válik. Nem helyettesíti a biztonsági mentéseket és a végponti védelmet.
Erről írt még: [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/03/ransomware-detection-and-file-restoration-for-Google-Drive-now-generally-available.html)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/google-drive-ransomware-detection-and-file-restoration/), 2026. március 31.
