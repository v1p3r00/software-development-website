---
title: "Steam Snap for Arm64 reaches the stable channel"
description: "It runs the x86 Steam client through the FEX emulator."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, gaming, distros]
date: 2026-06-02 23:15
---

Canonical's Steam Snap for Arm64 computers has reached the stable channel. OMG! Ubuntu reported on 2 June 2026 that the package, first announced in January, lets owners of Arm-based Linux machines install and run Steam with a single command.

## How it works

Valve does not offer a native Linux client for Arm processors on its website. Canonical's Snap gets around that by running the regular x86 version of Steam through FEX, an emulator that translates x86 code for Arm processors. Games bought on Steam are mostly x86 programs too, so they run through the same translation layer. OMG! Ubuntu notes that Valve quietly began publishing Linux Arm builds of Steam in April, but they are not linked from its main website.

## New settings

The stable release exposes FEX configuration options, including toggles for "thunking." Thunking forwards certain library calls, such as graphics calls, to native Arm code instead of emulating them, which can improve performance. It is off by default. Canonical's Mitchell Augustin said its effect is "heavily game and platform-dependent," and that Canonical has "internally tested it on the DGX Spark and Snapdragon X Elite devices."

## Tested hardware and performance

Canonical has tested the Snap on NVIDIA's DGX Spark, the Radxa Orion O6 board and Lenovo's ThinkPad X13s. It reports "solid performance" across many popular games. OMG! Ubuntu warns against expecting miracles, especially on older or low-power Arm devices such as single-board computers. Not every game or platform will run smoothly or reliably.

The stable channel gets regular updates. Users who want newer builds sooner can switch to the edge or release-candidate channels, at the cost of stability.

## Installing

Users can search for "Steam" in the App Center or run `sudo snap install steam`, then sign in and download games as on any other PC. Canonical describes the Snap as an unofficial, best-effort project maintained by Canonical rather than Valve. Problems can be reported on the project's GitHub page.

## Why it matters

Arm processors are moving into laptops and desktops, from Qualcomm's Snapdragon X chips to NVIDIA's own Arm platforms. Gaming has been one of the weak spots of Linux on Arm, because almost all PC games are built for x86. A working Steam package is a first step toward making these machines practical for gaming, and Valve's own Arm builds suggest broader support may follow.

Canonical's [announcement](https://discourse.ubuntu.com/t/canonical-s-steam-snap-is-now-stable-on-arm64/83664) has more details.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/steam-arm64-snap-stable), 2 June 2026
