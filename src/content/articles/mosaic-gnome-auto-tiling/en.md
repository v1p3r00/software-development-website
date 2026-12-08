---
title: "Mosaic adds automatic window tiling to GNOME Shell"
description: "The extension works with GNOME 45 and newer and has a Quick Settings toggle."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-07-30 02:15
---

Mosaic, a GNOME Shell extension, adds automatic window tiling to the GNOME desktop that can be switched on and off as needed. OMG! Ubuntu reviewed it on 29 July 2026. It works with GNOME 45 and later and can be installed from the official GNOME extensions website.

## What it does

When auto-tiling is on, windows arrange themselves on the screen without overlapping. Each new window gets a slot as it opens, and the others shrink to make room. When auto-tiling is off, GNOME's normal floating mode returns, though some tiling functions remain available. A toggle in Quick Settings switches between the two modes.

Mosaic uses what its GitHub page calls a "tree-based i3-style approach". In this model, known from the i3 tiling window manager, the screen is split into containers that can be divided again horizontally or vertically, like branches of a tree.

## Origin

Mosaic began as a fork of Pop Shell, the tiling extension made by System76 for its Pop!_OS distribution. According to the project, it was inspired by "Rethinking Window Management", a blog post by GNOME designer Tobias Bernard about how tiling could fit into GNOME. The developer's stated goal is "simple and intuitive window management as well as minimal configuration and sane defaults." The code is on GitHub under the account jardon.

## Keyboard shortcuts

- Super + Return enters window management mode.
- O changes the orientation of a split.
- Arrow keys or vim keys move the focused window.
- Ctrl + arrows, then Enter, swap the window with another one.
- Super + G switches a window between floating and tiled.
- Super + R enters resize mode.

OMG! Ubuntu found that some shortcuts did not always respond or were caught by the focused app, and that dragging the gaps between windows with the mouse was a more reliable way to resize.

## Installation

The easiest way is to install extension number 8502 from extensions.gnome.org, ideally with the Extension Manager app. Building from source enables more shortcuts but changes some of GNOME Shell's own shortcuts. Ubuntu users should first turn off Ubuntu's built-in tiling assistant under Settings, Desktop, to avoid conflicts.

## Compared with others

OMG! Ubuntu describes Mosaic as less complex than Tiling Shell, another popular extension that offers custom layouts and more settings. For users who want tiling sometimes, without learning a full tiling window manager, an on-demand toggle is a practical middle ground.

Also reported by [GNOME Extensions](https://extensions.gnome.org/extension/8502/mosaic).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/mosaic-automatic-window-tiling-gnome-shell), 30 July 2026
