---
title: "WebGPU és OpenXR a GPU API-ban, letterbox a Waylandon: itt az SDL 3.6 bétája"
description: "Az SDL 3.5.2, az SDL 3.6 előzetese WebGPU- és OpenXR-támogatást, rendszerértesítéseket, új kontrollereket és Wayland-változásokat hoz a linuxos játékokhoz."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Profi játékvezérlő elölről"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-hírek, linux, gaming, programozás]
date: 2026-12-21 07:16
image: /articles/sdl-3-6-beta/share-hu.jpg
---

Szombaton, december 19-én kiadták az SDL 3.5.2-t, a Simple DirectMedia Layer könyvtár új változatát. A kiadás az érkező SDL 3.6 bétaelőzetese, és új GPU-funkciókat, rendszerértesítési API-t, több kontroller támogatását, valamint számos változást hoz a Wayland alatt futó linuxos asztalokra. A Phoronix még aznap beszámolt róla.

Az SDL platformfüggetlen könyvtár, amely egységes felületet ad a játékoknak és más alkalmazásoknak a grafikához, a bemenethez, a hanghoz és az ablakkezeléshez Windowson, macOS-en, Linuxon, mobilrendszereken és konzolokon. A linuxos játék szempontjából kulcsfontosságú, mert a Steam Runtime és sok platformfüggetlen játék is erre épül. A GitHubon előzetes kiadásként, `preview-3.5.2` címkével jelent meg.

## GPU és megjelenítés

A legnagyobb újdonságok az SDL GPU API-jában vannak. A kiadási megjegyzések szerint WebGPU-támogatást kap, külön függvényekkel a WebGPU-felületek létrehozására és megszüntetésére, továbbá OpenXR-támogatást a virtuális és vegyes valósághoz, munkamenet- és swapchain-függvényekkel. A régi OpenVR videomeghajtót eltávolították.

A GPU API emellett takarási és időbélyeg-lekérdezéseket, a vertex- és fragmentshaderekből történő tárolóírást, GPU-pufferek és textúrák közötti másolófüggvényeket, valamint 10 bites vertexelem-formátumot kap. A 2D-s megjelenítő már BMP, PNG és JPEG fájlból is tölt be textúrát, több YUV-textúraformátumot ismer, és HDR-tartalékot kezelő beállításokat kap. A Metal-integrációhoz mintegy 13, a Vulkanhoz 8 új tulajdonság érkezik.

## Asztal, bemenet és új platformok

Az SDL 3.6 rendszerértesítési API-t, több fejlesztést a tálcaikonokhoz, egérátengedést az ablakokhoz és 14 új rendszerkurzort hoz. A bemenetek oldalán a megjegyzések HIDAPI-támogatást említenek a GameSir kontrollerekhez, a Phoronix szerint a G7 Pro, a G7 Pro 8K és a Tarantula 8K modellekhez, valamint öt új gamepadtípust NES, SNES, N64, Wii és Sega Genesis stílusú kontrollerekhez.

Linuxon a Wayland-mód skálázási beállításának alapértéke letterboxra vált, így az alacsonyabb felbontáson futó játék megtartja a képarányát, és nem nyúlik szét a teljes képernyőre. Új Wayland-tulajdonságokkal az alkalmazások menthetik és visszaállíthatják az ablakállapotot munkamenetek között, stabil azonosítót adhatnak a főablakoknak, és egyedi szegélybehúzásokat állíthatnak be. A tartó gesztusok eseményei Waylandon és X11 alatt is megérkeznek.

Windowson a Microsoft GameInput joystick-támogatás asztali gépen alapértelmezetten be van kapcsolva, futásidőben a GameInput v4.x újraterjeszthető csomagot igényli. A raw input és a Windows Gaming Input kontrollermeghajtót eltávolították. Az új platformok között van az OpenHarmony, az OpenAtom Foundation elosztott operációsrendszer-keretrendszere, amelyet eredetileg a Huawei indított el, és az SDL felismerési függvényeket kap az Ubuntu Touch és a Google Play Games on PC számára is.

## Mit jelent ez neked

- A játékfejlesztőknek érdemes már most kipróbálniuk projektjeiket a bétával. A Windowson eltávolított meghajtók és az új Wayland-skálázási alapérték megváltoztathatja egy játék viselkedését.
- A linuxos játékosok főleg közvetve érzékelik majd a változásokat, ahogy a játékok és a Steam Runtime a következő hónapokban átállnak az SDL 3.6-ra.
- A GPU API-ba került WebGPU és OpenXR teljesebb választássá teszi az SDL-t a böngészős és VR-projektekhez, amelyek nem akarnak külön grafikus hátteret írni.

Forrás: [Phoronix](https://www.phoronix.com/news/SDL-3.6-Beta), [Az SDL kiadási megjegyzései a GitHubon](https://github.com/libsdl-org/SDL/releases/tag/preview-3.5.2)
