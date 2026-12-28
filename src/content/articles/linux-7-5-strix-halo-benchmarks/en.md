---
title: "Early Linux 7.5 benchmarks show small gaming gains and faster kernel tests on AMD Strix Halo"
description: "Phoronix compared a half-finished Linux 7.5 with 7.4 on an HP ZBook Ultra G1a. Light games gained 2 to 3 percent, heavy graphics tests did not change."
cover: "/images/library/lib-hw-minipc/cover.webp"
coverAlt: "Mini PC small enough to hold in one hand"
coverCredit: "Photo: VIA Gallery from Hsintien, Taiwan / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZOTC_ZBOX_mini-PC_-_In_Hand_(5763974959).jpg"
tags: [it-news, linux, hardware]
date: 2026-12-28 07:08
image: /articles/linux-7-5-strix-halo-benchmarks/share.jpg
---

The first benchmarks of Linux 7.5 show modest gains over Linux 7.4 on AMD's Strix Halo platform. Michael Larabel of Phoronix published the results on December 27, while the merge window, the period when new code enters the kernel, was only half over.

The clearest gains came in small tests of the kernel itself. Light games ran slightly faster, and demanding graphics tests stayed level.

## The test machine

Phoronix used an HP ZBook Ultra G1a laptop with the AMD Ryzen AI Max+ PRO 395 processor. This chip combines the CPU and a large integrated graphics unit, and it is popular in mobile workstations and compact PCs.

Two kernels were compared on the same laptop. One was the current stable Linux 7.4 series. The other was a development snapshot of Linux 7.5 taken on December 24.

## Games: 2 to 3 percent

Wccftech lists the frame rates from the Phoronix charts. Both games are open source and ran at 2880 x 1800 pixels.

- Xonotic 0.8.6: 409.10 frames per second on Linux 7.5, 399.18 on 7.4. That is about 2.5 percent more.
- Unvanquished 0.56.1: 742.2 frames per second on Linux 7.5, 721.9 on 7.4. That is about 2.8 percent more.

Nobody will see that difference on a screen at such high frame rates. In heavier graphics tests, where the graphics unit sets the limit, Phoronix found no real change.

That pattern gives a hint about the cause. Phoronix suggests that the gains may come from work on the CPU scheduler, the part of the kernel that decides which task runs on which core, and not from the AMD graphics driver.

## Networking and kernel tests

Linux 7.5 also did better in network tests. The fireperf tool, run with 16 parallel connections, showed gains when the laptop was sending as a client and receiving as a server. The sockperf throughput test improved slightly.

The Stress-NG tests stood out. They repeat one narrow kernel task many times, such as passing messages between programs, handling semaphores, mapping memory or moving data through pipes. Larabel describes "some very nice" gains here, and reports no regressions on this system.

These tests are useful for kernel developers, because they isolate a single function. They say less about daily work, where a program spends only a small part of its time on any one of these operations.

## How much weight to give the numbers

This is one laptop, one processor and an unfinished kernel. Code was still being added when the snapshot was taken, and weeks of bug fixing follow the merge window. Results can move in both directions before the release.

Phoronix plans complete Linux 7.5 benchmarks in the new year. The stable version is expected by the end of February 2027.

## What it means for you

If you own a Strix Halo laptop or mini PC, there is no reason to install a development kernel for a gain of 2 to 3 percent. Stay on the kernel your distribution supports and wait for the stable release.

Two groups have more reason to follow the next round of tests. One is people who run network-heavy services on this kind of hardware. The other is anyone whose software constantly passes small messages between processes. For them, a test with their own workload after the February release will say more than any published chart.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Early-Benchmarks), [Wccftech](https://wccftech.com/linux-7-5-boosts-amd-strix-halo-in-gaming-networking-and-cpu-workloads/)
