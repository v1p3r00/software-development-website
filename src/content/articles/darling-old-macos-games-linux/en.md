---
title: "Darling now runs MacPaint 1.0, classic Mac OS apps and older Mac games on Linux"
description: "The open-source Darling project added PowerPC and 68k support, ARM64 apps on x86-64 hosts and nightly builds, with LLM help speeding up the work."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Collection of 8-bit home computers from the 1980s"
coverCredit: "Photo: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-news, linux, open-source, compatibility]
date: 2026-12-21 07:19
image: /articles/darling-old-macos-games-linux/share.jpg
---

Darling, the open-source project that runs unmodified macOS software on Linux, has made a jump in what it can launch. In two blog posts this month, on 3 and 18 December, the developers showed Steam, VLC, Age of Empires II and Apple's MacPaint 1.0 from 1984 running under Linux. Phoronix summarised the progress on Sunday, 20 December, and noted that the project's recent use of AI tools has helped speed up development.

Darling has been around for about a decade and works on a similar idea to Wine, which does the same job for Windows programs. For most of its life progress was slow, because macOS has a huge set of system frameworks to reimplement.

## From Steam to System 1

The 3 December post reported that the macOS builds of Steam and VLC now run, along with Cuphead and Age of Empires II. Phoronix points out that Steam and VLC already have good native Linux versions, so the direct benefit is small. The Steam work is still a useful test for macOS software built on the Chromium Embedded Framework. Darling now also ships its own Finder and System Preferences, and its build includes Apple's WebKit. Phoronix adds that DEVONthink, a Mac document manager, also works.

The 18 December post goes much further back in time. Darling can now run classic Mac OS applications "from System 1 through Mac OS 9", the developers write. To get there they added a PowerPC just-in-time compiler based on the Dolphin emulator, and support for 68k, mixed PowerPC and 68k, and older pre-CFM executables. The post explains that the Carbon interfaces already written for old Intel Mac games are often the same ones Mac OS 9 apps call, which made the step possible.

The screenshots include MacPaint 1.0 and demo versions of games such as Star Wars: Dark Forces, Oh No! More Lemmings, Firefall Arcade, Souls in the System and WaterRace. Darling also bundles Apple's original Chess app, whose source code Apple released as open source.

## ARM64, Raspberry Pi and Xcode

Darling now integrates a version of the Dynarmic recompiler, so ARM64 Mac programs can run on x86-64 Linux PCs. The developers warn that this is not yet widely tested. Phoronix adds that the project is looking at FEX to run x86 apps on ARM64 machines. ARM64 Darling now supports ARMv8.0 and later, which covers the Raspberry Pi 3 and newer boards.

Other changes include nightly builds and the end of the need for 32-bit x86 libraries on the Linux host. The developers say Xcode 26.3 now opens projects and builds a small Swift command-line tool. Its cold start time fell from 52.4 seconds to 17.6 seconds, and to 13.8 seconds in a local build with optimised libraries.

On AI, the December post says Total Hardware Domination sponsors LLM access for the project. The developers say donated LLM seats are the most helpful form of support.

## What it means for you

- Darling is still experimental. Expect rough edges and test any app you care about before relying on it.
- Fans of early Mac software get a new way to run classic programs on a Linux machine without a separate emulator setup.
- Developers should watch the Xcode work. Building and testing Apple software on Linux would be useful, but it is a long way from everyday use.

Source: [Phoronix](https://www.phoronix.com/news/Darling-Old-macOS-Games-Linux), [Darling blog, 18 December](https://blog.darlinghq.org/2026/12/18/classic-mac-os-applications), [Darling blog, 3 December](https://blog.darlinghq.org/2026/12/03/steam-webkit-and-the-road-to-mac-os-9)
