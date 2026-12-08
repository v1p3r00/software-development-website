---
title: "Linux 6.19 speeds up old AMD GPUs by up to 40%"
description: "Native Vulkan on older Radeons and faster ext4 lead the release."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, kernel, amd]
date: 2026-02-08 05:45
---

Linus Torvalds has released Linux 6.19, the last kernel before the jump to version 7.0. OMG! Ubuntu covered the release on 8 February 2026. The development cycle was stretched to eight weeks after a one-week delay. The headline change for many desktop users is better support for older AMD graphics cards.

## New life for old AMD cards

AMD's Southern Islands (GCN 1.0) and Sea Islands (GCN 1.1) graphics cards move from the legacy radeon driver to the modern amdgpu driver by default. That gives cards such as the HD 7970, R9 280 and R9 290X native support in RADV, the open source Vulkan driver. Some OpenGL and Vulkan workloads reportedly run up to 40 percent faster, although OMG! Ubuntu calls that a best case. Better compatibility with DXVK and Proton may help older Windows games run on these cards.

## Display, storage and networking

The new DRM colour pipeline API lets HDR colour transforms run on dedicated display hardware instead of GPU shaders, which could save power on laptops and handhelds with compatible hardware and compositors. In ext4, block sizes can now be larger than the system page size, with buffered write gains of up to 50 percent in idealised tests. ACL caching and per-CPU caching for disk requests reduce overhead. In networking, a lock-less list replaces a busy lock in the transmit queueing layer, with a reported fourfold gain in heavy transmit workloads, mainly in AI and machine learning clusters.

Google's Live Update Orchestrator enables warm kernel switches through Kexec Handover, which can cut upgrade downtime on servers from minutes to milliseconds.

## Hardware support

The ASUS ROG Ally gets an asus-armoury driver for VRAM, TDP and power profile controls. The Steam Deck's APU gains temperature monitoring. Other additions cover Alienware, TUXEDO and Lenovo IdeaPad laptops, ASUS boards and the Zenbook 14, temperature and fan monitoring on Apple Silicon Macs, Adreno X2-85 graphics, initial Intel Xe3P graphics and Realtek RTL8922DE Wi-Fi. Rust support grows with module parameters and the first I2C driver abstractions.

## For Ubuntu users

Ubuntu will not update to Linux 6.19 automatically. Ubuntu 26.04 LTS, due in April, is set to ship with Linux 7.0. Users who want 6.19 now have to install it through unofficial means such as mainline packages, which OMG! Ubuntu advises against in most cases because they lack some Ubuntu-specific kernel features.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/linux-6-19-kernel-features-amd-performance), 8 February 2026
