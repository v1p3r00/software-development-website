---
title: "Modder replaces Gothic 3's engine with 'Adanos', a native 64-bit DX12 engine with ray tracing and DLSS"
description: "RealBercik's free Adanos engine replaces Gothic 3's 2006 Genome engine with a DirectX 12 renderer, optional ray tracing, DLSS, FSR, XeSS, HDR10 and ultrawide support."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Two case modders building a custom PC at a show"
coverCredit: "Photo: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-news, modding, gaming]
date: 2026-12-11 07:14
image: /articles/gothic-3-adanos-engine-ray-tracing/share.jpg
---

A modder known as RealBercik has released Adanos, a new native 64-bit engine for the 2006 role-playing game Gothic 3. The project, covered by DSOGaming on Wednesday, 9 December, and earlier by the Polish site PurePC, is built on DirectX 12. It adds optional ray tracing, modern upscalers with frame generation, HDR10 and ultrawide support, while keeping the game's original systems. Adanos is free and available on GitHub, but you need your own copy of Gothic 3 to use it.

Gothic 3, developed by the German studio Piranha Bytes, is remembered for its large open world and for its technical problems. PurePC describes it as one of the best looking action RPGs of its time, but also notes its high hardware demands, poor optimization and many bugs. Fans have spent years fixing it through the Community Patch. Adanos goes much further.

## A replacement, not a wrapper

Many graphics mods for old games hook into the original renderer or wrap old graphics calls in a newer API. Adanos is different. According to DSOGaming, it "replaces the original Genome engine itself," the engine Gothic 3 shipped with in 2006. The new engine "does not need the old game DLLs or include any game assets," so it reads the data from your installed copy and runs it on new code.

The stated goal is to keep the original feel of the game while making it run well on modern PCs, with smooth play and stable frame rates.

## What's new

The new GPU-based renderer brings reworked lighting, weather, water, shadows and global illumination. Ray tracing is optional. For performance, Adanos supports the latest versions of NVIDIA DLSS, AMD FSR and Intel XeSS, with frame generation available through DLSS and FSR. There is HDR10 output and support for modern resolutions and aspect ratios, including 21:9 ultrawide monitors.

The world also feels more alive. Mills turn, banners move in the wind, and NPCs look at the player and blink. NPC pathfinding has been improved, which matters most when companions follow the player on quests.

The core gameplay is untouched. NPC daily routines, combat, magic, dialogue with lip sync, trading, crafting and quests all work as before.

Quality of life additions include quick save, quick load and autosave, plus an in-game tool to import save games from the original version. All of the original languages are supported, and you can mix audio and text languages, for example German voices with English subtitles. Basic controller support is included, though DSOGaming describes it as experimental.

## Requirements and status

According to PurePC, Adanos needs an original copy of Gothic 3 with Community Patch 1.75.14 installed, Windows 10 or 11 because of the DirectX 12 requirement, and at least 16 GB of RAM. PurePC, which reported on the files appearing on GitHub around 4 December, described the release as an alpha and noted the creator's warning that bugs may occur. A video embedded in DSOGaming's article refers to version 1.0.6.

DSOGaming called Adanos possibly the best way to play Gothic 3 in 2026.

## What it means for you

If you own Gothic 3 and gave up on it because of crashes or poor performance, Adanos is worth a look. Keep a backup of your saves and expect some rough edges, since the creator still warns about bugs. Check the GitHub page for the current version and setup steps before you start, and make sure the Community Patch is installed first.

Source: [DSOGaming](https://www.dsogaming.com/mods/gothic-3-gets-a-major-engine-overhaul-with-dx12-and-ray-tracing/), [PurePC](https://www.purepc.pl/gothic-3-adanos-engine-mod-directx-12), [GitHub](https://github.com/RealBercik/Adanos-Engine-for-Gothic-3)
