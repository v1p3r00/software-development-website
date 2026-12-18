---
title: "Geekbench leak shows 22-core AMD Medusa Point APU with 192 MB of L3 cache and Radeon 960M"
description: "An engineering sample of AMD's Zen 6 Medusa Point scores 3,105 single-core and 21,277 multi-core in Geekbench 6, with a 4-CU RDNA 4m Radeon 960M."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processor module with its heat spreader"
coverCredit: "Photo: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-news, hardware, amd, processors]
date: 2026-12-18 07:20
image: /articles/amd-medusa-point-22-core-leak/share.jpg
---

An engineering sample of a high-end AMD Medusa Point processor has appeared in the Geekbench 6 database with 22 cores, 44 threads and 192 MB of L3 cache, Wccftech reported on 17 December 2026. The chip, built on AMD's Zen 6 architecture, is likely the first top-tier Medusa Point part to show up in a public benchmark. It pairs its CPU cores with an integrated Radeon 960M graphics unit.

## The CPU

The listing identifies the sample as "100-1000001709-21_N_QQ," tested on Windows 11 Home. It reports a base clock of 2.40 GHz and a boost of up to 3.9 GHz, although the sample peaked at 3.4 GHz during the run. That is typical for early engineering silicon.

The 22-core, 44-thread configuration matches earlier reports that the top Medusa Point Ryzen 9 models could offer up to 22 cores on a single chip. Wccftech notes that the core layout shown in Geekbench seems incorrect, so the exact split between core types is not clear from this entry.

The 192 MB of L3 cache is three times the L3 of the Ryzen AI Max+ Pro 495, according to Wccftech.

## Benchmark results

The sample scored:

- 3,105 points in the single-core test,
- 21,277 points in the multi-core test,
- 27,046 points in the OpenCL GPU test.

For comparison, a GMKtec EVO X2 mini PC with a Ryzen AI Max+ 395 at 120 W scored 20,968 in multi-core, and an Asus ProArt GR1X with Nvidia's RTX Spark at 140 W scored 19,895. In single-core, the ProArt system was slightly ahead at 3,113. Wccftech warns that these are early results, that Geekbench does not scale well at high core counts, and that the comparison systems were tested under different conditions and with a newer Geekbench version.

## The Radeon 960M

The integrated GPU is listed as Radeon 960M with four compute units on an RDNA 4m architecture, running at 2,800 MHz. Its device name, GFX115E, matches an entry found in AMD's HIP-RT library.

With only four compute units, the 960M scored about 5% higher than the Radeon 780M, which has 12 RDNA 3 units. It was about 2.1 times faster than the Radeon 840M with four RDNA 3.5 units and about 1.33 times faster than the eight-unit Radeon 860M. The larger Radeon 880M and 890M still lead with 32,523 and 37,736 points.

## Context

Medusa Point is AMD's planned Zen 6 mobile platform for laptops. AMD has not announced launch dates or official specifications. A separate, larger Medusa Halo design is expected to offer much stronger integrated graphics.

## What it means for you

If the final chips keep this core count and cache, high-end Medusa Point laptops could match the multi-core scores of today's Ryzen AI Max+ 395 systems running at 120 W. The four-unit iGPU is far smaller than the graphics in AMD's current Strix Halo chips, so buyers who want strong integrated graphics will likely need to wait for Medusa Halo. All numbers come from a single engineering sample and can change before launch.

Source: [Wccftech](https://wccftech.com/amd-medusa-point-ryzen-apu-22-core-44-thread-192-mb-cache-radeon-960m-leak/)
