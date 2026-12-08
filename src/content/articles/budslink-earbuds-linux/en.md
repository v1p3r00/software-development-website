---
title: "BudsLink controls AirPods and Galaxy Buds on Linux"
description: "The GTK4 app shows battery and toggles noise cancelling on Apple, Sony, Samsung and Nothing earbuds."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, audio]
date: 2026-06-22 22:45
---

A new open-source app lets Linux users control Bluetooth earbuds from Apple, Sony, Samsung and Nothing without the makers' phone apps. OMG! Ubuntu reported on 22 June 2026 on BudsLink, which shows battery levels and switches features such as noise cancelling directly from the desktop.

## What it does

Most wireless earbuds rely on a companion app on Android or iOS for anything beyond basic playback. On a Linux PC they connect as plain Bluetooth audio, and their settings stay out of reach. BudsLink fills that gap. Depending on the device, it can show:

- Battery levels for each earbud and for the charging case, where the earbuds report them
- Controls for active noise cancellation and ambient sound
- Sony's DSEE upscaling
- Conversation Awareness, with optional automatic volume reduction when the user starts talking
- Pause and resume through in-ear detection or gestures
- Button configuration and EQ presets

Features vary by model, because each brand exposes different settings.

## Supported earbuds

BudsLink supports most Apple AirPods and Beats models, many Sony audio wearables, Samsung Galaxy Buds, and earbuds and headphones from Nothing and its CMF brand. Support for Sony's WH-XB900N was added recently, and Google Pixel Buds are planned for the next release. The app is not endorsed or supported by any of the device makers.

## How it works

BudsLink is a GTK4 and libadwaita app published under the handle maniacx. It talks to the earbuds directly over L2CAP and RFCOMM sockets provided by BlueZ, the Bluetooth stack used by Ubuntu and most other distributions. That means it needs no extra drivers.

It can also run as a D-Bus service in the background. A separate project, BudsLink Companion, adds a GNOME Shell extension, a KDE Plasma applet and widget, and a Cinnamon applet, so battery levels and controls can sit in the panel. The companion is still in beta and is installed from GitHub with a script.

## Getting it

BudsLink is available on Flathub as `io.github.maniacx.BudsLink`. On Ubuntu 26.04 LTS it can also be installed through the Bazaar app store. OMG! Ubuntu calls it more versatile than LibrePods, an earlier project for AirPods on Linux, because it covers more hardware and offers more desktop integration.

The project's website is [maniacx.github.io/BudsLink](https://maniacx.github.io/BudsLink).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/budslink-airpods-galaxy-buds-linux), 22 June 2026
