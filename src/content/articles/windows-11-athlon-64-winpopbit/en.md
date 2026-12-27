---
title: "WinPOPBit 1.1 gets Windows 11 26H2 running on AMD Athlon 64 processors from 2003"
description: "The free patcher works around processor instructions that Windows 11 requires. Microsoft does not support it, and old hardware brings other limits."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processor module with its heat spreader"
coverCredit: "Photo: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-news, hardware, windows-11, open-source]
date: 2026-12-27 07:48
image: /articles/windows-11-athlon-64-winpopbit/share.jpg
---

A free open-source tool called WinPOPBit can now get Windows 11 26H2 running on some of the first 64-bit PC processors, which date from 2003. Version 1.1 was made by a developer known as Smu1zel, with contributions from Bob Pony and others, Wccftech reported on December 25, 2026.

Bob Pony showed the result on X with an even newer system. A PC with an AMD Athlon 64 3400+ and an Nvidia GeForce 6200 graphics card in an AGP slot ran Windows 11 27H2 Insider Build 29728. Hardware of that kind is older than Windows Vista.

## Why old processors were locked out

Since version 24H2, Windows 11 relies on processor instructions called POPCNT and SSE4.2. Chips that lack them cannot start it at all.

The first WinPOPBit was aimed at processors that have POPCNT but not SSE4.2, such as the AMD Phenom. Version 1.1 goes further back. It also covers chips that lack POPCNT itself and several other instructions that a modern Windows expects.

The tool changes Windows system files. When the system asks for an instruction the processor does not know, the patch catches the error and does the same work in software. On processors that have the instruction, that step is skipped.

## Which chips are covered

According to Wccftech, the list now includes:

- Intel Core 2 Duo
- early AMD Athlon 64 models
- some Pentium 4 Prescott chips with 64-bit support

A 2009 notebook processor, the Athlon II M320, reportedly runs Windows 11 25H2. The tool also works with several long-term support editions of Windows 10 and with Windows 11 LTSC 2024. A separate patch reportedly lets Windows 10 start on some machines from around 2000.

Processors without SSE4.1 need one more thing, a few older library files taken from Windows 11 23H2.

## The limits

Doing a processor's work in software costs speed. Bob Pony says the loss is manageable on Core 2 Duo and similar chips, where the system is said to feel much like Windows 10. No comparative benchmarks were published, so there is nothing to check that against. A graphics card that supports DirectX 10 or newer is recommended.

The project page on GitHub calls the tool experimental and lists known faults. Some boards with Nvidia nForce chipsets hang during startup. The page also says that Microsoft does not support or endorse these changes.

Later Windows updates are an open question. An update can replace a patched system file, and Wccftech lists update problems among the risks, along with missing drivers and missing security features.

## What it means for you

This is a project for people who enjoy old computers, and a spare machine with no important data is the right place for it. Do not use it on a PC where you do your banking or your work, because it runs altered system files and depends on volunteers for fixes.

If you have an old PC that you want to keep in daily use, a light Linux distribution is usually the simpler choice. It gets regular updates and does not need patched system files.

Sources: [Wccftech](https://wccftech.com/windows-11-26h2-can-now-run-on-23-year-old-amd-athlon-64-cpus-thanks-to-winpopbit-1-1/), [WinPOPBit on GitHub](https://github.com/Smu1zel/WinPOPBit)
