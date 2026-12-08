---
title: "Miracle-wm 0.11 adds an overview mode"
description: "One tap of the action key opens a window picker, and a double tap opens workspaces."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, desktop]
date: 2026-09-17 19:15
---

Miracle-wm, a tiling window manager for Wayland built on Canonical's Mir, has reached version 0.11. The headline feature is an overview mode inspired by GNOME Shell, which lets users pick windows and workspaces from a zoomed-out view. OMG! Ubuntu reported on the release on 17 September 2026.

## What miracle-wm is

Miracle-wm is a tiling window manager, so it arranges windows side by side automatically instead of letting them overlap. It is built on Mir, Canonical's library for Wayland compositors, and is developed by Matthew Kosarek of Canonical. The project describes itself as "hackable and flashy," and it competes with better-known tiling compositors such as Hyprland and Sway.

## Overview mode

In version 0.11, one press of the configured action key opens a window selector, and a double press opens a workspace selector. Users can move through the overview with keyboard shortcuts, the mouse wheel or simple clicks. To make the overview look right, the background colour behind the workspace cards can now be set with a custom GL clear colour. Kosarek demonstrated the features in a video on Kosarek's own YouTube channel.

## Other changes

A new `GET_KEYBINDS` IPC command lists all active key bindings, which can be used to build a shortcut cheat sheet. Window urgency is now supported, so status bars such as Waybar can highlight a window on another workspace that needs attention. Plugins, which arrived in an earlier release in April, can now send IPC events and handle IPC commands.

Support for more Wayland protocols comes through Mir, including ext_image_copy_capture_manager_v1, ext_foreign_toplevel_list_v1 and ext_data_control_manager_v1. Thanks to image copy capture, screen sharing tools such as xdg-desktop-portal-wlr work without extra setup.

## How to try it

On Ubuntu, miracle-wm installs as a snap with `sudo snap install miracle-wm --classic`. Releases are also on [GitHub](https://github.com/miracle-wm-org/miracle-wm/releases/tag/v0.11.0), and there is a PPA with builds for Ubuntu 26.04 LTS, although it often lags behind. After installing, the miracle-wm session can be chosen from the cog menu on the login screen.

It is a window manager, not a full desktop environment. Users need a config file to start their bar, launcher and other tools. If nothing appears after login, Super+Shift+E logs out.

## Why it matters

Tiling window managers on Wayland have mostly been built on wlroots. Miracle-wm shows that Mir can be a base for a modern compositor as well, and new protocol support in Mir also benefits other projects that use it.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/miracle-wm-0-11-released), 17 September 2026
