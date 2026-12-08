---
title: "Old FortiGate 60 firewall boots Linux and runs DOOM"
description: "Matt Williams reverse-engineered the original firmware to learn how to start the box's 128 MB of soldered RAM."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering]
date: 2026-11-17 17:15
---

Matt Williams found an old Fortinet FortiGate 60 firewall in the trash and turned it into a small Linux computer that can run Doom. Maya Posch covered the project for Hackaday on 17 November 2026.

## The hardware

The FortiGate 60 is a hardware firewall and router from the 2000s. Inside is a VIA C3 mainboard with an x86-compatible processor running at 400 MHz on a single core. That makes it a small PC in disguise. The board also has an internal IDE interface, a CompactFlash card slot and a DE-9 serial port, which give a hacker ways to boot other software and watch what happens.

## The hard part: memory

The main obstacle was the memory. As Hackaday puts it, "the 128 MB of SDRAM was soldered to the board" instead of sitting in standard DIMM slots. That means a normal PC BIOS would not know how to set it up. The only clue for initialising the RAM correctly was Fortinet's original firmware, so Williams reverse-engineered it to find the right settings.

## Linux and Doom

With the memory working and "a bit more tweaking," the firewall booted Linux 2.4, a kernel version from the same era as the hardware. Using the framebuffer driver, applications such as Doom run on it. The picture is green, because only the green pin of the VGA connector was probed, so the red and blue channels are not connected yet. The firmware and notes are published on GitHub.

## Why it matters

Old network appliances are often thrown away while they still work, because vendors stop supporting them and their original software becomes a security risk. Many of them are ordinary computers inside. Projects like this give them a second life as learning tools and show how much can be done with careful reverse engineering, even when the hardware was never meant to run anything else. Running Doom has long been the hobbyist community's favourite proof that a device can be made to do whatever its new owner wants.

Also reported by [Matt Williams on GitHub](https://github.com/seishuku/FortiGate_Firmware).

Source: [Hackaday](https://hackaday.com/2026/11/17/custom-firmware-for-fortinet-fortigate-60-firewall-router/), 17 November 2026
