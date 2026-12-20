---
title: "Pending Linux patches make Snapdragon X2 Elite Extreme 27% faster in Phoronix tests"
description: "Phoronix tested a Linux-Next kernel with community patches on an ASUS Zenbook A16 and measured a 27% geometric mean gain over Linux 7.3."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Collection of historical processors"
coverCredit: "Photo: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-news, linux, hardware, qualcomm]
date: 2026-12-20 07:22
image: /articles/snapdragon-x2-linux-gains/share.jpg
---

Linux on Qualcomm's fastest laptop chip is getting noticeably quicker before the code even reaches the mainline kernel. Phoronix founder Michael Larabel benchmarked an ASUS Zenbook A16 with the Snapdragon X2 Elite Extreme on a Linux-Next kernel plus community patches, and published the results on December 18. Across the test suite, performance rose 27% by geometric mean compared with the Linux 7.3 kernel used in earlier tests.

## The test setup

The earlier baseline ran on Ubuntu 26.10 with Linux 7.3, using Canonical's kernel build for Qualcomm Snapdragon hardware. For the new round, Larabel used a Linux-Next snapshot from November 27, combined with the patches of the zenbook-a16-linux project on GitHub as of December 14. The charts label this kernel "Linux 7.4-Next." Intel and AMD laptops were re-tested on the same software setup so the comparison stays fair.

The test suite covered a wide range of workloads, including web browser and graphics tests, code compilation, video encoding, databases, HPC workloads, Zstd compression and Coremark.

## What the numbers show

The 27% geometric mean gain is the headline figure. With the new kernel, Phoronix says the Snapdragon X2 Elite Extreme is "well ahead of the Intel Core Ultra Series 3 (Panther Lake) laptops tested" and "right ahead of the popular AMD Ryzen AI 9 HX 370 laptop processor."

The chip does not win everywhere. AMD's Ryzen AI Max+ PRO 395 led several Zstd compression tests and Coremark, while the Snapdragon X2 Elite Extreme took most of the Zstd decompression tests.

Larabel summed up the direction on the first page of the review: "there are some significant performance gains coming down the pipe" for Snapdragon X2 on Linux.

## A slow road to mainline

Linux support for Snapdragon laptops has long trailed Windows. Qualcomm has been working to change that. In September 2026 it announced an early developer preview of Linux on the Snapdragon X2 series, and Phoronix has reported a steady flow of upstream patches since then, including support for three Snapdragon X2 Elite laptops headed for Linux 7.4 and a set of Qualcomm patches for the X2 Elite Extreme Zenbook A16 itself.

The patches used in this test are not merged yet. Larabel writes: "Hopefully these Snapdragon X2 kernel patches will all be aligned for upstream in Linux 7.5~7.6." Until then, the gains require a custom kernel built from Linux-Next and the community patch set.

"If this keeps up, Snapdragon X2 on Linux could be quite interesting as we move into 2027," Larabel adds.

## What it means for you

If you own a Snapdragon X2 laptop and run Linux, the current distribution kernel leaves a lot of performance on the table. Enthusiasts can try the zenbook-a16-linux patches now, with the usual risks of a development kernel. Everyone else can expect a sizable speed boost once the code lands in a stable release and their distribution ships it. For buyers comparing Arm and x86 laptops for Linux, the results suggest the gap in software support is closing, but certified, plug-and-play Snapdragon Linux laptops are still a 2027 story.

Source: [Phoronix](https://www.phoronix.com/review/snapdragon-x2-linux-next), [Phoronix (conclusion)](https://www.phoronix.com/review/snapdragon-x2-linux-next/7)
