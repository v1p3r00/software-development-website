---
title: "NVIDIA open-sources a path-traced forest demo with 60 million animated plants"
description: "NVIDIA's RTX Mega Geometry forest demo renders a 25 km² forest at over 60 fps on an RTX 4090 with 6 GB of scene data. Vulkan and DirectX 12 code is out under Apache 2.0."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, 3d-graphics, nvidia, game-dev]
date: 2026-12-19 07:16
image: /articles/nvidia-rtx-mega-geometry-forest-demo/share.jpg
---

NVIDIA has released the source code of a path-traced forest demo that shows its RTX Mega Geometry technology handling more than 60 million individually wind-animated plants. According to NVIDIA's figures, reported by Wccftech on December 18, 2026, the 25 km² scene runs at over 60 frames per second on a GeForce RTX 4090, with the scene assets taking up about 6 GB of video memory. The code is available in Vulkan and DirectX 12 versions on GitHub under the Apache 2.0 license.

## What the demo shows

Dense vegetation is one of the hardest cases for ray and path tracing. Every leaf and needle is geometry that rays have to be tested against, and when plants move in the wind, the acceleration structures that make ray tracing fast have to be updated every frame. At full detail, the forest in this demo would require about 16 billion ray tracing instances, according to NVIDIA.

The test system paired the RTX 4090 with an Intel Core i9-14900K. The demo renders internally at 2560 by 1440 and uses DLSS Ray Reconstruction to denoise and upscale the image to 4K. NVIDIA says the frame rate stays above 60 even when the camera switches between close-ups and wide views over the terrain.

## The techniques behind it

The demo combines several features that NVIDIA groups under the RTX Mega Geometry name:

- Cluster Acceleration Structures (CLAS) let foliage share geometry across levels of detail instead of storing each level separately.
- Opacity Micromaps (OMMs) keep the fine shape of leaves and needles without storing all of that detail as triangles.
- Partitioned Top-Level Acceleration Structures (PTLAS) rebuild only the parts of the scene that are animated. NVIDIA says PTLAS alone cuts frame times by 25%.
- Adaptive terrain tessellation adjusts ground detail to the camera position.

NVIDIA states that geometry reuse combined with opacity micromaps reduces the memory footprint of level-of-detail assets, instances and acceleration structures by a factor of eight. In the published memory breakdown, material textures take 1.39 GB and the partitioned top-level acceleration structure 1.01 GB.

For running the demo, NVIDIA recommends an RTX GPU of the Ada Lovelace generation or newer with at least 12 GB of VRAM.

## Link to The Witcher 4

The technology is not just a lab exercise. CD Projekt RED has confirmed that the foliage approach will be integrated into The Witcher 4. At GDC 2026, an earlier version of the demo built with CD Projekt RED tree assets ran at about 80 fps in 4K on an RTX 5090 and 58 fps at 1440p on an RTX 4070, both with DLSS Ray Reconstruction in Quality mode. That version was covered widely at the time, including by Wccftech and TweakTown.

Wccftech cautions that the demo focuses on terrain and vegetation only. A full open-world game adds characters, physics, AI, streaming and many other workloads, so these frame rates do not translate directly to a shipped title.

## Open code for developers

The new release is published in NVIDIA's nvpro-samples collection on GitHub, as vk_forest_ray_tracing for Vulkan and dx12_forest_ray_tracing for DirectX 12. NVIDIA has also published a technical write-up in its RTX whitepapers repository.

The Apache 2.0 license allows developers and engine teams to study, modify and reuse the code, including in commercial projects.

## Why it matters for your business

For game studios and companies working on real-time visualization, such as architecture, simulation or digital twins of outdoor environments, the demo offers a working reference for path-traced vegetation at a memory budget that fits mainstream high-end GPUs. Because the code is open and comes in both major PC graphics APIs, engine teams can evaluate the techniques directly instead of waiting for them to appear in commercial engines. The hardware requirement is still RTX 40 series or newer, so projects targeting older or non-NVIDIA hardware need a fallback path.

Source: [Wccftech](https://wccftech.com/nvidia-releases-rtx-mega-geometry-forest-demo-with-60-million-animated-plants-running-at-over-60-fps-on-an-rtx-4090-with-just-6-gb-of-vram/), [NVIDIA on GitHub (Vulkan)](https://github.com/nvpro-samples/vk_forest_ray_tracing), [NVIDIA on GitHub (DirectX 12)](https://github.com/nvpro-samples/dx12_forest_ray_tracing), [TweakTown](https://www.tweaktown.com/news/110865/witcher-4-rtx-mega-geometry-foliage-demo-runs-at-almost-60-fps-on-an-rtx-4070-and-80-fps-at-4k-on-a-rtx-5090/index.html)
