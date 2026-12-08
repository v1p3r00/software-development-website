---
title: "Linux 7.4-rc6 adds a workaround for Micron 2100 and UMIS SSDs"
description: "The release candidate carries many NVMe fixes, including one for the Micron 2100 and UMIS AM6B0 drives."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, kernel, hardware]
date: 2026-12-06 14:45
---

Linux 7.4-rc6 brings a set of NVMe storage fixes, including workarounds for two SSDs that misbehave: the Micron 2100AI/AT and the UMIS AM6B0. The fixes came in through the NVMe pull request that maintainer Keith Busch sent on 3 December and were merged for the sixth release candidate, Phoronix reported on 6 December.

## A drive that hangs the system

The more serious case is the UMIS AM6B0. According to the patch by Luke Macken, the drive "accesses memory past the end of a PRP list that completely fills a 256 byte small pool block." PRP lists are tables in memory that tell the drive where to read or write data. When such a block is the last one on its memory page, the drive's stray access lands on the next page. If that page is not mapped, "no IOMMU fault is logged" and the system simply hangs. The bug was reported on a ThinkPad T14s Gen 7, where the hang showed up as RCU stall warnings in the kernel log.

The fix adds a new quirk, NVME_QUIRK_DMAPOOL_ALIGN_512, that the kernel applies only to this drive. Quirks like this let Linux work around firmware bugs in specific devices without changing behaviour for everyone else.

## Micron's drives

The second quirk, NVME_QUIRK_APST_BUF_512, was contributed by Bean Huo for the Micron 2100AI and 2100AT drives. Its name points to APST, the automatic power state transitions that NVMe drives use to save power when idle. The pull request summarises both changes as "PCIe quirks for Micron 2100AI/AT and UMIS AM6B0."

## More than quirks

The NVMe pull touched 23 files. Martin George sent four fabrics fixes that guard reconnect and timeout settings against overflow. Guixin Liu contributed the largest group, eleven commits for the NVMe target code, the FC target driver and multipath. Qiliang Yuan fixed multipath path activation and the delayed removal setting.

Block maintainer Jens Axboe said his fixes for rc6 were "a bit bigger than I would've liked," and added: "Expect only little bits going forward to close out the 7.4 kernel." The final Linux 7.4 is expected before Christmas. Fixes like these are usually also backported to stable kernels, so owners of the affected drives should get them in their distribution's kernel updates.

The pull request is on the [linux-nvme mailing list](https://lists.infradead.org/pipermail/linux-nvme/2026-December/069002.html), and the UMIS patch is [here](https://lists.infradead.org/pipermail/linux-nvme/2026-December/068919.html).

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.4-rc6-NVMe-Fixes), 6 December 2026
