---
title: "New Raspberry Pi 4 revision splits RAM across two chips"
description: "The change aims to offset rising memory prices."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 single-board computer"
coverCredit: "Photo: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-news, hardware, raspberry-pi]
date: 2026-02-05 19:15
---

Raspberry Pi has quietly introduced a new version of the Raspberry Pi 4 Model B that splits its memory across two RAM chips instead of one. OMG! Ubuntu reported the change on 5 February 2026, based on a Raspberry Pi product change notice first covered by Notebookcheck. The new board needs updated firmware, and older operating system images will not boot on it.

## What changed

Earlier Pi 4 boards have a single LPDDR4 memory chip on the top side. The new version, with PCB revision 13a, adds a second LPDDR4 chip on the underside, and a few passive components have moved. According to the change notice, the redesign is meant to "improve supply chain flexibility" and manufacturing efficiency. With RAM prices high, two smaller chips can be marginally cheaper than one larger chip with the same total capacity. The notice also mentions "intrusive reflow soldering", a process that lets through-hole parts be soldered at the same time as the components on top.

Performance does not change. The BCM2711 processor has a 32-bit memory interface, so bandwidth stays the same. OMG! Ubuntu calls it "a physical split, not a logical one."

## The firmware catch

The new board works with official accessories and HATs, and any operating system that supports the Pi 4 should run on it. However, it needs a newer bootloader. Older firmware, including the versions on existing images such as Ubuntu's, cannot see the RAM on the new board. In that case the green LED flashes and the board does not boot.

The fix is to flash the latest Raspberry Pi OS to an SD card and run the usual rpi-eeprom update, which installs the bootloader pieeprom-2026-01-09.bin or later. After that, other systems can be used.

## How to tell the boards apart

A large, square RAM chip on the bottom of the board marks the new version. A "© 2025" print near the processor on the front also shows the redesign, although the date refers to the hardware revision, not when the board was made.

## Context

The change comes a week after Raspberry Pi announced price increases for the Pi 4, Pi 5 and Compute Modules, linked to rising memory costs. For buyers, the new board is a drop-in replacement once its firmware is up to date, but anyone who keeps prepared SD cards for older boards should update them before switching.
Also reported by: [Notebookcheck](https://www.notebookcheck.net/Raspberry-Pi-relaunching-Raspberry-Pi-4-Model-B-with-new-version.1220501.0.html)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/raspberry-pi-4-rev-1-5-dual-ram), 5 February 2026
