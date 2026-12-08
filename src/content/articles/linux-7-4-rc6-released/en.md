---
title: "Linux 7.4-rc6 is out, final release expected before Christmas"
description: "Linus Torvalds released the sixth release candidate. The stable kernel is planned for late December."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, kernel]
date: 2026-12-07 06:15
---

Linus Torvalds released Linux 7.4-rc6, the sixth release candidate of the next kernel version, on 6 December. According to Torvalds, "things are beginning to settle." The release is smaller than rc5 but still unusually large for a sixth candidate, and the final Linux 7.4 is expected just before Christmas if the schedule holds.

## A cycle shaped by AI-found bugs

The 7.4 cycle has been big from the start. Its merge window brought in almost 20,000 commits, against roughly 15,000 in a normal cycle. Much of the extra work comes from bug reports and fixes found with AI tools. After rc2 in November, Torvalds wrote: "And yes, much of this was driven by various AI fixes. I think I'll stop repeating that, and we can just take it for granted." Phoronix described rc5 as "another huge RC" because of all the AI activity.

There are signs the wave is turning. In November, BPF maintainer Alexei Starovoitov reported that his subsystem now fixes bugs faster than new reports arrive, and Torvalds said "we may be starting to see the tide starting to turn," although most other areas have not reached that point yet.

## What rc6 fixes

The fixes cover much of the kernel. On the driver side there is work on AMD and Intel graphics, MediaTek and ARM platforms, Ethernet, Wi-Fi and IEEE 802.15.4 networking, and audio fixes for an HP Pavilion 14 mute LED, Lenovo ThinkPad T440 and T450 laptops and the SPDIF output of an older MacBook Pro. Networking fixes touch TCP, MPTCP, IPv6, Netfilter and IPsec. Btrfs, XFS, SMB and NVMe storage received fixes, as did memory management, io_uring, KVM, BPF and the sched_ext scheduler framework.

Block maintainer Jens Axboe said his fixes were "a bit bigger than I would've liked," and added: "Expect only little bits going forward to close out the 7.4 kernel." The NVMe pull added quirks for Micron 2100 and UMIS AM6B0 SSDs and fixes for several NVMe drivers.

## Holiday schedule

Torvalds has already planned around the holidays. He wrote that "the next merge window will be a very leisurely one and I expect to drag my feet because I have family around." He asked maintainers to "Line everything up *before* xmas," so that everyone can "just close up shop" over the break. Many in the community also expect 7.4 to become a long-term support release, which adds to the pressure to get it right.

Read the [LWN summary of the announcement](https://lwn.net/Articles/1111669/). Also reported by [Ubunlog](https://ubunlog.com/linux-7-4-rc6-reduce-su-tamano-pero-sigue-siendo-una-version-candidata-muy-grande/).

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.4-rc6), 7 December 2026
