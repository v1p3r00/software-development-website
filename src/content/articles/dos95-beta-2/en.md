---
title: "DOS95 Beta 2 runs DOS, Windows and old Mac programs side by side"
description: "The free hobby system looks like Windows 95 and is said to run on anything from a 486 with 32 MB of memory to a modern PC. It is still a beta."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Motherboard with its components"
coverCredit: "Photo: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-news, open-source, retro-computing, operating-systems]
date: 2026-12-29 07:06
image: /articles/dos95-beta-2/share.jpg
---

DOS95 Beta 2 is a free operating system that looks like Windows 95 and runs programs for MS-DOS, Windows and classic Mac OS at the same time. Notebookcheck reported on it on December 27, 2026, a day after a hands-on article by the French site JustGeek. JustGeek names Joel Lagace as the developer.

## What it is

According to JustGeek, DOS95 has its own 32-bit kernel, the core part of an operating system. It is not a modified copy of Windows 95, a Linux distribution with a retro theme or a PC emulator. On older computers it starts from MS-DOS 7.1, as Windows 95 did. On newer machines with UEFI it uses its own bootloader.

Two known projects help it run foreign programs. Wine handles Windows software, including 64-bit programs. Executor runs old Macintosh applications. DOS95 adds a Start menu, a taskbar, multitasking and its own network support.

A built-in app store offers software sorted by platform. The catalogue includes LibreOffice, Firefox ESR, GIMP, VLC and games such as SimCity 2000 and Quake II. There is also an AI chatbot that works offline.

## Hardware requirements

The stated minimum is modest: a 486DX2 processor at 66 MHz, 32 MB of memory and a 1 GB hard drive. The installer takes up 529 MB. Notebookcheck also mentions a 4 GB image with programs already installed and a version for some older Intel Mac mini models.

The developer claims that the system starts in less than ten seconds. We did not find an independent measurement of that.

## What a tester found

JustGeek installed it in a virtual machine with one processor core, 512 MB of memory and an 8 GB disk, and it ran comfortably. Notepad++, the 64-bit version of 7-Zip and Firefox ESR all started, and Firefox could open web pages. Downloads from the app store were slow. The author did not test many programs or games.

## Limits and open questions

- Inside a virtual machine there is no 3D acceleration from the graphics card.
- Compatibility with Windows 3.1 programs has not been fully tested.
- It is a beta, so programs may crash and data may be lost.

DOS95 uses many open source projects and was made with help from AI coding tools, Notebookcheck writes. The articles do not say under which licence DOS95 itself is published. JustGeek only calls it free of charge.

The installer also contains MS-DOS 7.1, which is Microsoft software. The articles do not explain the rights to it or to the commercial games in the store. Free to download does not always mean free to use, so check the licence of each program.

## What it means for you

Try it in a virtual machine first, as JustGeek recommends. That way nothing on your computer changes, and you can delete it with one click. Do not use it for banking, work documents or passwords, because a young hobby system has not gone through the security testing of a mainstream one.

If your company depends on an old DOS or Windows program, DOS95 is interesting as an experiment. For daily work, an established virtual machine or DOSBox is the safer way, together with a tested backup of the data.

Sources: [Notebookcheck](https://www.notebookcheck.net/DOS95-Beta-2-runs-MS-DOS-7-1-Windows-3-1-and-Mac-OS-9-games-simultaneously-on-vintage-and-modern-PCs.1489477.0.html), [JustGeek](https://www.justgeek.fr/dos95-systeme-exploitation-windows-95-163324/)
