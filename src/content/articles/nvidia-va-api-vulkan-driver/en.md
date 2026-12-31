---
title: "NVIDIA releases an open source VA-API video driver built on Vulkan"
description: "The project connects Linux programs that use VA-API to Vulkan Video. It works with FFmpeg and Chromium and is not tied to NVIDIA cards."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-31 07:11
image: /articles/nvidia-va-api-vulkan-driver/share.jpg
---

NVIDIA has published an open source driver that gives its graphics cards support for VA-API, the interface many Linux programs use to play and encode video on the graphics chip. Phoronix reported on it on December 30, 2026 and wrote that the code had appeared without any announcement the week before. The project works with the video tool FFmpeg and with Chromium, the browser that Chrome is based on.

## A gap that has lasted for years

Decoding video on the graphics chip takes work off the processor. A laptop runs cooler and its battery lasts longer, and high-resolution video plays more smoothly.

On Linux, the open source drivers for other graphics chips offer this through VA-API. NVIDIA went its own way with interfaces called VDPAU, NVENC and NVDEC, and more recently with Vulkan Video. A program written only for VA-API could not use the video hardware of an NVIDIA card.

Volunteers filled the gap with a separate project, nvidia-vaapi-driver, which translates VA-API calls for NVDEC. It has helped Firefox users in particular. The community driver is still active, and its version 0.0.18 brought further fixes along with decoding in Chrome and Chromium.

## What is different this time

The new driver comes from NVIDIA itself and takes another route. It translates VA-API calls to Vulkan Video, the video part of the cross-vendor Vulkan graphics standard.

This means it is not limited to NVIDIA hardware. According to Phoronix, it could also work with other Vulkan drivers that support the video extensions. That would let one translation layer serve several brands of graphics chips.

The code sits in a separate branch of NVIDIA's collection of Vulkan video samples on GitHub. The report gives no list of supported video formats, required driver versions or cards, and it includes no speed measurements. It also does not say whether the driver will become part of its regular Linux package.

## Programs are moving to Vulkan as well

Some software is skipping the translation step. Firefox 153 [added Vulkan video decoding for NVIDIA cards](/articles/firefox-vulkan-video-nvidia/) in July, though it was off by default at launch. The new driver is most useful for programs that know only VA-API and may never be rewritten.

## What it means for you

If you use Linux with an NVIDIA card, there is no need to hurry. The code is aimed at developers and testers for now, and you would have to build it yourself.

- **For everyday video playback,** stay with the community driver or with Firefox's Vulkan option until distributions offer the new one as a package.
- **If you want to test it,** use a spare computer or a separate installation, and compare processor load with and without the driver.
- **If you develop video software,** the project is worth following, because a VA-API program could then run on NVIDIA cards without separate code.

Source: [Phoronix](https://www.phoronix.com/news/NVIDIA-VA-API-On-Vulkan), [Phoronix on the community driver](https://phoronix.com/news/NVIDIA-VA-API-Driver-0.0.18)
