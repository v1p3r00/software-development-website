---
title: "VKD3D-Proton 3.2 reworks DXIL to SPIR-V so more new games just work"
description: "The Direct3D 12 layer behind Valve's Proton got its biggest shader translation overhaul."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, gaming, open-source]
date: 2026-12-05 01:15
---

VKD3D-Proton 3.2 is out, and its main change is a rebuilt shader translation layer meant to make new Windows games work on Linux from launch day. VKD3D-Proton translates Direct3D 12 to Vulkan and is the part of Valve's Proton that runs DirectX 12 games on the Steam Deck and other Linux systems. Phoronix reported the release on 4 December 2026.

## A rewritten structurizer

D3D12 games ship their shaders in DXIL, Microsoft's intermediate shader language. Vulkan drivers expect SPIR-V. VKD3D-Proton converts between the two with a component called dxil-spirv. One step in that process, the control flow structurizer, rebuilds the loops and branches of a shader in the stricter form that SPIR-V requires.

The release notes are direct about why it was rewritten: "A major source of bugs in new games were related to the control flow structurizer in dxil-spirv." The new structurizer is loosely based on Mesa's implementation, has been fuzz tested, and replaces the old one completely. "This has been completely rewritten and is far more robust now," the notes say. "As a result, new games are far more likely to "just work" on release."

The developers also say this version "marks some major changes to the backend and is light on features and performance changes."

## Descriptor heaps by default

The second big change is that VKD3D-Proton now uses Vulkan descriptor heaps by default on all platforms. Descriptor heap robustness is also on by default, which should reduce GPU hangs caused by broken game code. The older descriptor buffer path stays available with the `VKD3D_CONFIG=no_descriptor_heap` setting.

## Fixes and features

According to GamingOnLinux, the release changes precise FMA handling to work around invariance issues, rewrites ClearUAV handling and fixes a regression in copy barrier batching. It fixes problems with multiple viewports in Assetto Corsa and corrects per-sample shading, which gives large performance gains on Turnip, the open-source driver for Qualcomm Adreno GPUs, in some edge cases. A change in how WRITE_BACK memory is allocated may slow older integrated GPUs without cached-coherent memory.

On the feature side, more NVIDIA NvAPI functions are supported, including Linear Swept Spheres and position fetch for ray tracing. Where available, the code now uses the cross-vendor VK_EXT_cooperative_matrix_maintenance1 extension instead of an NVIDIA-only one. Workarounds for specific games and engines are now defined as data instead of hardcoded tables.

## Getting it

Players do not need to do anything. Valve pulls VKD3D-Proton updates into Proton releases. Those who want it sooner can install it manually into Proton or GE-Proton. The full changelog is on [GitHub](https://github.com/HansKristian-Work/vkd3d-proton/releases/tag/v3.2).

Also reported by [GamingOnLinux](https://www.gamingonlinux.com/2026/12/vkd3d-proton-version-3-2-out-now-should-enable-more-new-games-to-just-work/).

Source: [Phoronix](https://www.phoronix.com/news/VKD3D-Proton-3.2), 4 December 2026
