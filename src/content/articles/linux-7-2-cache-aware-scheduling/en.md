---
title: "Linux 7.2 adds cache-aware scheduling and faster ext4 and Btrfs"
description: "More than 2,100 people contributed, and over 13,000 lines of i486 emulation code were removed."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, kernel]
date: 2026-08-17 02:15
---

Linux 7.2 is out. The new kernel was released on Sunday 16 August 2026 after a nine-week development cycle, and OMG! Ubuntu reported on it the same day. More than 2,100 people contributed code. The headline changes are cache-aware scheduling, faster file systems and a large clean-out of old code.

## Keeping threads near their cache

The most talked-about new feature is cache-aware scheduling. Modern AMD and Intel processors often split their cores into several groups, each with its own shared cache. When the scheduler moves threads of one program between these groups, the data they share has to travel back and forth, a problem known as cache bouncing. Linux 7.2 tries to keep threads of the same process on cores that share a cache. It stops doing so when a process uses more than 25% of CPU time or more than a third of a cache domain's load, so one busy program cannot crowd out everything else. Processors with multiple cache domains gain the most.

## Faster storage and memory

File systems got broad speed-ups. Btrfs now enables large folios by default, and direct I/O no longer runs serially, which raises write speeds by up to 59%. New writeback limits add another 15% to sequential writes. Ext4 removes lock contention and deadlocks in its fast commit feature under heavy load, and small random 4K reads on NVMe drives with io_uring polling are about 5% faster. exFAT writes are up to 87% faster under heavy load after a switch to iomap, and the NTFS driver supports Windows symbolic links.

Changes to the MGLRU memory reclaim code gave up to about 30% more throughput in a MongoDB benchmark and fewer unexpected out-of-memory kills. A locking fix for pipes brings gains of 6 to 28% in some workloads.

## Old code removed

The kernel dropped more than 13,000 lines of i486 CPU emulation code, a 40-year-old driver for Hercules graphics cards, AppleTalk networking and the ISA and PCMCIA ARCnet drivers. A fairer GPU scheduler was reverted at the last minute after it caused slowdowns on some AMD graphics cards. LWN counted that about 5% of commits in this release carry an "Assisted-by" tag, which marks the use of AI tools.

## New hardware

Hardware support includes server support for AMD's Zen 6 EPYC processors, initial HDMI 2.1 FRL support in the AMDGPU driver, the 12-inch Surface Pro, MediaTek MT7927 Wi-Fi 7 cards, Realtek 10 Gbps USB adapters, the back buttons of the DualSense Edge controller and a OneXPlayer handheld driver contributed by Valve. A new USB4STREAM protocol allows direct device-to-device transfers over USB4 and Thunderbolt cables.

## What comes next

The merge window for Linux 7.3 is now open. Canonical says Linux 7.2 is the target kernel for Ubuntu 26.10, and Ubuntu 26.04 LTS users should receive a newer kernel through the hardware enablement stack in early 2027.

Also reported by [Phoronix](https://phoronix.com/news/Linux-7.2-Released).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-7-2-cache-aware-scheduling-ext4-btrfs), 17 August 2026
