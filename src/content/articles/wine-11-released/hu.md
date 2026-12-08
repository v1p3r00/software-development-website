---
title: "NTSync támogatást és teljes WoW64-et hoz a Wine 11.0"
description: "A Wayland-integráció is bővül."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, Wine, játékok]
date: 2026-01-13 18:45
---

Megjelent a Wine 11.0. Az OMG! Ubuntu 2026. január 13-án azt írta, hogy a Windows-játékokat és -alkalmazásokat Linuxon és macOS-en futtató nyílt forráskódú kompatibilitási réteg új, évente megjelenő stabil változata a Wine 10.x fejlesztői sorozat több ezer módosítását foglalja össze, köztük több száz játékspecifikus javítást.

## NTSYNC-támogatás

A Wine mostantól használhatja az ntsync kernelmodult Linux 6.14-en és újabb kerneleken. Ez a Windows NT szinkronizációs primitívjeit emulálja a kernelben, ami főként a többszálú alkalmazásoknak és játékoknak segít. Egyes disztribúciók alapértelmezés szerint nem töltik be a modult, ilyenkor a `sudo modprobe ntsync` paranccsal tölthető be.

## Kész a WoW64

A Wine 9.0-ban bevezetett új WoW64 mód, amely 32 bites Windows-programokat futtat 32 bites Linux-könyvtárak nélkül, mostantól teljesen támogatott, és egyenértékű a régi móddal. OpenGL memórialeképezést, SCSI-átengedést, 16 bites alkalmazástámogatást és 32 bites prefixeket kap. A külön wine64 bináris megszűnt, helyette egyetlen wine betöltő van.

## Wayland és grafika

A Wayland-meghajtó mindkét irányú vágólap-támogatást, Wayland-alkalmazásokból Wine-alkalmazásokba történő fogd és vidd műveletet, valamint kompozitor oldali skálázást kap, amikor egy program megváltoztatja a megjelenítési módot.

Grafikában a Wine 11 kizárólagos teljes képernyős módot és jobb Direct3D teljes képernyős kezelést hoz. X11 alatt az EGL lesz az OpenGL alapértelmezett háttere a GLX helyett. Támogatja a Vulkan 1.4 API-kat, és a Direct3D 11 videós API-kon keresztül a Vulkan Video segítségével H.264 hardveres dekódolás is elérhető.

## Egyéb változások

- jobb erővisszacsatolás versenykormányokhoz és botkormányokhoz
- jobb SoundFont (SF2) támogatás
- új timeout és kezdetleges runas parancssori eszköz
- új Bluetooth-meghajtó Bluetooth Low Energy szolgáltatásokkal
- Mono 10.4.0 és Unicode 17.0.0
- 4K-s memórialapok szimulálása ARM64-en

A kiadásban megnevezett javítások többek között a Nioh 2 Complete Editiont, a StarCraft 2-t, a The Witcher 2-t, a Call of Duty: Black Ops II-t, a Final Fantasy XI-t és a Battle.netet érintik. A szálprioritás változásai miatt Linuxon és macOS-en szükség lehet a rendszer nice-korlátjának módosítására.

## Hogyan szerezhető be

A forráskód a Wine projekt GitLabján érhető el, a nagyobb Linux-disztribúciókhoz hivatalos bináris csomagok is vannak. A Wine saját tárolót tart fenn az Ubuntu 22.04 LTS-hez és újabbakhoz, bár a csomagok megérkezése eltarthat egy ideig. A Valve Protonja, amellyel Windows-játékok futnak Steamen, a Wine-ra épül.
Erről írt még: https://www.winehq.org/news/2026011301

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/wine-11-0-released), 2026. január 13.
