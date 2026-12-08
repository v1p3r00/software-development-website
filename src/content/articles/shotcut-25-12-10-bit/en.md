---
title: "Shotcut 25.12 adds full 10-bit video editing"
description: "It also brings linear colour processing and better hardware encoding on Linux."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production, open-source]
date: 2025-12-31 01:45
---

Shotcut 25.12, the latest version of the free and open-source video editor, adds 10-bit support to its CPU processing pipeline. OMG! Ubuntu reported the release on 30 December 2025. Shotcut runs on Linux, macOS and Windows.

## 10-bit on the CPU

Until now, 10-bit clips in Shotcut could only use GPU effects or a small set of basic CPU filters, without transitions or compositing. In version 25.12 most CPU filters, transitions and blending options work with 10-bit and 12-bit sources. A few filters still run at 8 bits because of limits in upstream libraries.

## Linear colour processing

The release adds four processing modes: Native 8-bit CPU, Native 10-bit CPU, Linear 10-bit CPU and an experimental Linear 10-bit GPU/CPU mode. According to the developers, the linear modes give more technically accurate results when cropping or scaling, but they are slower. The team says optimisations are planned for the next release. The editor can now also show only the filters that work in the current processing mode.

## Other changes

- A visual preset browser for the HTML generator, plus two new presets called "Chrome" and "Neon Flux"
- NVIDIA NVENC hardware encoding for screen recording on Linux under X11
- Support for mov_text and SSA subtitles in Properties > Extract Subtitles
- An improved VA-API hardware encoder in the AppImage and Snap builds
- Tweaks to the VP8 and VP9 WebM presets for quality and bitrate control

Bug fixes cover broken dissolves, failed exports when a file name contains special characters, alpha channel problems with nested clips and hardware encoding bugs in the Windows on ARM build.

## Download

Shotcut is available from shotcut.org. On Linux it comes as a standalone binary, an AppImage, a Flatpak on Flathub or a Snap. OMG! Ubuntu noted that the release came in a busy month for open-source video editors, alongside updates to Flowblade, OpenShot and Kdenlive.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2025/12/shotcut-25-12-released-cpu-pipeline-improvements), 31 December 2025
