---
title: "AI-assisted GCC patches speed up old AMD FX chips by up to 6.5x in narrow tests"
description: "Four proposed compiler patches fix poor tuning for AMD's Piledriver and Excavator processors. The gains apply to specific loops, not to the whole computer."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processor module with its heat spreader"
coverCredit: "Photo: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-news, linux, compilers]
date: 2026-12-25 07:14
image: /articles/gcc-bulldozer-ai-patches/share.jpg
---

More than a decade after AMD's Bulldozer-family processors shipped, a developer has found ways to make compiled code run faster on them. Laurent Wandrebeck posted four patches for the GNU Compiler Collection (GCC) on December 23, after searching the compiler's code with the help of an AI assistant. The best single result is a 6.5-fold speedup, in one test loop.

## Found in a home lab

Wandrebeck runs AMD machines of this generation at home and measured the patches on two of them, a Piledriver-based FX-8370E and an Excavator-based A10-8770E. The mailing list post does not name the AI assistant. It says that every change was timed on real hardware, and that ideas without a measurable gain were dropped.

The patches add no new processor instructions. They stop GCC from choosing existing ones that these chips handle slowly.

## What the four patches do

- **Aligned 256-bit stores (Piledriver):** large memory writes are split into two smaller ones. Store loops ran 3.1 to 5.4 times faster.
- **Masked stores (Piledriver):** GCC avoids vectorizing loops that need this slow instruction. One test ran 6.5 times faster.
- **Floating-point operations (Bulldozer family):** better parallel use of vector math brought up to 2.2 times faster reductions.
- **Gather instructions (Excavator):** these are no longer used for vectorization. The result was 1.47 times faster code at the -O2 setting and 1.93 to 2 times faster at -O3, on a set of 38 test cases.

## Do not expect a faster PC

The figures come from the author's own tests and describe selected loops. Wccftech stresses that they do not point to an overall performance boost and that users should not expect a noticeably faster system. Programs also have to be compiled with tuning for these processors to benefit at all.

Other computers are not affected. "Code generated for non-bdver targets is unchanged," the post says, using GCC's internal name for the processor family. The series was regression-tested on Intel Xeon and AMD EPYC machines with no new failures.

## What comes next

The series is already in its fourth version, revised after comments that came through Sashiko, a review system for GCC patches. It has not been accepted yet. Phoronix leaves open whether it will be ready for GCC 17.1, which is expected next spring. That release will also bring [support for future Intel processors](/articles/gcc-17-avx10-3-razor-lake/).

## What it means for you

If you still use an FX or a similar AMD chip and install ready-made software, you will probably notice nothing. The patches are interesting mainly for people who compile their own programs for this hardware, for example on a home server. They also show a practical use of AI assistants: finding weak spots in old code that few people look at, with a human measuring every suggestion.

Sources: [Phoronix](https://www.phoronix.com/news/AMD-Bulldozer-AI-GCC-Patches), [GCC mailing list](https://gcc.gnu.org/pipermail/gcc-patches/2026-December/746177.html), [Wccftech](https://wccftech.com/amd-piledriver-cpus-like-the-fx-8370e-gain-up-to-6-5x-in-specific-tests-with-proposed-gcc-patches/)
