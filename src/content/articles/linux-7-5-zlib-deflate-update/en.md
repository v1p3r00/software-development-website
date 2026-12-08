---
title: "Linux 7.5 replaces zlib code from 1998"
description: "The kernel's deflate code is based on zlib 1.1.3 and will be updated to the latest upstream release."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, kernel]
date: 2026-12-06 17:15
---

The Linux kernel is finally updating its zlib compression code, parts of which date back to 1998. Greg Kroah-Hartman has queued a series of patches that bring the kernel's DEFLATE code up to date with upstream zlib, Phoronix reported on 6 December. The changes sit in the char-misc-next tree and are expected to be merged when the Linux 7.5 merge window opens in late December.

## Code from the last century

The kernel keeps its own copy of zlib's compression code in `lib/zlib_deflate`. It is based on zlib 1.1.3, which was released in July 1998. Despite its age, the code is used in several important places: the Btrfs and F2FS file systems use it for compression, the kernel's Crypto API offers it, and it compresses diagnostic data after crashes and panics.

## One version at a time

Kroah-Hartman is not jumping straight to the newest release. Instead, the patches move the code forward one upstream version at a time, from 1.1.3 to 1.1.4, then 1.2.0 and onwards through 1.2.3 from 2005, and further. Applying each version as its own step makes it easier to find the cause if something breaks, because developers can bisect the history and see exactly which update introduced a regression.

## A new maintainer

Kroah-Hartman, who maintains the stable kernel series and several subsystems, has also added himself as the kernel's zlib maintainer. He described the role modestly: "I'm not "maintaining" the code, but I'll be responsible for syncing the in-kernel version with the upstream zlib changes."

According to Phoronix, the kernel's copy had received little attention for a long time. That is a common pattern for code that works well enough. But an old copy misses bug fixes and security fixes made upstream over almost three decades, and every difference between the two makes future syncing harder.

## What users will notice

Probably very little at first. Phoronix did not report any performance figures for the update. The main benefit is maintenance: once the kernel tracks upstream zlib, future fixes can flow in with much less work. Users of Btrfs or F2FS compression should see the change arrive with Linux 7.5, which is expected in the first months of 2027.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Zlib-Update), 6 December 2026
