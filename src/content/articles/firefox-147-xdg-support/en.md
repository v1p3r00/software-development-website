---
title: "Firefox 147 adds XDG folder support on Linux"
description: "It also brings automatic Picture-in-Picture."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, browsers]
date: 2026-01-12 18:15
---

Mozilla has released Firefox 147. OMG! Ubuntu reported on 12 January 2026 that the update, available from 13 January, finally makes Firefox follow the XDG Base Directory Specification on Linux, fixing what the site called a 20-year-old Linux "bug".

## Tidier home folders on Linux

Until now Firefox kept everything in a single hidden ~/.mozilla folder. With version 147 it follows the freedesktop.org standard: configuration goes to ~/.config/mozilla, data to ~/.local/share/mozilla and cache to ~/.cache/mozilla. Existing installations are not moved. Only fresh installs and new profiles use the new layout.

On GNOME with fractional scaling, Firefox now matches its window and rendering surface sizes to the real pixel grid, which gives sharper text and images.

## New features

- Automatic Picture-in-Picture is now stable. Videos can move into a floating window when you switch tabs. The option is under Settings, Browsing.
- Zero-copy playback for hardware-decoded video should improve performance on AMD GPUs. Mozilla says this brings "parity with Intel and NVIDIA GPUs".
- Support for Compression Dictionaries, a standard that can reduce the amount of data transferred and speed up page loads on slow connections.
- A move to version 5 of the Safe Browsing protocol.
- In Strict Enhanced Tracking Protection, Firefox now asks before public websites can use resources on the local network.
- WebGPU is enabled on Apple Silicon Macs on supported macOS versions.

## For web developers

Firefox 147 adds the Navigation API, ES modules in service workers, Brotli support in CompressionStream, CSS Module Scripts, CSS anchor positioning and new root-font-relative units (rcap, rch, rex and ric). Secondary languages in request headers now use a priority value of 0.9, matching Chrome, which fixes cases where some servers rejected requests. Mozilla also published security fixes for this release in advisory MFSA 2026-01.

## Still experimental

Split tabs remain experimental. Mozilla plans custom keyboard shortcuts, configurable at about:keyboard, for the first 147.x point update.

On Ubuntu, Firefox updates arrive through the Snap Store in the background. Linux Mint users get the update through the Mint update tool.
Also reported by: https://www.mozilla.org/security/advisories/mfsa2026-01/

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/firefox-147-released), 12 January 2026
