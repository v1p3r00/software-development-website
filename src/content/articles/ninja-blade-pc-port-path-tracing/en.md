---
title: "FromSoftware's Ninja Blade returns to PC as an unofficial port with path tracing"
description: "A fan-made static recompilation of the Xbox 360 version adds path tracing, 5K rendering, high frame rates, DLSS and FSR. You need your own game disc."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gaming PC with lit components behind a glass side panel"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-news, modding, gaming, path-tracing]
date: 2026-12-20 07:17
image: /articles/ninja-blade-pc-port-path-tracing/share.jpg
---

Ninja Blade, the 2009 action game from Elden Ring studio FromSoftware, is playable on modern PCs again, this time with path tracing. A fan project called Ninja Blade Enhanced Edition Recomp, published on GitHub by the developer OriginalSwayze, turns the Xbox 360 version of the game into a native Windows program with modern graphics options. DSOGaming covered the release on December 18.

## A game you could no longer buy

Ninja Blade came out on Xbox 360 and PC in 2009. It is one of FromSoftware's lesser-known titles, a fast action game built around ninja combat and plenty of quick-time events. The PC version was delisted in 2022, and there has been no legal way to buy it on PC since then.

The new project does not use that old PC release. It is based on the Xbox 360 version, and players must supply their own disc image of the World release. The project page warns that other regional versions may not start. No game art, sound, video or level data is included, and the page asks users not to request or share disc images.

## How the port works

The port is a static recompilation. The original Xbox 360 code is translated into native PC code, which then runs on a custom runtime with a Direct3D 12 renderer written for the project. No emulator is involved. According to the GitHub page, all 3,412 of the game's shaders were converted to Direct3D 12 ahead of time. The work builds on the XenonRecomp and XenosRecomp tools by hedge-dev and draws on the Xenia emulator and ReXGlue.

## Path tracing and modern options

The headline feature is path tracing. DSOGaming reports it adds ray-traced shadows, ambient light, bounced light and reflections across the whole game. Pressing F2 switches between the new lighting and the original Xbox 360 look.

The internal resolution goes up to 5120 by 2880, compared with 1280 by 720 on the console. The port supports 21:9 and 32:9 screens with adjusted HUD placement. Frame rate options include 60, 120, 144, 165 and 240 FPS, plus an uncapped mode, though anything above 30 FPS is still marked experimental. NVIDIA DLSS and DLAA, AMD FSR, frame generation and HDR are all available.

Other additions include keyboard and mouse support, full control remapping, longer quick-time event windows with a hold-button option, a photo mode, all 50 achievements, a gallery of unused content pulled from the player's own disc and support for custom texture packs.

## Requirements and caveats

The port needs 64-bit Windows 10 or 11, a CPU with AVX and a DirectX 12 graphics card. Ray tracing and path tracing require DXR 1.1 support, DLSS needs an NVIDIA RTX card and DLSS frame generation needs an RTX 40 series card or newer. An install takes about 4 GB.

The developer is clear that this is a work in progress. The project page says it has been tested on one PC with an RTX 4090 and that the full game has not yet been completed on the port. The developer is asking for testers. The project is a free fan work and is not affiliated with or approved by FromSoftware or Microsoft.

## What it means for you

If you still own an Xbox 360 copy of Ninja Blade, this is the easiest way to play it on a current PC, and with far better visuals than the original. Expect bugs, since the port is new and lightly tested. Anyone without the disc has no legal route to the game right now.

Source: [DSOGaming](https://www.dsogaming.com/news/fromsoftwares-ninja-blade-gets-unofficial-pc-port-with-path-tracing/), [GitHub](https://github.com/OriginalSwayze/ninja-blade-enhanced-edition-recomp)
