---
title: "Mission Center 1.2 adds battery and partition details"
description: "The system monitor can also graph CPU temperature, power draw or frequency."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-07-28 01:15
---

Mission Center, a system monitor for Linux, has reached version 1.2.0 with a new battery page, per-partition disk usage and power draw readings for the CPU and GPU. OMG! Ubuntu covered the release on 27 July 2026. The app is free and open source, written in Rust with GTK4 and libadwaita, and its layout was inspired by the Windows Task Manager.

## New information

- Battery: A new Battery page in the Performance tab shows the state of the laptop battery. It can also report on peripherals such as wireless mice or headsets, if the system can read their power data.
- Disks: The Disk page now shows usage for each partition, with free and used space.
- CPU: The lower graph can show temperature, power draw or clock frequency.
- Memory: The app shows compression statistics for zRAM and zswap, the two ways Linux compresses memory.
- GPU: The middle graph can switch between video encode and decode activity, power draw, clock speeds or temperature, depending on the graphics card and driver.

## Under the hood

The graphing backend has been reworked for smoother rendering. On slower computers, a grey placeholder "shimmer" briefly appears at startup while the graphs load.

Some features, such as CPU power draw, per-process network usage and fan speeds, need extra system permissions. Mission Center offers a setup script for this, which the user can read before running it. If it is declined, those readings simply stay empty.

Other changes include per-process swap usage in the Apps view, a more accurate estimate of how much memory each process uses, the option to send signals to elevated processes through pkexec, settings to hide device categories and network types, the connection state in the Network sidebar and a more detailed About System dialog whose content can be copied.

## Fixes and shortcuts

The release fixes the CPU temperature reading on the Steam Deck, blurry icons on HiDPI displays, an overly wide SMART disk health dialog and phantom CPU usage spikes. New keyboard shortcuts include holding Ctrl to pause updates, the left and right arrows to collapse or expand rows in Apps, Alt+1, 2 and 3 to switch pages and F9 to toggle the sidebar.

## Packaging and installation

Mission Center is available on Flathub, in the Snap Store and as an AppImage from GitLab. The Snap now uses the core24 runtime. The AppImage is much smaller, is built with quick-sharun and no longer needs FUSE. On Ubuntu, it can be installed with `sudo snap install mission-center`.

## Context

OMG! Ubuntu calls Mission Center one of the clearest and slickest system monitors for Linux. Ubuntu itself ships Resources as its default system monitor, which may give users less reason to look for an alternative. For those who want detailed readings of power, temperatures and per-partition storage in one window, version 1.2 is a substantial update.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/mission-center-battery-power-draw-reporting), 27 July 2026
