---
title: "Experimental compiler gets through a Linux kernel in 0.57 seconds on an RTX 3090"
description: "gpucc runs almost the whole job of a C compiler on the graphics card. The kernel boots in a virtual machine, but the resulting code is slower than GCC's."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, programming, linux, nvidia]
date: 2026-12-29 07:27
image: /articles/gpucc-c-compiler-on-gpu/share.jpg
---

An experimental C compiler called gpucc can turn 1.46 million lines of Linux kernel code into machine code in 0.57 seconds on a GeForce RTX 3090. Wccftech reported on the open source project on December 28. Its author, GitHub user kklemon, wrote it in CUDA, Nvidia's programming system for graphics cards.

A compiler translates source code into instructions a processor can run. This normally happens on the main processor. In gpucc, the graphics card does almost all of it, from reading the text to producing finished x86-64 object files.

## The measurements

The author compared gpucc with GCC, the standard compiler for Linux, on 31 virtual cores of an AMD EPYC 7H12 server processor:

- SQLite 3.47: 62.8 milliseconds against 3.84 seconds, or 61 times faster
- FFmpeg 7.1: 215 milliseconds against 7.49 seconds, 35 times faster
- Linux 6.12.6 for one processor: 246 milliseconds against 11.55 seconds, 47 times faster
- Linux 6.12.6 for several processors: 567 milliseconds against 27.60 seconds, 49 times faster

The last test covered 1,648 files. The finished kernel started in QEMU, a program that simulates a computer. With SQLite, the results of database queries matched exactly.

## Why the comparison is not even

The kernel tests with GCC used the `-O2` setting. It tells the compiler to spend extra time on making the program faster. gpucc does not do this kind of work. Its output runs roughly two to seven times slower than GCC's `-O2` code in heavy calculations, according to the project page, and is closer to unoptimized `-O0` code.

The times also assume that gpucc is already running in the background. From a cold start, the larger kernel takes about 1.10 seconds, which is still very fast.

All figures come from the author. We found no independent measurements.

## What still runs on the processor

About 92% of the kernel's functions are translated entirely on the graphics card. The rest contain complicated assembly code and are handled by the main processor. So is linking, the step that joins the pieces into one program.

The project page calls gpucc "experimental, very early-stage" and says it is "not a drop-in production replacement for GCC or Clang." Support for the C language is incomplete, there is no debug information, and error messages are minimal. It works only with Nvidia cards.

## Why it is interesting

Compiling was long considered a poor fit for graphics cards. They are good at doing the same thing thousands of times in parallel, while a compiler has to make many small, dependent decisions. The project shows that much of the work can be divided up after all.

Linking on the graphics card, better optimization and possible support for AMD cards are on the list of plans. None of them has a date.

## Why it matters for your business

Nothing changes in your projects for now. If your team loses time waiting for builds, there are proven steps to try first: a compiler cache such as ccache, building only what has changed, and a faster build server. Measure how long a typical build takes before you spend money on hardware.

The code is free under the MIT license, so developers can study it and try it on a test machine with Linux and an Nvidia card.

Sources: [Wccftech](https://wccftech.com/nvidias-rtx-3090-compiles-1-46-million-lines-of-linux-kernel-code-in-just-0-57-seconds-nearly-49x-faster-than-amds-epyc-cpu/), [gpucc on GitHub](https://github.com/kklemon/gpucc)
