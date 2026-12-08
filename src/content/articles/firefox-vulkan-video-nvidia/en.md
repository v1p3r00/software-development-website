---
title: "Firefox 153 adds Vulkan video decoding for Nvidia GPUs"
description: "It is off by default and turned on through two about:config settings."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, linux, open-source, graphics]
date: 2026-07-01 17:15
---

Firefox is getting hardware video decoding through Vulkan, and Linux users with NVIDIA graphics cards stand to gain the most. OMG! Ubuntu reported on 1 July 2026 that the feature is included in Firefox 153, due on 21 July. It is turned off by default at first, but it can be enabled by hand and tested already in the beta and nightly builds.

## The problem it solves

Hardware video decoding moves the work of unpacking video from the CPU to the graphics chip. That reduces CPU load, saves battery on laptops and keeps playback smooth at high resolutions. On Linux, Firefox has used VA-API for this, an interface that Intel and AMD drivers support well. NVIDIA's proprietary driver does not support VA-API natively, and Firefox currently disables hardware decoding for all NVIDIA devices on Linux.

The usual workaround has been nvidia-vaapi-driver, a community project that translates VA-API calls to NVIDIA's own decoding interface. According to OMG! Ubuntu, the new Vulkan path saves NVIDIA users "the hassle of manually configuring" that package.

## How it works

Vulkan Video is a cross-vendor extension of the Vulkan graphics API for video encoding and decoding. It is not specific to NVIDIA, which means the same code path can work on other GPUs whose drivers support it. Firefox's implementation builds on the Vulkan decoding support in FFmpeg, the media library it already uses.

The work was originally aimed at Arm and embedded GPUs. It addresses a Bugzilla report about missing hardware decoding on 64-bit Arm Linux. A related tracking bug concerns NVIDIA's DGX Spark, whose GB10 chip lacks VA-API and V4L2 support.

## How to try it

The feature needs NVIDIA driver 595 or newer. To enable it, open about:config, set these two preferences to true and restart Firefox:

- media.hardware-video-decoding-vulkan.enabled
- media.hardware-video-decoding-vulkan.direct-export.enabled

To test, play a video in a supported format. OMG! Ubuntu notes that "anything H264 is a safe bet." Tools such as nvtop show whether the GPU's video decoder is active.

There is no official compatibility list. Firefox checks the GPU's Vulkan support the first time the feature is turned on.

## Known issues

Some users with dual-GPU laptops report that the dedicated NVIDIA chip wakes up when it does not need to, causing a short stutter when switching workspaces during playback. That kind of issue is one reason the feature starts as opt-in.

## What comes next

Mozilla has not said when Vulkan decoding will be enabled by default. Even then, it will be limited to compatible NVIDIA drivers and hardware. For Linux users who watch a lot of video in the browser, especially on laptops, it should eventually mean lower power use without any manual setup.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/firefox-vulkan-video-decoding-nvidia), 1 July 2026
