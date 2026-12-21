---
title: "Linux 7.5 removes BIOS memory corruption checker that has been broken since 2021"
description: "A Red Hat patch queued for Linux 7.5 deletes the x86 check for BIOS damage in low memory. It stopped working in Linux 5.13 and nobody noticed."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Motherboard with its components"
coverCredit: "Photo: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-news, linux, kernel]
date: 2026-12-21 07:13
image: /articles/linux-7-5-drops-bios-memory-checker/share.jpg
---

The Linux kernel is about to lose a debugging feature that quietly stopped working more than five years ago. A patch removing the x86 BIOS memory corruption checker is part of the x86 cleanup changes submitted for the Linux 7.5 merge window, Phoronix reported on Saturday, 19 December. The patch comes from Red Hat engineer Luiz Capitulino.

The checker was controlled by the `X86_CHECK_BIOS_CORRUPTION` build option and the `memory_corruption_check` boot parameter. When enabled, it watched the first 64 KiB of physical memory and scanned it every sixty seconds. The goal was to catch buggy BIOS firmware that wrote into low memory it did not own, for example during suspend and resume.

## Why it broke

According to the commit message of the second version of the patch, posted to the Linux kernel mailing list on 20 July, the feature works by reserving the first 64 KiB, filling it with zeros and checking it periodically. Two changes that landed in Linux 5.13 in 2021 moved memory reservations earlier in the boot process. One consolidated early memory reservations, and the other always reserves the first megabyte of RAM. Since then, that low memory is already reserved before the checker runs, so the check no longer does its job.

Capitulino writes that a fix through reordering might be possible but is not worth it, because the kernel never accesses that memory anyway. Phoronix also notes that nobody reported the breakage for more than five years, and that the value of the check on modern systems is highly doubtful.

## A long road to removal

The checker dates back to 2008, when kernel developers were dealing with laptops whose firmware damaged low memory across suspend and resume. It was always an opt-in debugging aid, which helps explain why its failure went unnoticed. A system with the option enabled simply stopped reporting problems, and that looked the same as having no problems at all. Over the years developers even discussed widening the scan to the first 640 KiB, a sign that the feature was once taken seriously.

Removing it has taken most of 2026. A first version of the patch appeared on the kernel mailing list in January, and the second, rebased version with an improved changelog followed in July before it was picked up for Linux 7.5.

## What the patch removes

The patch deletes 266 lines across nine files and adds none. The largest piece is `arch/x86/kernel/check.c`, a 187-line file that is removed completely. The change also strips the related Kconfig entries, the option from the 32-bit and 64-bit default configurations, a header with BIOS EBDA helpers and the documentation for the boot parameter.

The removal sits alongside many other Linux 7.5 changes that Phoronix has been tracking ahead of the merge window, which opens after the release of Linux 7.4.

## What it means for you

- If your kernel command line contains `memory_corruption_check`, remove it when moving to Linux 7.5. The option will no longer exist, and it has not done anything useful since Linux 5.13.
- Distribution and embedded kernel maintainers should drop `X86_CHECK_BIOS_CORRUPTION` from their configs to avoid warnings.
- Nothing changes for protection against faulty firmware in practice. The kernel already keeps the first megabyte of RAM reserved and does not use it.

Source: [Phoronix](https://www.phoronix.com/news/Linux-Dropping-BIOS-Mem-Check), [LKML patch v2](https://lkml.iu.edu/2607.2/08698.html)
