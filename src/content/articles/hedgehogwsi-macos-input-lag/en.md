---
title: "Open-source HedgehogWSI cuts a macOS frame presentation stall by 72% for Vulkan games"
description: "The MIT-licensed tool bypasses a CAMetalLayer bottleneck. On an M4 Mac mini, Quake3e jumps from 120 to 2,094 FPS in the developer's own tests."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gaming monitor showing a test pattern"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-news, gaming, macos, open-source]
date: 2026-12-20 07:30
image: /articles/hedgehogwsi-macos-input-lag/share.jpg
---

A new open-source project called HedgehogWSI targets one of the less visible problems of gaming on a Mac: the delay between a finished frame and the moment it reaches the screen. Developer Aleksandr Oreshkin of CYBERFRACTURE.COM published the code on GitHub under the MIT license, and Wccftech reported on December 19 that the tool claims to cut macOS gaming input lag by 72%. On a base M4 Mac mini, the developer measured Quake3e rising from 120 to 2,094 frames per second.

## The bottleneck

The tool was extracted from the engine of SHADOWFRAG, a competitive arena shooter. According to the project's README, Vulkan games on macOS run through translation layers such as MoltenVK or Mesa's KosmicKrisp, which call nextDrawable on a CAMetalLayer to get a surface to draw on. Only about three drawables are available, and the render loop can stall for roughly 6 to 8 ms per frame waiting for one, even with VSync turned off. That caps output near 120 FPS on the test machine, even when the GPU could render a frame in under a millisecond.

## How HedgehogWSI works

With VSync off, games render into a private ring of offscreen textures. A separate Metal 3 presenter on a high-priority thread shows the newest finished frame whenever macOS hands out a drawable. With VSync on, a just-in-time frame pacer learns the display's rhythm and sleeps before the game reads input, so input is sampled as late as possible. Wccftech compares the idea to NVIDIA Reflex. The project also adds raw mouse input handling.

The package includes a C11 SDK, a Vulkan layer and a benchmark tool, plus upstream patches for MoltenVK, KosmicKrisp and SDL3. A later update added support for CrossOver, the commercial tool for running Windows games on macOS. Leaving the environment variables unset keeps stock behavior.

## What the 72% means

The headline number needs context. The README reports a 72.2% cut in the stall after input on MoltenVK, from 6.50 to 1.81 ms, with the frame rate locked at 120 FPS. KosmicKrisp shows a 66.8% cut. These figures come from Vulkan layer timings and per-frame logs, not from hardware measurement of full mouse-to-screen latency. The developer lists photodiode validation as future work.

The frame rate gains are large in light games. On the M4 Mac mini with macOS 27.2.1, Quake3e at 720p went from 120.0 to 2,093.7 FPS on MoltenVK. vkQuake rose from 120 to 507.5 FPS on MoltenVK and to 945.6 FPS on KosmicKrisp. A Reddit user also reported gains in Doom 2016 through the DOOM-Recomp project on an M1 Max.

## Limits

HedgehogWSI does not replace MoltenVK or translate shaders. GPU-bound games will not gain frame rate, and the README warns that uncapped rendering raises power draw and heat, so a frame cap is advised on battery. Apps with Hardened Runtime that link MoltenVK directly need the opt-in patches. All performance figures are the developer's own measurements.

## What it means for you

If you play fast shooters or older Vulkan games on an Apple Silicon Mac, especially with a high-refresh display, HedgehogWSI can make the game feel more responsive. Setup still requires building patched libraries and setting environment variables, so it is aimed at technical users for now. Big AAA games that already struggle to reach 60 FPS will see little benefit. Wider impact depends on whether MoltenVK and KosmicKrisp accept the upstream patches.

Source: [Wccftech](https://wccftech.com/hedgehogwsi-reduces-macos-gaming-input-lag-72-percent/), [GitHub](https://github.com/masterhej/HedgehogWSI)
