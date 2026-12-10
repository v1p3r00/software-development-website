---
title: "Elden Ring PC Remaster mod adds ray-traced global illumination and reflections, but only for offline play"
description: "Modder fromsoftserve's DirectX 12 mod rebuilds Elden Ring's lighting with RTGI, ray-traced reflections and shadows. Easy Anti-Cheat has to be switched off."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Two case modders building a custom PC at a show"
coverCredit: "Photo: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-news, modding, gaming]
date: 2026-12-10 07:10
---

A new mod for Elden Ring on PC overhauls the game's lighting with ray-traced global illumination, ray-traced reflections and a list of other rendering upgrades. The Elden Ring PC Remaster mod by fromsoftserve, who previously worked on a Bloodborne remaster project, was uploaded to Nexus Mods on 8 December as version 0.25. DSOGaming and TweakTown covered the release the same day.

## What the mod changes

Elden Ring already has FromSoftware's own ray tracing option, but TweakTown notes that its performance cost led most players to leave it off. fromsoftserve's mod takes a different route. It works as a standalone DirectX 12 mod that patches the game's shaders, and its page says "No ReShade, no Mod Engine, and no regulation.bin edits required."

The optional ray tracing features need a GPU with DirectX Raytracing 1.1 or newer and the game's own Ray Tracing setting turned on. They include:

- Full-resolution ray-traced ambient occlusion, replacing the game's half-resolution version, with a denoiser that takes camera motion into account to reduce ghosting.
- Ray-traced global illumination with multi-bounce indirect diffuse lighting.
- Ray-traced reflections on glossy surfaces and water.
- Ray-traced sun shadows that can be switched on and off live, with a fallback to raster shadows.

Players without ray tracing hardware still get a set of non-RT upgrades. These include a hybrid screen-space and probe-grid global illumination system, a wider-radius ambient occlusion shader that replaces the original SSAO, higher resolution local light shadows, and removal of a clamp that limited specular highlights, which should make armour and metal look sharper. Parallax occlusion mapping adds depth to brick and stone, with 33 pre-tuned surfaces and an in-game Material Studio. An in-memory patcher reduces texture pop-in and extends draw distances without touching game files, and TweakTown also lists motion-vector fixes for swaying grass, trees, enemies and NPCs.

On NVIDIA RTX cards the mod offers DLSS and DLAA, which are off by default. Settings are adjusted in a live menu opened with the Home key. TweakTown says it "works flawlessly out of the box on AMD, Intel, and NVIDIA silicon." Minimum requirements on the mod page are an AMD RX 500 series, Intel Arc or Xe, or NVIDIA GTX 10 series GPU. Neither the mod page nor the coverage gives performance figures.

## Offline only

The main restriction is online play. The mod uses custom DirectX 12 proxy DLLs, and its page warns in capital letters that it is for "OFFLINE USE ONLY". Easy Anti-Cheat has to be disabled with an offline launcher, so players cannot use the mod in co-op or PvP. Any existing ReShade or other d3d12.dll or dxgi.dll proxies need to be removed first.

The Nexus Mods page is tagged as AI assisted. The author writes that Claude handled the underlying shader editing, while the choice of effects and their implementation were their own work. The mod's permissions forbid re-uploads and conversions for other games without permission.

## What it means for you

If you play Elden Ring mostly solo on PC, this mod changes the look of the game more deeply than a ReShade preset, and it can run on a wide range of GPUs if you skip the ray tracing options. The trade-off is giving up online features while it is installed, since Easy Anti-Cheat must stay off. Version 0.25 is an early release, so expect changes, and test performance on your own hardware before committing to the RT settings, because no benchmark figures have been published.

Source: [DSOGaming](https://www.dsogaming.com/mods/elden-ring-just-got-a-pc-remaster-mod-featuring-rtgi-and-ray-traced-reflections/), [Nexus Mods](https://www.nexusmods.com/eldenring/mods/11906), [TweakTown](https://www.tweaktown.com/news/115172/elden-ring-gets-a-proper-ray-tracing-overhaul-with-a-new-community-made-graphics-mod/index.html)
