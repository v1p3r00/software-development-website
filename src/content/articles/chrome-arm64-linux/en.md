---
title: "Google Chrome arrives on Arm64 Linux with Widevine"
description: "The official build also runs on the Raspberry Pi and ships through Google's repositories."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, web, hardware]
date: 2026-07-26 23:45
---

Google Chrome is now available for Linux computers with Arm64 processors, with Widevine DRM included. OMG! Ubuntu reported on 26 July 2026 that Arm64 builds had quietly appeared in Google's official Debian and RPM repositories. Google had announced in March that Chrome for Arm64 Linux would arrive in the second quarter of 2026.

## How to get it

At the time of the report, the Chrome download page did not link to the new builds and still offered only the x86-64 package. OMG! Ubuntu got the Arm64 version by changing amd64 to arm64 in the download address. The direct link for the .deb package is dl.google.com/linux/direct/google-chrome-stable_current_arm64.deb. Stable, Unstable and Canary builds are available for aarch64. Installing the .deb also adds Google's repository, so Chrome updates arrive together with normal system updates.

## Tested on a Raspberry Pi 5

OMG! Ubuntu tested Chrome version 150 on a Raspberry Pi 5 running Ubuntu 26.04 LTS. Google account sync worked for extensions, bookmarks, passwords and settings, something the open-source Chromium browser does not offer. The RPM package was not tested. The build should also work on other Arm64 Linux machines, such as the Pinebook Pro, Snapdragon X laptops, Arm-based workstations and Nvidia's DGX Spark, but those were not tested either.

## Widevine included

The most practical change is Widevine, the DRM module that streaming services such as Netflix, Disney+ and Spotify require. Chrome for Arm64 Linux ships it as a native aarch64 module. Until now, users on Arm Linux had to rely on workarounds, such as extracting Widevine from ChromeOS images.

According to OMG! Ubuntu, the module probably runs at the "Software Secure" level. That limits Netflix and similar services to 720p or 1080p, without 4K or HDR. In the test, BBC iPlayer played smoothly at its highest quality, while the Firefox Snap struggled. YouTube in 1080p and 2K ran smoothly even without hardware video decoding. In 4K, frames were dropped, which the author put down to the Pi's limited hardware.

## Why it matters

Chromium and browsers based on it, such as Vivaldi, have been available for Arm64 Linux for years. But the official Chrome was missing, even though Google has long offered it for Arm on Windows, macOS and ChromeOS. With Arm laptops such as the Snapdragon X models and powerful Arm desktops and single-board computers becoming more common, the lack of Chrome and working DRM was one of the most visible gaps on Arm Linux.

Also reported by [PiunikaWeb](https://piunikaweb.com/2026/07/27/google-chrome-available-arm64-linux-devices/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/chrome-arm64-linux-available), 26 July 2026
