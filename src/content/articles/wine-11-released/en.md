---
title: "Wine 11.0 brings NTSync and complete WoW64"
description: "Wayland integration also expands."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, wine, gaming]
date: 2026-01-13 18:45
---

Wine 11.0 has been released. OMG! Ubuntu reported on 13 January 2026 that the new annual stable version of the open source compatibility layer, which runs Windows games and applications on Linux and macOS, brings together thousands of commits from the Wine 10.x development series, including hundreds of game-specific fixes.

## NTSYNC support

Wine can now use the ntsync kernel module on Linux 6.14 and newer. It emulates Windows NT synchronisation primitives inside the kernel, which mainly helps multi-threaded applications and games. Some distributions do not load the module by default. Users can load it with `sudo modprobe ntsync`.

## WoW64 complete

The new WoW64 mode, introduced in Wine 9.0 to run 32-bit Windows programs without 32-bit Linux libraries, is now fully supported and matches the old mode. It gains OpenGL memory mappings, SCSI pass-through, support for 16-bit applications and 32-bit prefixes. The separate wine64 binary is gone, replaced by a single wine loader.

## Wayland and graphics

The Wayland driver adds clipboard support in both directions, drag and drop from Wayland applications into Wine applications, and compositor scaling when a program changes the display mode.

On the graphics side, Wine 11 adds exclusive fullscreen and better Direct3D fullscreen handling. EGL becomes the default backend for OpenGL on X11, replacing GLX. Vulkan 1.4 APIs are supported, and H.264 hardware decoding is available through the Direct3D 11 video APIs using Vulkan Video.

## Other changes

- force feedback improvements for racing wheels and flight sticks
- better SoundFont (SF2) support
- new timeout and initial runas command line tools
- a new Bluetooth driver with Bluetooth Low Energy services
- Mono 10.4.0 and Unicode 17.0.0
- simulation of 4K memory pages on ARM64

Fixes named in the release cover games and apps such as Nioh 2 Complete Edition, StarCraft 2, The Witcher 2, Call of Duty: Black Ops II, Final Fantasy XI and Battle.net. Thread priority changes on Linux and macOS may require users to adjust the system's nice limit.

## How to get it

The source code is available from the Wine project's GitLab, and official binary packages exist for major Linux distributions. Wine runs its own repository for Ubuntu 22.04 LTS and newer, although packages may take a little time to arrive. Valve's Proton, used for Windows games on Steam, builds on Wine.
Also reported by: https://www.winehq.org/news/2026011301

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/wine-11-0-released), 13 January 2026
