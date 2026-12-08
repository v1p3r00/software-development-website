---
title: "COSMIC Epoch 1.1 adds a system monitor app"
description: "COSMIC Monitor is built with the Iced toolkit."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-06-24 01:15
---

System76 has released COSMIC Epoch 1.1.0, the first feature update to its Rust-based desktop environment, with a new native system monitor as its headline addition. OMG! Ubuntu reported on 23 June 2026 that the update is rolling out now.

## COSMIC Monitor

The new COSMIC Monitor app is built with the Iced toolkit and widget set, like the desktop's other core applications. It replaces GNOME System Monitor, which is based on GTK, as the default system monitor in Pop!_OS 24.04. GNOME System Monitor can still be installed by anyone who prefers it.

The change continues COSMIC's move away from borrowed GNOME apps toward its own tools that share one look and one codebase.

## Performance and desktop changes

The compositor, cosmic-comp, gets changes to "prevent gradual slowdown and rising CPU usage in long-running sessions." That is a fix for people who keep their computer running for days without logging out.

Other changes include:

- Recursive scanning of custom wallpaper folders, so wallpapers in subfolders are found.
- Names for pinned workspaces, set in the configuration file.
- Support for the Wayland pointer-warp-v1 protocol.

## COSMIC Files and icons

The file manager now shows proper icons for sort actions instead of Unicode characters, supports Page Up and Page Down navigation and handles applications for each file type better. New file type icons cover PDF and ePub files, executables and developer files such as .css and .json.

Several bugs are fixed too. The on-screen display now appears when input and output volume levels are the same, OpenVPN imports handle non-file URLs, and the screencast dialog has a better output arrangement through XDG portals.

## Version numbers

The developers explained the new numbering. They plan to "increment the minor version regularly in order to allow for mid-release patch versions if necessary." In practice, 1.1 is the first of a series of regular point releases after COSMIC's first stable version.

## Availability

Pop!_OS 24.04 LTS users receive the update as normal software updates. The unofficial COSMIC PPA for Ubuntu 26.04 LTS "should be updated soon," according to OMG! Ubuntu, with no date given. Release notes are on [GitHub](https://github.com/pop-os/cosmic-epoch/releases/tag/epoch-1.1.0).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/cosmic-desktop-update-system-monitor), 24 June 2026
