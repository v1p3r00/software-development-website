---
title: "Free tool wakes up disabled cores in some GTX 1650 cards, up to 2,304 in one test"
description: "Nvidia sells the GTX 1650 with 896 CUDA cores. Owners report 1,536 or 2,304 after an unlock, and the result depends on which chip is under the cooler."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware, modding]
date: 2026-12-31 07:29
image: /articles/gtx-1650-cuda-unlock-tool/share.jpg
---

Owners of the Nvidia GeForce GTX 1650, an entry-level graphics card, report that a free tool has switched on processing units which Nvidia had disabled. In the most extreme case, published on GitHub on December 30, 2026, a card went from 896 CUDA cores to 2,304, the same number as an RTX 2070. Another owner reached 1,536. The results come from users, and Notebookcheck, which reported on the larger unlock, did not test it.

## Why the numbers differ

Nvidia has sold the GTX 1650 with three different chips. All of them leave the factory with 896 active cores, but the chips themselves are not the same size:

- **TU117:** 1,024 cores at most, because the chip has no more
- **TU116:** up to 1,536 cores
- **TU106:** up to 2,304 cores, the chip also used in the RTX 2060 and RTX 2070

This explains only part of the difference. The 1,536-core card described by Wccftech, an MSI model owned by Reddit user Bigmares, also has a TU106. The full unlock of that chip came in a test version of the tool on December 30.

## What the tool does

The program is called NV UEFI Unlocker. It starts from a USB stick before the operating system and changes the settings of the chip. The card itself is not modified permanently, so the process has to be repeated after every restart. We wrote about it earlier because of [its effect on AI computing](/articles/nv-uefi-unlocker-rtx-tensor/), and a similar experiment recently added [256 cores to an RTX 4080](/articles/rtx-4080-hidden-cuda-cores/).

Secure Boot has to be off, unless the user signs the program for their own computer. The author of the GitHub report later got it running that way.

## How much faster it gets

GitHub user ZuzeTt, who has the 2,304-core card, published these results from a Linux computer:

- raw FP32 computing rose from 3.24 to about 6 TFLOPS
- a second FP32 test rose by 32%
- an FP16 test that uses the tensor cores went from 0.41 to 16.33 TFLOPS
- a Blender scene rendered 14% faster

The gap between the first and the last figure is telling. The card still has 4 GB of memory and a 90 W power limit, and those hold it back in real work. No games were tested on it.

For the TU116 version, the YouTube channel NJ Tech tried ten games at 1080p. It reported average frame rates 20 to 35% higher, according to Notebookcheck.

## The risks

Some units were switched off because they are faulty. Enabling them can cause crashes or wrong results. ZuzeTt did not test sleep mode or long-term stability, and the full unlock has so far been reported on one card only.

## What it means for you

The free program GPU-Z shows which chip your GTX 1650 has. With a TU117 there is little to gain. With a TU116 or TU106 the experiment may be interesting on a spare computer, but wait for a stable version before trying it on a machine you need every day. Do not pay extra for a used card because a seller promises an unlock.

Source: [Notebookcheck](https://www.notebookcheck.net/Free-tool-unlocks-all-2-304-CUDA-cores-on-an-Nvidia-GTX-1650-as-many-as-the-RTX-2070-has.1492325.0.html), [GitHub](https://github.com/physicsdolphin/nv-uefi-unlocker/issues/449), [Wccftech](https://wccftech.com/nvidia-gpu-unlocking-craze-continues-gtx-1650-gets-71-more-cuda-cores-rtx-4050-laptop-gpu-doubles-ai-compute-throughput/)
