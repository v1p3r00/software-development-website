---
title: "Nvidia releases its neural texture compression SDK for Arm64"
description: "Nvidia cites up to 85 percent less VRAM use, ahead of RTX Spark laptops."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, graphics, game-dev]
date: 2026-08-06 13:45
---

Nvidia has released its RTX Neural Texture Compression (NTC) SDK for Arm64. Until now the toolkit was available to developers only for Windows 11 on x86 PCs. Wccftech reported the update on 6 August 2026 and linked it to RTX Spark, Nvidia's Arm-based system-on-chip for Windows laptops expected later this year. Nvidia also released its first Windows 11 Arm64 graphics driver.

## What neural texture compression does

Textures, the images wrapped around 3D models, take up most of the video memory in modern games. They are stored in block compression formats that graphics cards have used for decades. NTC replaces those formats with small neural networks trained for each material. When the game needs a texture, the GPU decodes it on the fly using its AI hardware.

The result is much smaller files. Nvidia says NTC can store two additional levels of detail, or 16 times more texels, at about the same storage cost as conventional compression. In a demonstration in the first half of 2026, Nvidia showed video memory savings of "an impressive 85 percent", as Wccftech put it. One implementation trains the compression per material at resolutions up to 8,192 x 8,192 pixels. Compressing a 4K material with nine channels takes between 1 and 15 minutes on an RTX 4090.

## Why Arm64 matters

RTX Spark is Nvidia's move into Windows on Arm laptops, combining Arm CPU cores with an RTX graphics unit. Game developers who want to support it need their tools and libraries to run on Arm64. Porting the NTC SDK is one of several steps to give developers the same toolkit on both architectures. The source code and samples are published in Nvidia's RTXNTC repository on GitHub.

Wccftech pointed out one irony. RTX Spark uses unified memory, up to 128 GB of LPDDR5X shared between CPU and GPU, so it is less short of video memory than typical gaming laptops. NTC's main benefit may therefore matter more on desktop cards with limited VRAM.

## Not in games yet

NTC was first shown in 2023, but no game uses it yet. The technology still exists only in samples and demos. For it to make a difference, developers have to build it into their engines and asset pipelines, and players need hardware that decodes neural textures fast enough without hurting frame rates. Nvidia has not published frame-rate figures for NTC on Arm64.

## What comes next

With RTX Spark laptops due later in 2026, Nvidia is steadily preparing its software stack for Windows on Arm. Whether neural textures become a standard part of games will depend on adoption by major engines and on support from other GPU makers.

Also reported by [TechPowerUp](https://www.techpowerup.com/351402/nvidia-neural-texture-compression-now-runs-on-rtx-spark).

Source: [Wccftech](https://wccftech.com/nvidia-rtx-neural-texture-compression-sdk-arm64/), 6 August 2026
