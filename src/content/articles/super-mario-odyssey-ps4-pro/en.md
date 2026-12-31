---
title: "Unofficial Super Mario Odyssey port averages 59.8 fps on a modded PS4 Pro"
description: "A fan project translates the Switch game for Sony's console without an emulator. The speed figure comes from the developer's own 47-minute session."
cover: "/images/library/lib-gaming-switch-2/cover.webp"
coverAlt: "Nintendo Switch 2 console"
coverCredit: "Photo: Kyu3a / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_-_1.jpg"
tags: [it-news, gaming, modding]
date: 2026-12-31 07:19
image: /articles/super-mario-odyssey-ps4-pro/share.jpg
---

An unofficial fan port of Super Mario Odyssey now runs at close to 60 frames per second on a modified PlayStation 4 Pro. The developer, known as ShiroKlein and iHaiDeeZ, published version 0.08 on December 29, 2026. Notebookcheck reported on it a day later.

The figure comes from the developer's own log. In a 47-minute session the game averaged 59.8 fps, and it fell below 55 fps in 31 of 2,814 seconds. No independent test has been reported. The project has no connection to Nintendo or Sony, and it offers no finished game to download.

## How a Switch game gets onto a PS4

The project's description says there is no emulator. An emulator would imitate the Switch while the game runs. Here, the game's program code for the Switch's ARM processor is translated into C on a PC in advance. It is then compiled for the Jaguar cores in the PS4.

Graphics commands written for the Switch are replayed through Vulkan and RADV, an open-source driver for AMD graphics chips known from Linux. Shaders, the small programs that calculate light and materials, are also prepared in advance on the PC.

The game renders at 1600x900 or 1280x720 and is scaled up to 1080p, optionally with AMD's FSR 1. Frame generation, which inserts calculated extra frames, is experimental and switched off by default.

## What does not work

Vibration, amiibo figures and online features are missing. Other points are open:

- **One console.** The port has been tested only on a single PS4 Pro in Boost Mode. The original PS4 is untested and is expected to be slower in busy scenes.
- **Metro Kingdom.** This city level is the heaviest part of the game. Older versions reached about 45 fps there, and the improvement in the new version has been measured only on a PC.
- **Stability.** The developer lists 12 logged sessions without a crash since version 0.04, about four hours in total. That is a short test for a long game.
- **Two players.** The mode exists but has not been tried on the console.

## Source code only

The repository contains source code and none of Nintendo's program code, graphics or keys. Anyone who wants to use it must own the game, provide their own copy and build the package on a PC. The console also has to be modified so that it runs programs Sony has not approved.

Notebookcheck points out that "takedowns are possible." That happened in December to a different project, when Take-Two had an [unofficial PC version of GTA VI](/articles/take-two-gta-6-pc-port-takedown/) removed from GitHub. The unofficial [PC port of Super Mario Galaxy 2](/articles/super-mario-galaxy-2-pc-port/) belongs to the same wave of projects that translate console games instead of emulating them.

## What it means for you

For most players this is a technical demonstration. The Switch version remains the simple and legal way to play Super Mario Odyssey. Be careful with files from unknown sources that promise a ready-made version, because the project itself does not publish one. The work is most interesting for developers, as it shows how far translating code in advance can go on a console from 2016.

Source: [Notebookcheck](https://www.notebookcheck.net/Super-Mario-Odyssey-hits-59-8-fps-on-a-modded-PS4-Pro.1492133.0.html)
