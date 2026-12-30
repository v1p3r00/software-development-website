---
title: "Neo98 runs Windows 98 programs on Apple Silicon Macs without a virtual machine"
description: "Andreas Horvath's free project replaces DOS and the core of Windows 98 with its own code. You need an original installation CD and a product key."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Collection of 8-bit home computers from the 1980s"
coverCredit: "Photo: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-news, software, retro]
date: 2026-12-30 07:28
image: /articles/neo98-windows-98-apple-silicon/share.jpg
---

Neo98, a free project by Andreas Horvath, runs Windows 98 and its programs on Macs with Apple's own chips, and also on Linux PCs. Hackaday presented it on December 29, 2026. It does not emulate a complete old computer. It replaces the lower layers of Windows 98 and passes their work to the modern operating system.

## What was replaced

Windows 98 was written only for x86 processors, the family used in ordinary PCs, and it was built on top of DOS. Horvath wanted to run it as directly as possible on a MacBook, which has an ARM chip.

The project therefore leaves out DOS, the original `KERNEL32` and `USER32.DLL` files and the graphics layer called GDI. Its own code offers the same functions to programs and hands the calls to macOS or Linux. The visible parts, such as Explorer, the Start menu and the dialog windows, come from the user's own Windows 98 CD.

On a Mac, the x86 instructions are translated to ARM while the program runs. On a 64-bit Linux PC they run directly on the processor.

## How it differs from similar tools

Programs such as 86Box, PCem and UTM imitate or virtualize a whole PC. Wine takes the opposite route and rewrites Windows functions without using Windows itself. Neo98 sits between the two, with a new foundation under the real Windows 98 desktop.

## What it can do

- Each old program can have its own window on the Mac desktop, or the whole Windows 98 desktop can fill the screen.
- It supports 3D games that use Direct3D 5 to 9, DirectDraw, OpenGL or 3dfx Glide.
- DOS games run through DOSBox Pure.
- Copy and paste works between old and new programs, and any folder can appear as drive D.
- Sound, game controllers and internet access are available to Windows programs.

The project page says it is tested with game demos and shareware from the late 1990s and early 2000s. It names StarCraft, Age of Empires, Max Payne and Midtown Madness among the examples.

## What you need

- A Mac with an M1 or newer chip and macOS 13 or later, or a 64-bit x86 PC with Linux 5.11 or newer.
- A full Windows 98 Second Edition CD image in English or German. An upgrade CD is not enough.
- The product key of that copy, and about 2 GB of free space.

Nothing works without the CD, because the download contains no Microsoft software. Setup on a Mac takes about 20 minutes according to the project.

## The limits

The documentation is open about the early state: "Plenty of programs already work, some don't yet." Saving the state of a game does not work in every situation, and a new version may not load old saves. The Linux edition is newer and has been tried with fewer programs. The German Windows has had little testing.

Neo98 is published under the GPL license, version 2 or later, and is not connected to Microsoft.

## What it means for you

If you still have an old CD with its key, this is a way to open childhood games or an old file format on a current Mac. Keep a separate copy of important files before you open them in old programs. Windows 98 no longer gets security updates, so do not use it for email, banking or everyday browsing.

Source: [Hackaday](https://hackaday.com/2026/12/29/windows-on-arm-try-98-on-apple-silicon/), [Neo98 on GitHub](https://github.com/horvath456/neo98)
