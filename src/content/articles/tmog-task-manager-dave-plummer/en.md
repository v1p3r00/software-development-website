---
title: "Ex-Microsoft developer Dave Plummer releases TMOG task manager for Linux"
description: "The cross-platform beta also runs on Windows and macOS."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, apps]
date: 2026-09-24 01:15
---

Dave Plummer, the former Microsoft developer who wrote the original Windows Task Manager in the 1990s, has released a beta of TMOG, a new system monitor for Windows, macOS and Linux. The name stands for Task Manager OG. OMG! Ubuntu reported on the Linux version on 23 September 2026.

## What TMOG shows

TMOG offers a real-time dashboard of what a computer is doing. It shows resource use per process, power draw, CPU speed, the status of each core, network connections and disk space. It also has retro colour themes and a mini mode that pops out a small monitor window, with optional skins including one in the style of the Winamp music player.

## Built with an AI coding agent

Plummer built TMOG with Claude Code, working from a specification of more than 100 pages. According to OMG! Ubuntu, Plummer said that simply asking the AI tool for a system monitor would produce "hot garbage." The detailed spec was what made the result usable.

The app shares a C++ core across all three platforms, with a native interface on each: Qt 6 on Linux, Swift and AppKit on macOS and Direct2D on Windows. That approach lets it look and behave like a native app on each system instead of using one cross-platform toolkit everywhere.

## Free and paid features

Live monitoring is free. A "Flight Recorder" feature, which lets users rewind and see what the system was doing at an earlier moment, and a CPU benchmarking tool are part of a paid Pro tier that costs $39.95. OMG! Ubuntu did not say under which licence the app is released.

## How to install on Linux

TMOG for Linux is available from tmog.org as a .deb package, an AppImage or a standalone binary, for 64-bit Intel and AMD processors and for Arm64. As a beta, it may still have bugs and missing features.

## Why it matters

Linux already has many system monitors, from htop and btop in the terminal to GNOME System Monitor and KDE's System Monitor on the desktop. TMOG stands out because of its author and because it is a visible example of an experienced developer using an AI agent for a complete cross-platform app. The project also shows the role of a detailed specification when working with such tools.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/tmog-task-manager-linux-beta), 23 September 2026
