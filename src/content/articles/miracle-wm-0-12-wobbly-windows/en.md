---
title: "Miracle-wm 0.12 brings back Compiz-style wobbly windows"
description: "The Mir-based Wayland compositor adds an optional plugin that works on tiled and floating windows."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-12-01 01:15
---

Miracle-wm 0.12, a tiling Wayland compositor built on Canonical's Mir, adds an optional plugin for wobbly windows, the bouncy effect that Compiz made famous on Linux desktops in the late 2000s. Joey Sneddon reported on the release for OMG! Ubuntu on 30 November 2026.

## Wobbly windows return

The effect works on both tiled and floating windows. It is not built in: the plugin has to be installed separately and enabled in the desktop's configuration file. It also needs graphics hardware with OpenGL ES 3.2 support. Miracle-wm developer Matthew Kosarek explained how it is possible: "Miracle allows for per-window geometry shaders to be set from Rust plugins."

Kosarek posted a demo of the effect on YouTube:

https://www.youtube.com/watch?v=c5sAJ_fNkFg

## Other changes

Resizing windows is now "a bit smoother," which Miracle-wm achieves "by scaling the result while we wait for clients to get to the next frame." Fullscreen windows no longer show borders, moving workspaces is less buggy, and a problem with the snap package that stopped startup applications from launching at login has been fixed.

The changelog is shorter than usual. According to OMG! Ubuntu, that is because of personal commitments, and more work is planned in the coming months. Kosarek works at Canonical and develops Miracle-wm in spare time.

## About Miracle-wm

Miracle-wm is a tiling window manager in the spirit of i3 and Sway, but built on Mir rather than wlroots. Its plugin system, which lets plugins written in Rust change how individual windows are drawn, is what makes effects like wobbly windows possible without changing the compositor itself.

## How to try it

On Ubuntu, Miracle-wm can be installed as a snap with `sudo snap install miracle-wm --classic`, or from the project's PPA for Ubuntu 26.04 LTS. Settings go in `~/.config/miracle-wm.yaml`. If nothing loads after login, pressing Super, Shift and E logs the user back out.

The wobbly windows plugin is available on [GitHub](https://github.com/miracle-wm-org/wobbly-windows-plugin).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/miracle-wm-adds-support-for-wobbly-windows), 1 December 2026
