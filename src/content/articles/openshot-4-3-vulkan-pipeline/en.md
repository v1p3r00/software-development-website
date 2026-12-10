---
title: "OpenShot 4.3 moves all video effects to a Vulkan GPU pipeline on Linux, macOS and Windows"
description: "The free video editor now runs its 35 effects and 24 blend modes on the GPU through Vulkan, adds GPU export encoding, a GPU inspector and better HDR handling."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, video-production, open-source]
date: 2026-12-10 07:05
---

OpenShot, the free and open-source video editor, has released version 4.3 with a Vulkan-accelerated video pipeline that covers all 35 of its video effects and 24 clip blend modes. The release is available for Linux, macOS and Windows. It was announced on the project's blog on 4 December by Jonathan Thomas, who created OpenShot, and covered by Phoronix on 8 December. Alongside the GPU pipeline, the update adds GPU encoding for exports, a GPU inspector, GPU-accelerated screen and webcam recording and improved HDR handling.

"This is the version of OpenShot that existed in my mind when I started the project back in 2008," Thomas wrote in the release post.

## What the Vulkan pipeline changes

Until now, much of OpenShot's effect processing ran on the CPU. With the new pipeline, operations such as colour grading, blur, masks, glow and lens flare can run on the graphics card without repeatedly copying video frames back to system memory and uploading the results again. OpenShot checks whether Vulkan is available and can initialise. If not, it falls back to the CPU. Users select "Automatic (Vulkan)" under Preferences, Performance, and can also pick a preferred GPU or a CPU compatibility mode.

There are limits. Audio processing stays on the CPU. Initial asset uploads, changed caption overlays and software-decoded footage can still require copies between CPU and GPU memory. Availability also depends on the package, driver, codec and hardware.

## The benchmark numbers

The headline claim is a speedup of "up to 71.4x" over the CPU pipeline. That figure comes from a single effect, Lens Flare, at 4K resolution: 160.09 ms per frame on the CPU against 2.24 ms with Vulkan. Across 34 measured effects at 4K the median speedup was about 24x, ranging from 6.8x for Audio Visualization to 71.4x. Object Mask reached 57.6x and Glow 20.3x. At a small 852 x 480 preview size, the gains were between 1.3x and 5.2x.

The tests used a 4K H.264 excerpt from the open movie "Sprite Fright" on a system with an AMD Ryzen 9 5900XT and an NVIDIA RTX 5070. The project notes that the runs were collected across development batches, that export time was not measured and that they are not comparisons with the previous release, OpenShot 4.1.1. Results will vary with hardware, drivers, footage and settings.

## Other changes in 4.3

- **GPU inspector:** clicking the GPU indicators under the preview shows decoding, rendering, presentation and encoding activity, and where images move between GPU and CPU memory.
- **GPU export:** the export dialog opens faster and prefers an available GPU encoder for new exports, with CPU and GPU badges on each option.
- **Recording:** the screen and webcam recording dock uses GPU encoding by default when available.
- **HDR:** fixes for washed-out HDR video, more precision with 10-bit footage and better HLG and HDR10 tone mapping to SDR. Full HDR editing and export are not part of this release.
- **Recovery:** a new Repair Project tool creates a separate recovered copy. The team says it recovered about 90% of projects in a test set of real corrupted files sent in by users. Autosave in a synthetic large project dropped from 4.1 to 0.63 seconds.
- **Editing:** a Distort effect with an editable 4x4 mesh, new motion presets and a Pitch Shift audio effect of up to two octaves.

On Linux, the Snap package moves to an Ubuntu 26.04 base with newer FFmpeg libraries, native Vulkan decoding and encoding and native Wayland by default, while still supporting X11. Windows gets a portable mode. The project also hardened project file and clipboard handling against unsafe deserialization.

## What it means for you

Speed and previews were the second most common theme in user feedback the project collected for versions 4.0.1 to 4.1.1, with 63 mentions. Moving every effect to the GPU addresses that directly, provided your system has working Vulkan drivers. The new inspector also makes it easier to see whether a slow preview is caused by decoding, effects or encoding. As the developers themselves note, the speedups are measured per effect in preview, so real export times on your own projects are the number to check. OpenShot remains free and is funded by user donations.

Source: [OpenShot](https://www.openshot.org/blog/2026/12/04/openshot-4-3-vulkan-gpu-acceleration/), [Phoronix](https://www.phoronix.com/news/OpenShot-4.3)
