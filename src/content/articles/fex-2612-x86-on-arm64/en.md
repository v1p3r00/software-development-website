---
title: "FEX 2612 speeds up x86_64 games on ARM64 Linux"
description: "The emulator, used by the Steam Frame, gets further JIT improvements."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, gaming, open-source]
date: 2026-12-05 13:45
---

FEX 2612, the last release of the year for the open-source emulator that runs x86 and x86_64 Linux programs on ARM64 hardware, is out. Phoronix reported the release on 5 December 2026. FEX is widely used to run Windows and Linux games built for Intel and AMD processors on ARM machines, often together with Wine and Proton.

## New instructions and faster code

The release teaches FEX's JIT, the part that translates x86 code into ARM64 code at run time, several new instruction sets. It adds AVX-IFMA, AVX-VNNI-INT8 and AVX-VNNI-INT16. AVX-IFMA only works on processors with SVE, ARM's scalable vector extension. A new contributor, credited on GitHub as pthariensflame, wrote this work.

The release notes name one large speed gain: a peephole optimisation for SHA1 hashing code that gives a "near 2x perf uplift" for that workload. A PSHUFD shuffle and SVE division were also optimised. Several decoding bugs and a bug that made the stack grow without limit were fixed.

## Better for 32-bit Windows games

A good part of the work targets WOW64, the layer that runs 32-bit Windows programs on 64-bit systems. FEX now supports AVX there and handles synchronous faults without extra overhead, which the developers say helps 32-bit games that use anti-tamper protection. A system call fix and the removal of reserve-only memory tracking, which had hurt some games, are also part of the update. On Linux, FEX no longer uses up 8 MB of the 32-bit guest address space.

## Hardware and setup

FEX 2612 exposes ARM64 identification registers through CPUID, fixes the processor count and adds support for CPUID faulting. On Qualcomm's Snapdragon X2 Elite, with its Oryon cores, it uses a software fallback for the RDSEED random number instruction. A first-run problem in FEXRootFSFetcher, which could report a missing root file system because it wrote its config before the XDG config folders existed, is fixed. Nix users get a flake and a NixOS module.

## Why it matters

ARM laptops and handhelds keep getting faster, but most games are still compiled for x86. Tools such as FEX close that gap on Linux, the same way Rosetta 2 does on macOS and Prism on Windows. Monthly FEX releases have steadily added instruction support and speed, and each one makes more games playable on ARM hardware.

The full list of about 60 changes is on the project's [GitHub release page](https://github.com/FEX-Emu/FEX/releases/tag/FEX-2612).

Source: [Phoronix](https://www.phoronix.com/news/FEX-2612-Released), 5 December 2026
