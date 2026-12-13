---
title: "Open-source Counter-Strike 2 rewrite hits 945,000 aggregate FPS on one Nvidia GPU"
description: "The MIT-licensed cs2.c project recreates CS2 maps and physics in C, C++ and CUDA. Its headline figure is combined throughput at 64x64 pixels, built for AI training."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gaming PC with lit components behind a glass side panel"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-news, gaming, open-source, ai]
date: 2026-12-13 07:43
image: /articles/cs2-rewrite-945000-fps/share.jpg
---

Developer Elliot Arledge has published cs2.c, an independent recreation of Valve's Counter-Strike 2 written in C, C++ and Nvidia CUDA, and reports that it can render about 945,000 frames per second on a single Nvidia RTX PRO 6000 Blackwell graphics card. The project was unveiled on X and covered by Wccftech on Saturday. The code is on GitHub under the MIT license.

The figure needs context. It is not the frame rate of one game. It is the combined output of thousands of small simulations running side by side at a resolution of 64 by 64 pixels. The project's stated purpose is training AI agents, not playing.

## What the project rebuilds

According to the GitHub README, cs2.c is a clean-room engine and ray tracer that reimplements parts of Counter-Strike 2. It supports all seven Active Duty competitive maps and 492 packed 3D models. It recreates 64 Hz movement, combat, weapon recoil and grenade physics, and includes GPU bone skinning and Valve's lighting and post-processing data.

Rendering runs through two paths: a pure CUDA renderer and a path built on Nvidia's OptiX 9 that uses the RT cores in RTX hardware. The repository also ships a live 64 Hz interactive server and a C library interface.

The project bundles no Valve code, maps, models or textures. To compile real maps, users need their own Steam installation of Counter-Strike 2. It requires an Nvidia GPU from the Ampere, Ada, Hopper or Blackwell generations.

## Reading the benchmark

The benchmark table published with the project shows how quickly throughput falls with resolution. On Dust2 the OptiX path reaches 944,606 FPS at 64 by 64, 305,424 FPS at 128 by 128 and 90,899 FPS at 256 by 256. Inferno scores 743,471, 250,572 and 76,474 FPS at the same sizes. At 720p with full quality on the native renderer, the numbers drop to 441 FPS on Dust2 and 389 FPS on Inferno.

The project's benchmark documentation, as reported by Wccftech, says the top figure equals roughly 29,519 simultaneous Dust2 simulations at 32 FPS each, using about 16 KB of video memory per environment, not counting shared assets.

The README also measures how close the images are to the real game. Against actual CS2 gameplay frames, the full 720p renderer scores about 18.2 to 20.6 dB PSNR, which the README attributes to HUD overlays, dynamic lighting and syncing issues between demo recordings and frames. The developer used recordings from the CounterStrike-1K dataset on Hugging Face to compare and refine visual accuracy.

Wccftech does not describe any independent verification of the numbers, and the outlet itself stresses that the retail game will not run anywhere near a million frames per second because of this work.

## Why build it

Reinforcement learning needs a huge amount of experience. A game engine that can run tens of thousands of copies of a match at once on one card lets an AI agent collect that experience far faster than a single real game client. This is the same reasoning behind other GPU-accelerated simulators used in robotics and game AI research.

## What it means for you

For players, nothing changes. Counter-Strike 2 will run as it always has. For developers and researchers interested in game AI, cs2.c is an open codebase that shows how far a narrowly focused, GPU-native engine can push throughput. Anyone trying it needs a recent Nvidia card, the separately downloaded OptiX 9 headers and a legal copy of the game files.

Source: [Wccftech](https://wccftech.com/developer-rewrites-counter-strike-2-from-scratch-achieves-a-mind-blowing-945000-fps-on-a-single-nvidia-gpu/), [cs2.c on GitHub](https://github.com/Infatoshi/cs2.c)
