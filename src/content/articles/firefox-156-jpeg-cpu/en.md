---
title: "Firefox 156 uses less CPU on large JPEGs"
description: "It scales images during decoding with libjpeg-turbo and starts the PDF viewer faster."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-09-15 01:15
---

Mozilla has released Firefox 156. The update decodes large JPEG images with far less memory, starts the built-in PDF viewer up to 45% faster and fixes a bug from the previous version that could cut all network access. The release rolled out as an update on 15 September 2026, after OMG! Ubuntu reported on it a day earlier, when the files appeared on Mozilla's servers.

## Faster JPEG decoding

Firefox now uses the IDCT scaling feature of the libjpeg-turbo library. Instead of loading a full-size image into memory and then shrinking it for display, the browser scales it down while decoding. Benchmarks in Mozilla's bug report show up to 20 times less memory use when loading very large images and decoding up to twice as fast. OMG! Ubuntu notes that most users will not notice a difference, because decoding was already fast. The gain matters most on pages with huge photos and on machines with little RAM.

## PDF viewer

The built-in PDF viewer, based on PDF.js, starts up to 45% faster. Its background worker now loads earlier instead of only when it is needed.

## Sponsored suggestions

Sponsored suggestions in the address bar are now active for users in France, Germany and Italy. They can be turned off in Settings, under Search, Firefox Suggest, Suggestions from Sponsors.

## Bug fixes

The release fixes a bug in Firefox 155 where the built-in free VPN could cut all network connections. Other fixes cover images turning into text when dragged in rich text editors, FLAC audio inside MP4 files failing to play on sites such as Bilibili, subtitles missing in Picture-in-Picture, bookmarks jumping out of their folder when moved as a group, and HTTP sites failing to load with DNS over HTTPS enabled. Security fixes are listed in Mozilla's [advisory mfsa2026-90](https://www.mozilla.org/security/advisories/mfsa2026-90/).

## How to get it

On Ubuntu, Firefox updates itself in the background from the Snap Store and asks for a restart when the update is ready. On Windows, macOS and with the Linux binary from Mozilla, the update can be installed from within the browser. Other Linux distributions deliver it through their own repositories.

## What comes next

Firefox 156 is the second release under Mozilla's new schedule of two releases a month. Firefox 157 is expected about two weeks later and may make the Nova redesign the default if it stays on schedule.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/firefox-156-released), 15 September 2026
