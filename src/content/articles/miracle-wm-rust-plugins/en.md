---
title: "Miracle-WM adds a Rust API and WebAssembly plugins"
description: "Version 0.9 of the Mir-based tiling compositor opens it up to extensions."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source]
date: 2026-04-09 21:45
---

Miracle-WM 0.9, a tiling window manager built on Canonical's Mir Wayland compositor, adds a plugin system with a Rust API and WebAssembly plugins. OMG! Ubuntu reported the release on 9 April 2026.

## What Miracle-WM is

Miracle-WM is a tiling window manager in the style of i3 and Sway: windows are arranged automatically side by side instead of overlapping, and most actions are done with the keyboard. It is built on Mir, Canonical's library for building Wayland compositors. The project is a personal side project of Matthew Kosarek, an engineer at Canonical.

## Plugins in Rust and WebAssembly

The main new feature in version 0.9 is a plugin system. Plugins are compiled to WebAssembly and can control window management, animations and configuration. A new Rust API makes it possible to write such plugins, with documentation on the project's website. The aim is to make Miracle "truly hackable," so that users can change how the window manager behaves without modifying its core code.

Using WebAssembly keeps plugins separated from the window manager itself, which limits the damage a faulty plugin can do.

## Other changes

- support for cursor themes
- configuration can be reloaded with Super+Shift+R
- display configurations reload automatically when they change
- speed improvements
- fixes for windows that were tiled when they should not have been
- improved screen locking
- a new project icon

There is one breaking change. Configurations that use Linux keycodes for custom actions or to override default key bindings must switch to XKB keysym values.

## How to try it

On Ubuntu, Miracle-WM can be installed as a Snap with `sudo snap install miracle-wm --classic`. Deb packages for Ubuntu 24.04 LTS are available from the project's PPA, but OMG! Ubuntu notes that the PPA lags behind new releases.

Miracle-WM is a window manager, not a full desktop environment. After installation, users choose the miracle-wm session from the menu on the login screen. A configuration file is needed to set up apps and shortcuts, and Super+Shift+E logs out. That makes it a tool for users who are comfortable editing configuration files, much like other tiling window managers.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/miracle-wm-rust-plugins), 9 April 2026
