---
title: "Neo98 runs the Windows 98 desktop on Apple Silicon Macs and Linux without a virtual machine"
description: "Andreas Horvath's free project keeps the upper layers of Windows 98 and replaces the lower ones with new code. You need an original disc and product key."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum home computer with its peripherals"
coverCredit: "Photo: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-news, open-source]
date: 2027-01-01 07:08
image: /articles/neo98-windows-98-on-mac/share.jpg
---

Neo98, a free open-source project by developer Andreas Horvath, runs the Windows 98 desktop and its programs on Apple Silicon Macs and on 64-bit Linux PCs. It does this without a virtual machine. Hackaday presented the project on December 29, 2026, two days after version 0.2.39 was published.

Neo98 contains no Windows files. Users have to supply their own copy of Windows 98 SE and a product key.

## Old top, new bottom

An emulator or virtual machine usually imitates a whole computer and then starts the complete old system on it. Neo98 splits Windows 98 in two. Explorer, the desktop and many system libraries stay original. DOS, the graphics layer GDI and the central libraries KERNEL32 and USER32 are removed.

Neo98's own code takes their place and passes the calls to macOS or Linux. Wine, the well-known compatibility layer, works differently because it replaces Windows entirely and needs no copy of it.

Linux PCs have the same type of processor that Windows 98 was written for, so the programs run on it directly. Apple's chips use the ARM architecture. There a component called FEX translates 32-bit code while the program runs, and Unicorn handles the older 16-bit parts.

## What works and what does not

The desktop can fill the screen or sit in a window. On a Mac, old programs can also be started from Finder and appear among the other windows. Games that use DirectDraw, Direct3D, OpenGL or Glide, the interface of 3dfx cards, have their graphics passed to the modern system.

According to the German site BornCity, the developer has tested demos of Max Payne, StarCraft, Age of Empires and Midtown Madness, among others. Version 0.2.40 repaired the installers of Worms 2 and Warcraft II and sped up graphics on the Mac. In the developer's own test the frame rate rose from 174 to 721 per second at 1920×1080. That figure has not been verified independently.

The limits are clear as well:

- Compatibility with Windows 98 SE is incomplete, and some programs fail.
- KernelEx, an extension that lets newer programs run on Windows 98, does not work yet.
- DOS games that access the hardware directly run through DOSBox.
- The default refresh rate stays at 60 Hz because some games tie their speed to it.

Horvath says the project was built "with a lot of help from Claude" and still has bugs. Users are asked to report programs that do not work on GitHub.

## What you need

The list is short. It includes a Windows 98 SE disc image in English, German or Spanish, a product key and about 2 GB of free space. A Mac needs an M1 chip or newer. Sources differ on the system version. Reports mention macOS 15, while the project's own description says macOS 13.

The code is under the GNU General Public License, version 2 or later, so anyone can study and change it.

## What it means for you

Neo98 is useful if you still have old games, learning programs or documents in a format that only a 1990s application opens. Work on copies of your files and keep the originals elsewhere.

Microsoft stopped supporting Windows 98 in July 2006. Do not use it for email, browsing or passwords, and run only programs from a source you trust. If a program refuses to start in Neo98, a conventional emulator of a complete PC may still run it, at a lower speed.

Source: [Hackaday](https://hackaday.com/2026/12/29/windows-on-arm-try-98-on-apple-silicon/), [BornCity](https://borncity.com/news/neo98-windows-98-desktop-laeuft-auf-apple-silicon-und-linux-ohne-vm/)
