---
title: "First Linux patch appears for Intel Wildcat Lake R"
description: "Rumours point to a Wildcat Lake refresh in 2027 on Intel's 18A-P process."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Silicon wafer with rainbow reflections"
coverCredit: "Photo: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-news, hardware, chips, linux]
date: 2026-12-06 22:15
---

The first Linux kernel patch that mentions Intel's "Wildcat Lake R" processors has appeared, Phoronix reported on 6 December. The patch adds the chips to the IGEN6 EDAC driver, which detects and reports memory errors on Intel's integrated memory controllers.

## A small patch with a big hint

The change itself is tiny. It adds one device ID so that the EDAC driver recognises the new chips. It has been picked up into the edac-for-next tree in the ras.git repository and is expected to land in the Linux 7.5 merge window. That means it will not show up in the current stable kernels.

What makes the patch interesting is the name. Intel has not announced Wildcat Lake R. An earlier version of the patch described it as a refresh that shares the memory subsystem of the existing Wildcat Lake chips. The final version dropped that wording, so it is not certain whether the R stands for a refresh or for a ruggedized variant. Intel has used R in that second sense for Panther Lake R, a version of Panther Lake for harsh environments that appeared in Linux patches earlier this year.

## What Wildcat Lake is

Wildcat Lake is Intel's smaller, cost-optimised platform, sold as Core Series 3 below the Panther Lake based Core Ultra Series 3. It is built on Intel's 18A process and uses the same Cougar Cove performance cores and Darkmont efficient cores as Panther Lake, but with fewer CPU cores, no NPU and smaller graphics. The current chips use a layout of two performance cores and four low-power efficient cores.

## The refresh rumours

Rumours about a Wildcat Lake refresh go back a year. In December 2025 the leaker Jaykihn wrote on X that "Wildcat Lake Refresh will contain both 2+0+4 and 4+0+4 WCL configurations", meaning a new version with four performance cores. Later reports put the refresh in 2027 on Intel's improved 18A-P process, possibly with vPro business features. None of this is confirmed.

Intel usually adds Linux support for new chips months before launch, so the patch fits a release in 2027. The leak was covered by [Wccftech](https://wccftech.com/intel-wildcat-lake-refresh-cpus-feature-6-8-core-chiplet-design-entry-level-pcs/), and the patch by [FOSS Wire](https://fosswire.org/news/first-linux-kernel-patch-adds-intel-wildcat-lake-r-support-t).

Source: [Phoronix](https://www.phoronix.com/news/Intel-Wildcat-Lake-R-Linux), 6 December 2026
