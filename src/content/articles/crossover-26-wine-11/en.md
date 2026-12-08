---
title: "CrossOver 26 ships with Wine 11.0 and NTSync"
description: "It runs more Windows apps and games."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, gaming, wine]
date: 2026-02-10 22:15
---

CodeWeavers has released CrossOver 26, the paid version of Wine that runs Windows games and applications on Linux and macOS. OMG! Ubuntu reported the release on 10 February 2026. The new version is built on Wine 11.0, the stable release from January 2026, which brought more than 6,000 changes and fixes.

## What is new on Linux

On Linux, CrossOver 26 adds support for NTSync, a kernel driver that copies how Windows handles thread synchronisation. It can noticeably improve performance in Windows games and apps. NTSync is enabled on Linux kernels 6.14 and later, although distributions may differ in how they configure it. The release also includes an improved Wayland driver with drag and drop support.

## A strong focus on macOS

OMG! Ubuntu describes the release as heavily focused on macOS. It updates the graphics translation layers that let DirectX games run on other systems: D3DMetal 3.0 for DirectX on Apple's Metal, vkd3d 1.18 for DirectX 12 over Vulkan, DXMT 0.72 and Wine Mono 10.4.1. CodeWeavers names games such as Helldivers 2 with multiplayer, God of War Ragnarök and Final Fantasy VII Rebirth among the titles that now work on Mac. CodeWeavers' own compatibility page lists Cronos: The New Dawn as installing but not running.

For Linux gaming, OMG! Ubuntu points readers to ProtonDB, the community database for Valve's Proton, which is also based on Wine.

## Price and licence

CrossOver costs 60 pounds for 12 months of support and updates, with a limited-time discount of 26 percent. A free trial is available, and customers who renew within 30 days of expiry get 50 percent off. When support ends, the installed version keeps working, only without updates or technical support. Existing customers with active support can upgrade now.

## Why it matters

CodeWeavers is one of the main contributors to the Wine project, and CrossOver sales help fund that work. Improvements made for CrossOver flow back into Wine and from there into Proton and the Steam Deck. A preview of CrossOver for ARM64 Linux appeared in late 2025, and Wine 11's WOW64 support could help bring a stable ARM version later.
Also reported by: [CodeWeavers](https://www.codeweavers.com/blog/mjohnson/2026/02/10/crossover-26-cures-artificial-incompatibility-with-windows-games-on-mac)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/crossover-26-released), 10 February 2026
