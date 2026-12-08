---
title: "AMD readies more RDNA5 support for Linux 7.5"
description: "The last AMDGPU feature batch before the merge window focuses on GFX13 and display updates."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, kernel, hardware]
date: 2026-12-05 15:15
---

AMD has sent its last planned batch of new features for its Radeon graphics drivers ahead of the Linux 7.5 merge window, and support for its next GPU generation, believed to be RDNA5, is again a main theme. Phoronix's Michael Larabel reported on the pull request on 5 December 2026.

## RDNA5 groundwork

The pull covers both AMDGPU, the kernel graphics driver, and AMDKFD, the part that handles compute work. As Phoronix put it, "AMD RDNA5 / GFX13 enablement remains one of the main themes for AMDGPU in Linux 7.5." Very early support for the GFX13 graphics block, which is believed to be RDNA5, is already queued in DRM-Next, the tree that collects graphics changes for the next kernel.

This latest batch adds a CWSR trap handler for GFX13 in the compute driver. CWSR stands for compute wave save and restore, a mechanism that lets the GPU pause and resume compute work. It also brings further updates for DCN 6, the display controller expected in RDNA5, and support for MES 13, the micro-engine scheduler that is also likely tied to the new generation. The compute driver gains GC 13 support as well.

AMD usually lands support for new GPUs in Linux months before the hardware reaches stores, so that distributions ship with working drivers by launch day. The amount of GFX13 work in 7.5 suggests that preparation is well under way.

## Fixes for current and older hardware

Not everything is about future chips. The display code gets gamma optimisations, diagnostics updates, bandwidth updates and i2c fixes. Other changes cover TMZ, GPUVM, GC 12.x and GC 9 fixes, a UALink fix, PSR and Replay improvements for panel self-refresh, OTG fixes for multiple streams, SR-IOV updates for virtualisation, runtime power management and suspend fixes, and cursor fixes. There are also various fixes for older Macs and some removal of dead code.

On the compute side, the list includes profiler, reset, CRIU, SVM and SDMA fixes.

## Timing

The pull arrived just before Linux 7.4-rc6, due the following day. DRM-Next normally stops taking new features around the rc6 stage of the current cycle, so this is the final feature drop for 7.5 from AMD. After that, only fixes go in.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Last-AMDGPU), 5 December 2026
