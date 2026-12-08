---
title: "NVForever moves Fallout: New Vegas to a 64-bit engine"
description: "A team of modders spent months on the port and has released a new version."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Two case modders building a custom PC at a show"
coverCredit: "Photo: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-news, gaming, modding]
date: 2026-12-07 15:15
---

NVForever, a fan-made replacement engine for Fallout: New Vegas, has reached version 0.9.2. The project rebuilds the game's engine from scratch as a modern 64-bit program written in Rust, while players keep using the data files from their own copy of the game. DSOGaming covered the release on 7 December.

## What NVForever is

The project describes itself as "an open-source, clean-room reimplementation of the engine behind Fallout: New Vegas, built from scratch in Rust." It ships no Bethesda content. Users point it at the Data folder of their own legally bought copy, and it reads those files without changing them. According to an earlier post on RPG Codex, it contains no Bethesda, Obsidian or Gamebryo code and was written from public documentation and from observing the original game. The approach is similar to OpenMW, the open-source engine for The Elder Scrolls III: Morrowind.

The original 2010 game runs on a 32-bit engine, which limits how much memory it can use and is a common cause of crashes in heavily modded setups. A 64-bit reimplementation removes that ceiling.

## Features

NVForever already reads the game's archives, plugins, meshes, textures and animations, and streams the Mojave wasteland with physics, AI, combat, dialogue, quests and scripting. It supports classic V.A.T.S. as well as a "Mark and Fire" mode. Graphics options include FSR 3.1, DLSS, HDR and volumetric clouds. Version 0.9.0 added co-op for up to six players and split screen. There is also a photo mode and experimental conversion of saves from the original game. The launcher includes a mod manager, Mod Organizer 2 support and the popular Stewie's Tweaks.

Some things are still missing. Full support for the NVSE script extender, which many large mods need, is not there yet, and power attacks and mines are not yet in V.A.T.S.

## Requirements

Players need Fallout: New Vegas version 1.4.0.525 with all DLC. Only the Steam version has been tested. The engine runs on 64-bit Windows 10 and 11 and on 64-bit Linux, including the Steam Deck. Apple Silicon Macs and Android have experimental support but no official downloads. A graphics card with Vulkan or DirectX 12 is required, and the engine needs about 10 GB of disk space beyond the game. FSR requires Vulkan, and DLSS requires Windows and an Nvidia RTX card.

NVForever is released under the GPL-3.0-or-later licence. It is maintained by the GitHub account LootJunkieAzza, built in spare time with help from outside contributors. The launcher installs updates and keeps the previous version for rollback.

See the [NVForever website](https://nv-forever.com/) and the [GitHub releases](https://github.com/LootJunkieAzza/NVForever/releases).

Source: [DSOGaming](https://www.dsogaming.com/mods/nvforever-brings-fallout-new-vegas-to-a-64-bit-engine/), 7 December 2026
