---
title: "RTX Remix 1.6 adds DLSS 5 and experimental Minecraft Java support"
description: "Nvidia's modding toolkit also gains up to 6x frame generation and Windows on Arm support."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, gaming, modding, graphics]
date: 2026-10-24 01:45
---

Nvidia has released RTX Remix 1.6, a new version of its toolkit for remastering classic PC games with path tracing. The update adds DLSS 5 neural rendering, up to six-times multi frame generation and experimental support for Minecraft: Java Edition. Wccftech covered the release on 23 October 2026. It is available on [GitHub](https://github.com/NVIDIAGameWorks/rtx-remix/releases/tag/remix-1.6.1) and through the Nvidia App.

## What RTX Remix is

RTX Remix intercepts the graphics calls of older DirectX 8 and 9 games and replaces their rendering with modern path tracing. Modders can also swap in new textures, models and lights. Portal with RTX and the upcoming Half-Life 2 RTX were made with it.

## DLSS 5 for modders

DLSS 5 with 3D-Guided Neural Rendering uses AI to improve lighting and materials, based on the game's geometry, textures and lighting data. In the Remix Toolkit, modders choose between three models, called A, B and C, adjust highlights and volumetric effects and use per-material masks to control where the effect applies. Nvidia showed the results in Fallout 4 RTX, with better reflections and material depth, and in Mirror's Edge RTX, with better contact shadows and ambient occlusion.

## More frame generation

The update adds DLSS Frame Generation Preset C, a lighter mode that trades some image quality for speed, and 5x and 6x multi frame generation on GeForce RTX 50 cards. As Wccftech notes, generated frames do not make a game more responsive the way rendered frames do. Sparse Rendering reduces the number of lighting samples before DLSS Ray Reconstruction cleans up the image.

## Minecraft, Arm and AI tools

RTX Remix for Minecraft is a Fabric-based mod for Java Edition 1.21.1 only. Instead of intercepting graphics calls, it uses a new API-based pipeline for better performance, with path-traced lighting, reflections, shadows and global illumination. Nvidia made a texture pack and worked with the builders at BlockWorks on a demo map. Nvidia calls the mod an early beta, and compatibility with other mods is limited.

The runtime now has native Arm64 builds for Windows on Arm, confirmed with Portal with RTX, the Half-Life 2 RTX demo and the Minecraft beta. ComfyUI Integration 2.0 replaces the earlier AI asset tools with custom workflows for textures and meshes. Improved Model Context Protocol support lets AI agents use the toolkit and automate parts of the work.

## Other changes

The toolkit starts faster and uses less CPU and graphics memory. On AMD graphics cards, the TraceRay implementation is now the default on Windows, and Nvidia cites community reports of about 20% higher frame rates. The minimum Nvidia driver is now version 616.92. The full list is in the [release notes](https://docs.omniverse.nvidia.com/kit/docs/rtx_remix/latest/docs/changelog/remix-releasenotes.html).

Source: [Wccftech](https://wccftech.com/nvidia-rtx-remix-1-6-launches-with-dlss-5-6x-multi-frame-generation-minecraft-java-edition-support-and-more/), 24 October 2026
