---
title: "Wine 12.0-rc1 starts the feature freeze"
description: "The stable Wine 12.0 release is expected in January. Wine-Staging 12.0-RC1 followed with a DualSense controller fix."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, gaming, open-source]
date: 2026-12-05 06:45
---

Wine 12.0-rc1 is out, the first release candidate for this year's stable version of the compatibility layer that runs Windows programs on Linux and macOS. The release, announced on 4 December 2026, ends the two-weekly development series and starts Wine's yearly code freeze. Phoronix reported it the same day.

## What the freeze means

Wine follows the same rhythm every year. New features land in development releases every two weeks until early December. Then the first release candidate freezes the code, and only bug fixes are accepted until the stable version comes out, usually in January. The project expects Wine 12.0 in January 2027.

## Last features before the freeze

According to FOSSWire's summary of the announcement, a few changes made it in just before the freeze. GdiPlus, the Windows graphics library used by many older desktop apps, got performance improvements. Wine now supports TCP/IP congestion notifications, and on macOS it can render across processes with OpenGL.

The release candidate also lists 15 bugs fixed in the past two weeks across games and applications. The oldest dates back to 2008 and concerns background music that would not play in the strategy game Anno 1503.

## A year of Wine development

The full Wine 12.0 cycle brings much better Wayland support, which matters as Linux desktops move away from X11. Support for macOS on Apple's ARM64 chips is now in the main code. Direct3D 12 support improves through the latest VKD3D code, and the ARM64 port gains AVX emulation. Other changes include better OpenGL performance under WoW64, the mode that runs 32-bit Windows programs on 64-bit systems, improved handling of CEF, the Chromium Embedded Framework used by many launchers, and hardware video decoding through VA-API.

## Why it matters beyond Wine

Wine is the foundation of Valve's Proton, which runs Windows games on the Steam Deck and other Linux systems, and of CrossOver on macOS. Work done in Wine 12, especially on Wayland and Direct3D 12, is expected to reach Proton in its next major version. Users who want to help can test the release candidate with their own programs and report regressions before the stable release.

Also reported by [FOSSWire](https://fosswire.org/news/wine-120-rc1-begins-code-freeze-with-gdiplus-speedups-and-tc).

Source: [Phoronix](https://www.phoronix.com/news/Wine-12.0-rc1-Released), 4 December 2026
