---
title: "Unofficial Zelda: Ocarina of Time remake PC port Longshot adds ray-traced lighting and reflections"
description: "Longshot 4.1.0, a fan-made PC recompilation of the Ocarina of Time remake, adds ray-traced shadows, global illumination and reflections plus many fixes."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gaming monitor showing a test pattern"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-news, modding, pc-gaming, ray-tracing]
date: 2026-12-13 07:16
image: /articles/zelda-ocarina-longshot-ray-tracing/share.jpg
---

Longshot, an unofficial PC port of the recent remake of The Legend of Zelda: Ocarina of Time, now supports ray-traced ambient occlusion, sun shadows, global illumination and reflections. DSOGaming reported on Friday, 11 December, that version 4.1.0 of the project, maintained by MagicBeanDev, combines the new lighting options with a long list of stability fixes. Wccftech followed on Saturday with system requirements and details on how the port works.

## How Longshot works

Longshot is a static recompilation tool, not a ready-made download of the game. According to Wccftech, it does not run out of the box. Its launcher builds the PC version on the user's own computer from "their own copy of the game." The project is a fork of an earlier tool called Hookshot by NotRexed, which Wccftech says was taken down. Longshot is hosted on MagicBeanDev's own Git server.

The remake itself received four nominations at The Game Awards 2026 and won Best Art Direction, Wccftech notes.

## Graphics options

Besides the new ray-traced effects, Wccftech lists ray-traced lamp shadows and lantern lights, NVIDIA DLSS 5, DLSS Frame Generation through NVIDIA Streamline, a choice of FSR 4 models, Snapdragon GSR 2 and the MAKO scaler. There are also controls for sharpening and volumetric fog, anti-aliasing and fullscreen options, and frame rate caps from 30 to 240 fps. The port supports ultrawide and 4:3 resolutions, runs natively on Steam Deck and supports mods.

Demo footage cited by Wccftech was recorded at 4K with ray tracing and 2x frame generation enabled on a GeForce RTX 4090 with an Intel Core i9-13900K and 32 GB of DDR5 memory.

## Fixes in version 4.1.0

According to DSOGaming, the update fixes a crash when entering the adult Lost Woods, a bug present since version 3.0.0 that was caused by missing lock code in the sound system. It also reduces blue screens on AMD Radeon RX 400 and 500 cards and lowers VRAM use.

Ray tracing in the test mode no longer crashes in Hyrule Field, the Market and Kokiri Forest on GPUs without support for opacity micromaps, which includes all AMD cards on Linux. Voices and sound effects no longer go silent after a while at frame rates around 200 fps and above. Shader loading is faster, and V-Sync was fixed on Linux with NVIDIA cards.

Controllers in Xbox mode now work on Windows, including on the MSI Claw handheld, gyro drift was fixed, and the Steam Deck can stay in fullscreen in Game Mode. The build process is also more tolerant: if downloads for DLSS, FSR 4 or XeSS fail, the build continues with a warning and the upscalers can be added later from a ZIP file.

## System requirements

Wccftech lists these requirements:

- OS: 64-bit Windows 10 or 11, or 64-bit Linux with glibc 2.35 or newer
- CPU: minimum 4 cores with AVX2 (x86-64-v3), such as a Ryzen 3 3100 or Core i3-10100. Recommended 6 or more cores
- GPU: minimum Vulkan 1.3, such as a GTX 1060 6 GB, GTX 1660 or Radeon RX 5500 XT. Recommended a card with mesh shaders, such as an RTX 3060 or RX 6600 XT
- VRAM: 6 GB minimum, 8 GB recommended
- RAM: 12 GB minimum, 16 GB recommended
- Storage: 10 GB free in addition to the game copy, ideally on an SSD

Modders also want to add multiplayer, according to Wccftech.

## What it means for you

Longshot is an unofficial fan project, and it only works with a copy of the game that you supply yourself. If you want to try the ray-traced mode, check that your GPU meets the recommended tier, since ray tracing and DLSS 5 add load on top of the base requirements. AMD users on Linux get the most important fix in this release, since the ray tracing test mode previously crashed in several areas on their cards.

Source: [DSOGaming](https://www.dsogaming.com/news/the-legend-of-zelda-ocarina-of-time-pc-remake-now-supports-ray-tracing-for-ambient-occlusion-sun-shadows-global-illumination-and-reflections/), [Wccftech](https://wccftech.com/zelda-ocarina-of-time-remake-pc-port-longshot-ray-tracing-dlss-5/)
