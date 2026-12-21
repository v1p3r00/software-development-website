---
title: "Mesen3D emulator aims to play SNES games in 3D, starting with parts of Chrono Trigger"
description: "An early fork of the Mesen emulator swaps SNES sprites and backgrounds for 3D models through per-game graphics packs. The first demo covers four Chrono Trigger scenes."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Classic 16-bit video game console with controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-news, gaming, modding, emulation]
date: 2026-12-21 07:07
image: /articles/mesen3d-snes-games-in-3d/share.jpg
---

A new open-source project called Mesen3D wants to let players run their Super Nintendo games with full 3D graphics. The emulator, published on GitHub by a developer using the name BurguerJohn, runs standard SNES cartridge images and replaces supported scenes with 3D models. DSOGaming reported on the project on December 20. For now there is a single demo, which covers four locations from Square's 1995 role-playing game Chrono Trigger.

## A fork of Mesen with graphics packs

According to the project's README, Mesen3D is a Windows x64 fork of the Mesen emulator. It builds on SourMesen's Mesen2 and on a local fork of MesenCE. The emulator itself runs the game as usual, while a graphics pack draws the scenes it supports.

Each pack is tied to one specific release of a game. Mesen3D identifies the player's cartridge file by its SHA-256 digest and loads the matching pack. Cartridges without a pack run with the normal SNES graphics. A pack contains the assets, source files, generators, documentation and tests for one game revision.

DSOGaming points out that this is a different approach from 3dSen, an emulator that turns NES games into 3D with a universal voxel method. Mesen3D needs a separate, hand-built pack for every game, which takes more work but allows dedicated 3D models for characters and backgrounds.

## The Chrono Trigger demo

The only pack included so far is for the US version of Chrono Trigger. It covers Crono's house, Leene Square, the bell and Gato's arena. Other parts of the game fall back to the original SNES graphics.

Players can switch between the 3D pack and the original visuals with the 1 and 2 keys, or with Ctrl+H. Ctrl+0 resets the camera, Ctrl+G hands control back to the player during a replay and Esc skips the current cutscene.

## Requirements and status

Mesen3D runs on Windows 10 or 11 x64 with Direct3D 11. The release bundles Python and .NET, and the executable is unsigned. Players must supply their own uncompressed .sfc or .smc ROM files, since the download contains no games. Building from source requires Python 3.9 or newer, the .NET 8 SDK and Visual Studio 2022 with the C++ tools. The project is licensed under the GPL 3.0 and calls itself unofficial.

This is the first version, and the project is at an early stage. DSOGaming calls the idea too ambitious and notes that the author does not know if it can be completed. The repository shows no roadmap. It does include a contributing guide that explains how to add a new game, so other modders could build packs of their own.

## What it means for you

If you own Chrono Trigger and have a Windows PC, you can try the four 3D scenes today and switch back and forth with the original graphics to compare. Do not expect a full 3D version of any game yet. The real test will be whether other developers start building packs, since each game needs its own set of models and the work is large for a single person.

Source: [DSOGaming](https://www.dsogaming.com/news/mesen3d-aims-to-let-you-play-your-favourite-snes-games-in-full-3d/), [Mesen3D on GitHub](https://github.com/BurguerJohn/Mesen3D)
