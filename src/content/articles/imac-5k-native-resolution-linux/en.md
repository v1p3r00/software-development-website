---
title: "Kernel patches bring native resolution to 4K and 5K iMacs on Linux"
description: "The proposed patches add support for the iMacs' tiled displays."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, kernel, hardware]
date: 2026-11-27 07:15
---

Owners of Apple's 4K and 5K iMacs who run Linux may soon get the full native resolution of their screens. New patches for the AMDGPU kernel driver add support for the "tiled" displays in these machines. Joey Sneddon covered the work for OMG! Ubuntu on 27 November 2026.

## Why the screens are tiled

The 27-inch 5K Retina iMacs sold from 2014 to 2019 and the 21.5-inch 4K iMacs from 2017 and 2019 use panels split into two sections, each driven by its own DisplayPort stream. Apple's EFI firmware starts only one stream at boot. In Sneddon's words, it "leaves the second 'tile' inactive." The panel's timing controller then runs the whole screen at a lower resolution. macOS knows how to turn on the second stream. Linux does not.

As a result, the AMDGPU driver on these Macs fails to detect and set up the second tile, and the display settings top out at 3840 by 2160. Turning on the second stream unlocks the native 4096 by 2304 on the 4K models, and the same mechanism applies to the 5K panels. A kernel parameter can force the higher mode today, but the article says the picture is blurrier than at the lower resolution, so it is not a real fix.

## The patches

Richard Lane has submitted a series called "Enable 2x1 tiled display support on Apple Retina iMacs" to the AMDGPU driver. Alex Deucher, the driver's maintainer, has reviewed two of the three patches and has questions about the third. The work is not merged yet, and the article does not say which kernel release might include it. Sneddon tried building an earlier version from GitHub against Ubuntu's mainline kernels without success.

## More help for tiled screens

A separate merge request for GNOME's Mutter compositor targets screen tearing on tiled displays. That would help other tiled monitors too, not only Apple's. The LG UltraFine 5K, also used with Macs, handles tiling itself and does not have this problem.

## Why it matters

Many older iMacs no longer get new macOS versions, and Linux is a common way to keep them useful. Running such a sharp screen at a lower resolution wastes its main strength, so this fix would make these machines noticeably better as Linux desktops.

Also reported by [the patch thread on the kernel mailing list](https://lore-kernel.gnuweeb.org/lkml/d34513d6-8f84-4456-9b69-67643f4eab85%40gmail.com/T/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-imac-tiled-display-support-coming), 27 November 2026
