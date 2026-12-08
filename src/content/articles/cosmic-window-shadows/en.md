---
title: "COSMIC desktop gets window shadows"
description: "System76 also unified corner rounding across GTK, Qt and native apps."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, cosmic]
date: 2026-01-20 17:45
---

System76 has added window shadows and consistent rounded corners to its COSMIC desktop. OMG! Ubuntu reported the update on 20 January 2026. The change is available now on Pop!_OS 24.04 LTS and is coming to other Linux distributions that ship COSMIC.

## What was missing

Until this update, only GTK applications drew drop shadows under their windows on COSMIC. Native COSMIC apps, built with the Rust toolkit Iced, and Qt apps looked flat. When several windows overlapped, it could be hard to tell which one had focus. COSMIC already offered an "active hint", a coloured border around the focused window, as one way to deal with that.

With the update, windows from all three toolkits get shadows, and their corners match much more closely than before. The article noted that apps now line up "better (if not perfectly)".

## New settings

The options sit under Settings, Appearance, Experimental Settings, in a section called Window shadow and corners. Users can:

- set the corner radius separately for floating and tiled windows
- choose between Square, Slight round and Round corner styles
- turn window shadows on or off

Applications update their own corner radii to match the chosen style.

## Getting the update

Pop!_OS 24.04 LTS users get the change through normal updates. People who run COSMIC on Ubuntu through the community PPA should check for software updates as well.

System76 chief executive Carl Richell showed the change on X before the release.

https://x.com/carlrichell/status/2011242259380093206

## Still to come

According to OMG! Ubuntu, the COSMIC team has said that blur effects for windows and panels are in active development. COSMIC reached its first stable release with Pop!_OS 24.04 LTS in December 2025.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/cosmic-desktop-window-shadows-arrive), 20 January 2026
