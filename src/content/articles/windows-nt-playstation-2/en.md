---
title: "Hobby project installs Windows NT 4.0 on a PlayStation 2"
description: "Custom firmware makes the console look like an old MIPS workstation. DOOM and Word run on it, and the author says an AI wrote the code."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum home computer with its peripherals"
coverCredit: "Photo: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-news, modding, retro]
date: 2026-12-31 07:20
image: /articles/windows-nt-playstation-2/share.jpg
---

A programmer has installed Windows NT 4.0 Workstation, Microsoft's business system from the 1990s, on a Sony PlayStation 2. Ricardo Gomes da Silva published the project, a long technical description and the source code on December 29, 2026. Hackaday covered it a day later.

[Video by the project's author: installing Windows NT 4.0 on a PlayStation 2](https://www.youtube.com/watch?v=hkyXhITYosA)

The console reaches the desktop, connects to a network, plays sound and accepts a USB keyboard and mouse. Screenshots show an old version of Microsoft Word, and a video shows DOOM.

## Why it is possible at all

Windows NT was not tied to Intel processors. Microsoft also released it for other chip families, including MIPS. The main processor of the PS2, the Emotion Engine, is based on MIPS too.

The match is only partial. The PS2 chip lacks several instructions that NT expects, and it handles interrupts and floating-point math differently. The project has workarounds for these cases, among them an emulator that takes over only when a missing instruction appears. Everything else runs directly on the chip.

A custom firmware called ps2arc does the job of a BIOS. It presents the console to Windows as a MIPS workstation, so Microsoft's own installer can start from the original disc image. Parts of the Windows kernel are then changed in memory, which is why only one specific version of NT 4.0 Workstation is supported.

## Slow storage, little memory

The PS2 has 32 MB of memory. Windows sits on a virtual disk of 512 MB or 1 GB, stored as a file on a USB flash drive. The port is USB 1.1, so the author measured about 860 KB per second when reading and 750 KB per second when writing.

There is no graphics acceleration. The picture is prepared in main memory and sent to the graphics chip 60 times a second. Games have to be compiled for MIPS, so ordinary PC programs from the period do not start. The author provides suitable builds of DOOM, Wolfenstein 3D, Duke Nukem 3D and Quake.

## Written with AI, tested on one console

The author says openly that an AI wrote the firmware and the software, and that debugging was done with Claude. The idea and the blog post came from a person.

Neither Microsoft nor Sony supports the project. It has been tested only on the author's own console, a slim SCPH-90006. The post calls the result "good-enough," says no further development is planned and warns against connecting the system to the internet. On the question of what the point is, the author writes that "there is none."

The PS2 has run a desktop-class system before. Hackaday notes that Linux was there first. The same author also brought the Go programming language to the console in 2025.

## What it means for you

This is a project for people who enjoy old hardware. It needs a PS2 that can already start homebrew programs, a USB drive and a valid copy of the right NT version. If you only want to see Windows NT again, a virtual machine on a normal PC is far simpler. For developers, the blog post is the most valuable part, because it explains step by step how an operating system depends on small details of a processor.

Source: [Ricardo Gomes da Silva](https://rgsilva.com/blog/ps2-nt/), [Hackaday](https://hackaday.com/2026/12/30/can-you-imagine-a-more-exciting-ps2-game-than-windows-nt/)
