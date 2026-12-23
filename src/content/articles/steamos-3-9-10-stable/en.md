---
title: "SteamOS 3.9.10 is out as a stable update, while the 3.10.3 beta adds HDMI 2.1 features and Linux 7.3"
description: "The stable version fixes charger warnings and a controller bug. The beta brings a new kernel, HDMI 2.1 features on AMD and better NVIDIA support."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, steam]
date: 2026-12-23 07:20
image: /articles/steamos-3-9-10-stable/share.jpg
---

Valve has released SteamOS 3.9.10 to everyone on the stable channel and moved the much larger SteamOS 3.10.3 into beta. GamingOnLinux reported on both on December 22. The stable update is a small one with fixes, while the beta brings a new kernel, a newer desktop and HDMI 2.1 features for AMD graphics.

## What the stable version fixes

SteamOS 3.9.10 has a short list of changes:

- fewer false "slow charger" warnings, especially with a charge limit set or with an adapter that is only just strong enough
- a fix for some Victrix Xbox controllers that had stopped working properly since 3.9.8
- security and stability updates

## HDMI 2.1 and a newer base in the beta

SteamOS 3.10.3 is built on Linux 7.3 and an updated Arch Linux base. On AMD graphics it supports three parts of HDMI 2.1: variable refresh rate (VRR), automatic low latency mode (ALLM), and the faster FRL connection that high resolutions and refresh rates need. This matters most for those who connect a console-style PC to a television. External displays at 240 Hz or more are also no longer held slightly below their real refresh rate.

Desktop Mode moves from Plasma 6.7.3 to 6.8.2. Push-to-talk shortcuts can now use a single key such as Control or Alt, and the Bluetooth widget shows the battery level of DualShock 4 and DualSense controllers again.

## Handhelds, Steam Machine and Steam Frame

Several fixes concern specific devices:

- **ASUS ROG Xbox Ally X20:** HDR, brightness adjustment and working audio output
- **MSI Claw A8:** support for the built-in microphone
- **Legion Go 2 and other AMD devices:** better graphics performance when IOMMU is enabled
- **Steam Machine:** better compatibility with some HDMI ARC and eARC audio setups, and a fix for slow shutdowns on some configurations
- **Steam Frame:** improved wireless throughput and latency

Variable refresh rate gets smoother frame timing with the frame limiter and less flicker in the Steam interface. Rendering problems have been fixed in games including Minecraft, Control and UBOAT.

## Progress on NVIDIA

The beta improves general stability and performance on NVIDIA cards and adds mesh shaders on Turing and newer GPUs. It also fixes corrupted graphics in Shadow of the Tomb Raider and The Surge 2.

There are changes under the hood too. The older ntfs-3g driver has been dropped in favor of the NTFS support in the kernel, and work continues on experimental encryption of the home directory. The beta also lists fixes for eight numbered security vulnerabilities, not counting those in the kernel.

## What it means for you

If your device works well, stay on the stable channel and install 3.9.10. If you have a new handheld, an AMD system on an HDMI 2.1 television or an NVIDIA card, the beta may solve a problem you actually have. You can switch under Settings, System, System Update Channel.

A beta can bring new bugs, so avoid the change right before a trip or a long gaming evening. Check first that your saves are in the cloud. Valve has not given a date for the stable version of 3.10 in the published notes.

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/steamos-3-9-10-and-steamos-3-10-3-beta-released-with-major-upgrades/)
