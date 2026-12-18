---
title: "GCC 17 adds AVX10.3, ACEv2 and support for Intel's 2028 Razor Lake and Coral Rapids chips"
description: "Late merges bring new x86 AI and vector extensions plus -march=razorlake to GCC 17, whose first stable release, GCC 17.1, is expected around March 2027."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source, compilers, x86]
date: 2026-12-18 07:21
image: /articles/gcc-17-avx10-3-razor-lake/share.jpg
---

The GNU Compiler Collection has gained support for several upcoming x86 instruction set features and two future Intel processor families. Initial AVX10.3 support, the second version of the AI Compute Extensions (ACEv2), and targets for Intel's Razor Lake and Coral Rapids were merged into GCC 17, Phoronix reported on 17 December 2026. GCC 17.1, the first stable release of the series, is expected around March 2027.

## Late but expected

GCC 17's main feature development phase ended in November. Hardware enablement for new processors is often allowed to land later, because it does not affect existing targets and helps distributions ship compilers that are ready for new chips. Fedora 46 is expected to be among the first Linux distributions to ship GCC 17.

## AVX10.3 and ACEv2

AVX10 is Intel's converged vector instruction set, which replaces the patchwork of AVX-512 feature flags with numbered versions. Along with initial AVX10.3 support, GCC now includes five new intrinsic sets, among them AVX10_INT4_FP4 and AVX10_CVT_BF16, plus USER_DOITM. Phoronix does not describe each set in detail.

ACEv2 is the second version of the AI Compute Extensions. It was developed jointly by AMD and Intel within the x86 Ecosystem Advisory Group, the body the two companies set up to keep the x86 platform consistent. According to Phoronix, ACEv2:

- builds on the first ACE with a reduced-precision API,
- adds 4-bit formats and expands support for 8-bit formats,
- supports FP16, FP32 and FP64 modes.

Low-precision formats such as 4-bit and 8-bit numbers are central to running AI models efficiently, which explains why both CPU makers are adding them to x86.

## Razor Lake and Coral Rapids

Razor Lake is the successor to Intel's Nova Lake client processors and is expected in 2028. GCC enables it with the `-march=razorlake` flag. According to the patches, it exposes the same ISA capabilities as Nova Lake.

Coral Rapids is a server design that follows the next-generation Diamond Rapids Xeon processors, also expected in 2028. Its initial ISA list includes AVX-512 variants, AMX variants, APX_F, AVX10.1 and AVX10.2. It stops at AVX10.2, so AVX10.3 and ACEv2 are not part of it. Phoronix expects those to arrive with its successor, Iron Rapids. Intel posted the Razor Lake and Coral Rapids patches in November.

## No Zen 7 yet

On the AMD side, no patches for Zen 7 (`znver7`) have been published so far. That means GCC 17 is not expected to include a dedicated Zen 7 target.

## What it means for developers

Compiler support usually arrives years before hardware ships. Having these targets in GCC 17.1 means that Linux distributions released in 2027 and 2028 will already be able to build optimized code for Razor Lake and Coral Rapids on day one. Developers working on AI inference, math libraries and media code can start experimenting with the new intrinsics in emulators long before the chips exist.

## What comes next

GCC 17 now moves through its stabilization phase toward the 17.1 release around March 2027. LLVM and Clang usually add similar support in the same period.

Source: [Phoronix](https://www.phoronix.com/news/GCC-17-Adds-Razor-Lake-Coral)
