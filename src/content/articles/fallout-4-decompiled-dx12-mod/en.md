---
title: "Decompiled Fallout 4 gets a DirectX 12 renderer with ray tracing, DLSS and HDR"
description: "Modder theSchizz92 has built an early ray tracing project on the newly decompiled Fallout 4. In one comparison the frame rate rises from 69 to 125 FPS."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gaming PC with lit components behind a glass side panel"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-news, modding, gaming]
date: 2026-12-28 07:17
image: /articles/fallout-4-decompiled-dx12-mod/share.jpg
---

Fallout 4 has a new fan-made renderer that runs on DirectX 12 and adds ray tracing, NVIDIA DLSS and HDR10 output. The project is called Fallout 4 RT and comes from a modder known as theSchizz92. Wccftech wrote about it on December 27, only days after a decompilation of Bethesda's 2015 game appeared on GitHub.

## Why the decompilation matters

Decompiling means turning a finished program back into readable source code. Until now modders had to attach their changes to the game from the outside. With reconstructed code they can rebuild the executable itself, which gives access to parts of the engine that ordinary mods cannot reach.

theSchizz92 used this to add a module that takes the game's DirectX 11 drawing commands and executes them on DirectX 12. This also raises the number of objects the engine can draw before the processor becomes the limit.

## What the new renderer can do

According to the project page, it contains the following:

- ray-traced shadows from the sun and from lamps
- one bounce of indirect light, so lit surfaces brighten their surroundings
- ray-traced sun shafts
- reflections on metal, switched off by default
- DLSS Super Resolution, Ray Reconstruction and NVIDIA Reflex
- HDR10 output, plus fixes for running above 60 frames per second

The options appear as new rows in the game's own display menu. If the graphics card lacks a feature, the program is meant to fall back to a simpler mode, and without DirectX 12 it uses the original renderer.

## Read the performance figures with care

A comparison image shows 69 FPS for the original game and 125 FPS for the modified one. Wccftech describes this as roughly doubling the frame rate in the same scenes. The two pictures were not made under equal conditions, though. The original ran in native 4K. The mod used DLSS in Quality mode, which renders at 1440p and scales the picture up. Frame generation was not used.

The test computer had a GeForce RTX 5090 and a Ryzen 7 9800X3D. The project page states openly that this is the only machine it was tested on, and that the fallback modes for other hardware have not been run on such hardware.

## Not a one-click mod yet

There is no ready-made version to download. The repository contains only source code and no game files. Anyone who wants to try it needs their own legal copy of the game with the 1.10.163 executable, 64-bit Windows 10 or 11, a graphics card with DXR 1.1 support and Visual Studio 2022. DLSS and Reflex also require an NVIDIA RTX card.

Users then have to compile the module and the executable themselves. The page also warns that the first start stutters while the shaders are prepared. It adds that a person still has to check things such as the Pip-Boy, VATS and weapon scopes by hand, because the automated tests do not cover them.

The author plans to improve performance and the quality of distant objects. The project is not connected to Bethesda or its parent company ZeniMax.

## Another ray tracing project is watching

A modder called Kim2091 has been working on a separate Fallout 4 ray tracing mod based on NVIDIA's RTX Remix. According to Wccftech, Kim2091 is considering whether to switch to the new approach. Staying with RTX Remix looks more likely at the moment, but the decompiled code should help that project too, mainly with performance.

## What it means for you

If you simply want to play, wait. Builds for ordinary players and tests on mid-range cards are still missing. Version 1.10.163 is also older than the current Steam release, so check which version your other mods need before changing anything, and keep a copy of your original `Fallout4.exe` and your saves.

Sources: [Wccftech](https://wccftech.com/fallout-4-decompiled-dx12-dlss-ray-tracing-hdr10/), [Fallout 4 RT on GitHub](https://github.com/theSchizz92/Fallout4-RT)
