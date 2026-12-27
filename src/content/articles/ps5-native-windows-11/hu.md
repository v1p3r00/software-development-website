---
title: "PSWloader: közvetlenül a feltört PS5-re telepíthető a Windows 11, működő grafikus driverrel"
description: "Az ingyenes eszköz 1.4-es verziója a PS5 Pro teljes GPU-ját kezeli. Csak jailbreakelt konzolon működik, és a csalásvédelemmel ellátott játékok többsége nem indul el."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Fekete vezeték nélküli játékvezérlő"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-hírek, hardware, playstation, windows]
date: 2026-12-27 07:37
image: /articles/ps5-native-windows-11/share-hu.jpg
---

A PSWloader nevű ingyenes eszközzel emuláció nélkül, közvetlenül a PlayStation 5-re telepíthető a Windows 11. Csak olyan konzolon működik, amelyet már jailbreakeltek, vagyis eltávolították róla a Sony szoftveres korlátozásait. A december 23-án megjelent 1.4-es verzió teljesen támogatja a PS5 Pro grafikus chipjét is, írja a Notebookcheck.

Az eszközt egy mr-Native néven ismert fejlesztő készítette, és a GitHubon tette közzé.

## Hogyan lesz a konzolból PC

A PSWloader saját UEFI-t tölt be, ez a számítógép elindításáért felelős alapszoftver. Innen a szokásos Windows-rendszerindító veszi át az irányítást. A Windows normál ISO-fájlból települ, a Secure Boot és a TPM 2.0 pedig bekapcsolva maradhat.

A Notebookcheck szerint a hardver nagy része működik:

- mind a 8 processzormag, 16 szállal
- grafikus gyorsítás DirectX 12 Ultimate, DirectX 11, Vulkan és OpenGL 4.6 támogatással
- HDMI-hang, Ethernet, wifi, Bluetooth és USB
- a DualSense kontroller, vezeték nélkül is

A grafikát egyedi drivercsomag kezeli. Az 1.4-es verzió a PS5 Pro GPU-jának mind a 60 számolóegységét használja, automatikusan szinkronban tartja a kontroller párosítását, és javít a képkimeneten.

## Mi kell hozzá

PS5-ön a 10.00 és 13.60 közötti, PS5 Prón a 11.00 és 13.60 közötti rendszerverziók támogatottak. Kell egy legalább 16 GB-os pendrive és egy SSD a Windowsnak. A belső M.2 foglalatban lévő meghajtón nem fér meg egyszerre a Windows és a PS5-játékok tárhelye.

A Windows kiadása is számít. Windows 11 Pro, Enterprise vagy Education szükséges, mert a Home nem tölti be az egyedi aláírású drivereket.

## Sok online játék nem indul el

Az Easy Anti-Cheat, a BattlEye és a Vanguard csalásvédelmét használó játékok többsége elutasítja ezeket a drivereket. A fejlesztő ezzel szeretne legközelebb foglalkozni, de a siker nem biztos. A Notebookcheck inkább egyjátékos címekhez ajánlja a megoldást.

A jailbreak emellett sérti a Sony felhasználási feltételeit, és a garancia elvesztésével járhat.

## Mit jelent ez neked

Ha játékra és filmnézésre használod a PS5-ödet, ne nyúlj hozzá. Egy jól működő gépnél a jailbreak fölösleges kockázat, a Windowst pedig egy hagyományos PC-n hivatalos driverekkel és támogatással kapod.

A projekt azoknak lehet érdekes, akiknek már van jailbreakelt konzoljuk, és hiba esetén helyre is tudják állítani. Nekik is külön SSD-t érdemes használniuk. A driverek hobbifejlesztés eredményei, nem az AMD, a Sony vagy a Microsoft adta ki őket.

Használt PS5-öt se vegyél csak emiatt anélkül, hogy megnéznéd a rendszerverzióját. A támogatottnál újabb szoftverrel az eszköz nem működik. Ha egy kis PC-vel hasonlítod össze, számold bele az SSD és a Windows Pro árát is.

Forrás: [Notebookcheck](https://www.notebookcheck.net/PS5-turned-into-Windows-PC-with-AMD-GPU-game-drivers-and-DualSense-support.1488010.0.html)
