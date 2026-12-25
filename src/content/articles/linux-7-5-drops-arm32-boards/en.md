---
title: "Linux 7.5 cuts 54,000 lines of old 32-bit ARM code and adds first M5 and M4 Max support"
description: "Most remaining board files for ARM32 devices are gone from the kernel. New arrivals include Apple, Qualcomm, Rockchip, Ambarella and RISC-V chips."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Arduino board wired to a breadboard"
coverCredit: "Photo: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-25 07:12
image: /articles/linux-7-5-drops-arm32-boards/share.jpg
---

The next Linux kernel says goodbye to a large group of old 32-bit ARM devices. The code for ARM and RISC-V chips merged for Linux 7.5 removes about 54,000 lines, Phoronix reported on December 23. In the same step, the kernel gains initial support for Apple's M4 Pro, M4 Max and M5 chips and for a long list of other new processors and boards.

## What disappears

Most of the remaining ARM32 board files have been deleted. These files describe the hardware of one particular device directly in the kernel's source code. They date from the time before Device Tree, a separate data file that tells the kernel what the machine contains.

Two other groups are leaving after they were marked as deprecated earlier:

- ARM platforms without a memory management unit (NOMMU)
- chips based on the ARM1136r2 core

Linux without a memory management unit does not vanish entirely. According to Phoronix, m68k ColdFire and SuperH J2 platforms of this type are still maintained.

The timing is deliberate. [Linux 7.3 was named this year's long-term kernel](/articles/linux-7-3-lts/), so owners of the affected devices have a version that will be maintained until at least October 2028. That opened the way for the cleanup.

## Apple chips reach a console

Support for the M4 Pro, M4 Max and M5 is only a first step. The machines boot to a text console with minimal functions. We described the details in our earlier article on [Apple support in Linux 7.5](/articles/linux-7-5-apple-m4-m5-support/).

## Other new hardware

The whole package is about 50% larger than the one for Linux 7.4. Among the additions are:

- Qualcomm Maili with eight Oryon-3 cores, and the small single-core Kuno
- Rockchip RK3506 with three Cortex-A7 cores
- Allwinner A733, described as the company's fastest chip
- Ambarella CV75, the first chip from this computer vision specialist in the mainline kernel
- Tenstorrent Atlantis with eight Ascalon RISC-V cores

Two Snapdragon X2 computers, the ASUS Ascent QN10 and an HP OmniBook Ultra model, are supported too. For the Raspberry Pi, the driver of its power management chip is now part of the mainline kernel. There is also a new reboot mode for the firmware's A/B update scheme.

## What it means for you

Ordinary PCs and laptops are not affected by the removal, and neither are 64-bit ARM boards. New 32-bit chips such as the RK3506 are even being added, so ARM32 as a whole is not being dropped.

Check your hardware if you run an old ARM device, for example an industrial controller or an early development board, and you build its kernel yourself. If it relies on a board file, find out whether it has a Device Tree description. If it does not, Linux 7.3 is the branch to stay on, and its support period gives you time to plan a replacement.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-SoC)
