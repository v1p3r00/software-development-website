---
title: "DRBD gets a 15-year catch-up in Linux 7.5 with DRBD 9 support"
description: "A merge queued for Linux 7.5 adds about 62,000 lines to the kernel's DRBD driver, bringing mainline up to the DRBD 9 code Linbit ships out of tree."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe solid-state drive"
coverCredit: "Photo: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-news, linux, kernel]
date: 2026-12-17 07:19
image: /articles/linux-7-5-drbd-revived/share.jpg
---

The Distributed Replicated Block Device, better known as DRBD, is set for its biggest change in mainline Linux in more than a decade. A large overhaul of the driver has been merged into the block subsystem's "for-next" Git branch, lining it up for the Linux 7.5 merge window, Phoronix reported on Monday, 14 December.

DRBD mirrors a block device between two or more machines over the network. It is a common building block for high-availability storage: if one server fails, the other already holds a current copy of the data.

## What the merge brings

The new code adds DRBD 9.x compatibility to the in-kernel driver. According to Phoronix, the overhaul includes a TCP transport implementation, an abstraction of the transport layer, DAX/PMEM support for metadata access and "all the other DRBD 9 bits".

The size of the change shows how far the two code bases had drifted apart. The merge adds 61,956 lines of new code and removes 14,956 lines. The merge commit sits in block maintainer Jens Axboe's tree on git.kernel.org.

## Why the driver fell behind

DRBD entered the mainline kernel with Linux 2.6.33 in 2009. Since then, most development happened out of tree at Linbit, the company behind DRBD, which built its commercial DRBD 9 product line separately. The mainline driver stayed at the older 8.x generation, so users who wanted the newer features had to install Linbit's external kernel module.

The effort to close that gap has been public for most of 2026. Phoronix covered plans in March to land roughly 15 years of changes upstream. On the Linux kernel mailing list, Christoph Böhmwalder posted a 20-patch "DRBD 9 rework" series on 27 March. At the time it was aimed at Linux 7.1. Axboe asked for fixes to kerneldoc warnings and other small issues, and reported that one patch did not apply cleanly, so the work went through further revisions before landing now.

## What happens next

Code in the block "for-next" branch is staged for the next merge window. If nothing goes wrong during review, DRBD 9 support will ship with Linux 7.5. Exact release timing for 7.5 is not yet set, and large merges can still be held back if problems appear.

For distributions, an in-tree DRBD 9 would mean one less out-of-tree module to build and keep in sync with every kernel update. For Linbit, it means less duplicated maintenance between its own releases and mainline.

## What it means for you

- If you run DRBD clusters on the external Linbit module, check how your distribution plans to handle the switch once Linux 7.5 kernels arrive. Mixing in-tree and out-of-tree modules on the same host can cause confusion.
- Teams that avoided DRBD because the mainline version was outdated may find it easier to adopt once the newer code ships with standard kernels.
- Test failover and resynchronisation behaviour on a staging cluster before moving production nodes to a 7.5 kernel. A change of this size deserves a careful rollout.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-DRBD), [LKML](https://lkml.iu.edu/2604.0/05384.html)
