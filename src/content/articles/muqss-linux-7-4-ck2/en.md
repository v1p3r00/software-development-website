---
title: "Con Kolivas releases Linux 7.4-ck2 with an updated MuQSS scheduler for desktops and gaming"
description: "The new patches fix wrong readings of processor load that affected frequency control. The code stays outside the official Linux kernel."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-30 07:24
image: /articles/muqss-linux-7-4-ck2/share.jpg
---

Con Kolivas released a new set of Linux kernel patches on December 29, 2026. Linux 7.4-ck2 contains version 0.33 of the MuQSS scheduler and is made for the stable Linux 7.4 kernel, Phoronix reports.

A scheduler is the part of the kernel that decides which program may use the processor and for how long. When a computer is busy, its decisions affect whether the mouse, a game or a video keeps running smoothly.

## What this version fixes

The main change concerns the way processor load is measured. The kernel uses this figure to choose the processor's clock speed. If the load is misread, the chip may run at the wrong speed for the work it has to do.

According to Phoronix, the errors appeared with two components:

- **schedutil**, which sets the clock speed based on data from the scheduler
- **Intel P-State in passive mode**, a driver for Intel processors that in this mode leaves the choice of speed to such general kernel tools

The patches were also moved onto the current upstream Linux 7.4 code. The announcement was sent to the kernel mailing list.

## A return after ten years

Kolivas worked on kernel patches for years, with the aim of making desktop and mobile devices respond faster. An earlier scheduler from this work developed into MuQSS. Kolivas then stopped, for lack of time.

The return came on August 17, 2026 with Linux 7.2-ck1. In that announcement Kolivas said it had been "10 years since I originally abandoned the patchset for time reasons." AI language models were given as the reason for coming back: "LLMs have made merging and development infinitely easier."

The August version was already more than a simple update. It added support for treating fast and efficient cores differently on Intel's hybrid processors, and it takes reading and writing of data into account when dividing processor time.

## Why it is not in the official kernel

Kolivas does not plan to submit the code to the main Linux kernel and intends to maintain it alone. Phoronix connects this with frustration over mainline kernel development in the past two decades.

This has consequences for users. The patches must be adapted to every new kernel version, and that depends on one person. Most distributions will not include them by default.

Neither of the two Phoronix reports contains benchmark results. In August the site said it would test the patches on modern hardware. Until such measurements are published, a gain in speed or smoothness remains the goal of the project and not a proven result.

## What it means for you

If your Linux computer runs well, you do not need to do anything. Your distribution's standard kernel is the safer choice, because it gets security fixes automatically.

If you like to experiment, keep these points in mind:

- Install the patched kernel next to the standard one, so that you can choose the old one at startup.
- Compare both with the same game or task, and note frame times and not only average speed.
- Do not use it on a server or work computer without a way back.
- Check regularly for updates, since security fixes for a kernel you built yourself will not arrive on their own.

Source: [Phoronix](https://www.phoronix.com/news/MuQSS-Linux-7.4-ck2), [Phoronix, August 2026](https://www.phoronix.com/news/Con-Kolivas-Linux-Patches-2026)
