---
title: "Linux 7.4 released with AMD HDMI 2.1 on by default and Switch 2 controller support"
description: "The last kernel of 2026 enables HDMI 2.1 for AMD graphics cards by default, adds Switch 2 controllers and Steam Frame support, and tunes Btrfs and the CPU scheduler."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, amd, gaming]
date: 2026-12-22 07:42
image: /articles/linux-7-4-released/share.jpg
---

Linus Torvalds released Linux 7.4 on December 20, the last kernel version of 2026. The change most desktop users will notice is that HDMI 2.1 support is now on by default for AMD graphics cards. The release also adds drivers for new controllers, handhelds and laptops, and brings performance work from the file systems to the CPU scheduler.

In the announcement, quoted by GamingOnLinux, Torvalds describes "a pretty big final week to cap off a big release". Networking and GPU driver changes made up most of the last week, along with late fixes for KVM virtualization.

## HDMI 2.1 without workarounds

With HDMI 2.1 active, AMD cards can drive compatible screens at 4K and 120 Hz. According to GamingOnLinux, variable refresh rate over HDMI, FreeSync and Auto Low Latency Mode are included as well.

Some readers of the site point out that they had already been running 4K at 120 Hz for years. In the discussion others explain that this used to need reduced color information, patches or a DisplayPort to HDMI adapter. The site's owner, Liam Squires-Hand, attributes the long wait to the HDMI Forum, which had not approved the open source implementation.

## Controllers, handhelds and VR

- **Nintendo Switch 2:** the Joy-Con 2, the Pro Controller and the GameCube controller work, for now only over USB. Valve funded the work.
- **Steam Frame:** Valve's VR headset gets initial support, including Wi-Fi 7, Bluetooth and storage.
- **Handhelds:** there are power controls for the ROG Xbox Ally X, charging controls for the AYANEO 2S and OneXPlayer Apex, and support for the OneXPlayer 3.
- **Accessories:** a new driver shows battery level and charging status for several Pulsar gaming mice.

## Performance and new chips

AMD PerfOpt is now switched on automatically on supported Radeon integrated graphics, where it reduces the overhead of reaching system memory. A scheduler fix deals with tasks that got stuck on slower Ryzen cores while faster ones sat idle. Btrfs clones files faster, and Ext4 has an optional speedup for large writes.

Phoronix measured a geometric mean gain of 24 percent between the 5.10 long-term kernel and 7.4 in its own comparison, at 83 percent of the CPU power. The new version also prepares for AMD's Zen 6 processors and contains early support for Apple's M4 and A18 Pro chips.

## What it means for you

Rolling distributions usually deliver a new kernel within weeks, while others stay on an older series and backport fixes. If you have an AMD card connected to a television, this is the version to wait for. For machines that need years of support, note that the long-term kernel of 2026 has not been officially named. Phoronix recalls that Greg Kroah-Hartman had pointed to 7.3 as the likely choice.

The merge window for Linux 7.5 opens over the holidays, and Torvalds already had about a hundred pull requests waiting.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.4-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/linux-kernel-7-4-is-out-now-with-amd-hdmi-2-1-enabled-by-default-and-more-gaming-handheld-improvements/)
