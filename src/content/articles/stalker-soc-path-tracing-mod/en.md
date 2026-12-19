---
title: "X-Ray DXR mod brings native DirectX 12 path tracing to the original S.T.A.L.K.E.R.: Shadow of Chernobyl"
description: "Modder zxcchel's X-Ray DXR public beta adds path-traced lighting, DLSS Ray Reconstruction and 3D rain to the 2007 shooter. Nvidia RTX cards only for now."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gaming PC setup with monitor, keyboard and speakers"
coverCredit: "Photo: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-news, modding, gaming, ray-tracing]
date: 2026-12-19 07:26
image: /articles/stalker-soc-path-tracing-mod/share.jpg
---

A modder known as zxcchel has released X-Ray DXR, a mod that adds native DirectX 12 path tracing to S.T.A.L.K.E.R.: Shadow of Chernobyl, GSC Game World's 2007 shooter set in the Chernobyl exclusion zone. DSOGaming reported the release on December 17, 2026. The mod is a public beta, available on GitHub, and for now it runs only on Nvidia GeForce RTX graphics cards.

https://youtu.be/MMM-pcXoT9I

## What the mod changes

Path tracing simulates how light travels and bounces through a scene, instead of approximating it with the older techniques the game shipped with. In X-Ray DXR, that means path-traced soft shadows, multi-bounce global illumination that lifts dark corners with reflected light, and clear reflections on glass and water.

The modder has also reworked atmosphere and weather. The mod adds 3D volumetric lighting and fog, so that sun rays, flashlights, campfires and in-game events light up the world in a more physical way. Rain is now rendered in 3D, reacts to wind and leaves ripples in puddles. Other additions include HDR bloom, eye adaptation, depth of field and 3D bullet trails.

To keep the image clean and the frame rate playable, the mod uses Nvidia's DLSS Ray Reconstruction, which replaces hand-tuned denoisers with an AI model, and SHARC radiance caching. A live control panel, opened with the Insert key, lets players change presets, DLSS modes, lighting and fog while playing. A tuned preset is included. The Home key toggles a performance overlay.

## Requirements

According to the project's GitHub page, X-Ray DXR needs:

- 64-bit Windows 10 or 11, version 2004 or newer
- An Nvidia GeForce RTX 20, 30, 40 or 50 series card with current drivers
- A clean install of Shadow of Chernobyl version 1.0006, from Steam, GOG or the original release
- The Microsoft Visual C++ 2015-2022 x64 redistributable

As a reference point, the developer lists 65 to 85 frames per second at 1080p on an RTX 3080 with 10 GB of memory, using DLSS upscaling from 720p. DSOGaming describes the mod as aimed at high-end GPUs.

Installation is a matter of extracting the beta archive into the game folder and launching the 64-bit engine executable in the bin_x64 folder, with the renderer set to Enhanced Full Dynamic Lighting.

## Beta caveats

The GitHub page lists known problems: occasional particle rendering glitches and ghosting, odd fog behavior in some transitions or camera angles, and noisy reflections on the visors of NPC suits.

The mod builds on OGSR-Engine, a community version of the game's X-Ray engine. The engine changes are open source in the repository, while the renderer itself and the compiled shaders are distributed only as binaries for now, with source code promised later. Nvidia's DLSS library ships under Nvidia's own licence.

## What comes next

The modder plans to add support for AMD and Intel GPUs, including FSR and XeSS for upscaling and denoising. There are also plans to port the renderer to the xray-monolith engine, which would bring it to S.T.A.L.K.E.R. Anomaly and the GAMMA modpack.

## What it means for you

If you own the original Shadow of Chernobyl and an Nvidia RTX card, you can try the mod now, ideally on a separate clean copy of the game, since it is a beta. Players with AMD or Intel hardware will need to wait for a later update. For fans of Anomaly and GAMMA, the planned port is the part to watch.

Source: [DSOGaming](https://www.dsogaming.com/mods/s-t-a-l-k-e-r-shadow-of-chernobyl-mod-adds-path-tracing/), [GitHub: X-Ray DXR](https://github.com/zxcchel/X-Ray-DXR)
