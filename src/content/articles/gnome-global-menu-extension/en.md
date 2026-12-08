---
title: "New extension moves app menus into GNOME's top panel"
description: "The global menu supports 292 well-known apps and has a helper for apps that do not export their menus."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, desktop]
date: 2026-11-06 19:45
---

A new GNOME Shell extension called Global Menu moves application menus into GNOME's top bar, much like the menu bar on macOS or Ubuntu's old Unity desktop. Joey Sneddon covered the extension for OMG! Ubuntu on 6 November 2026.

## How it works

The extension is developed on GitHub by a developer using the name Unmade760 and is available from the GNOME Extensions website. Most modern Linux apps no longer export their menus in a way a desktop can reuse, and earlier global menu projects failed because of Wayland, changing APIs and that shift. Global Menu takes a different approach.

For about 292 well-known apps that do not export menus, it builds a menu from each app's documented keyboard shortcuts. According to the article, this works regardless of the toolkit an app uses, "even, retch, Electron," as long as the app has shortcuts. For apps that still export menus over DBus, such as GIMP and Shotwell, an optional companion program passes the app's full menu through to the panel. When the focused app is not covered, the panel shows window, workspace and session actions instead of going blank.

## Requirements and installation

Global Menu supports GNOME 48 to 51, so it works on Ubuntu 26.04 LTS and newer. The extension itself installs from GNOME Extensions with one click. The companion has to be built from source: the article lists the commands to install build tools, clone the repository, run make build and install the resulting .deb package, followed by logging out and back in. The author tested the companion on Ubuntu 26.10.

## Limits

Firefox needs a configuration change before its full menu appears, and the project has a guide for this. Menus use solid backgrounds by default, and the blur option only worked in the test together with the Blur My Shell extension. The workspace indicator dots disappear from the top bar while the extension is active, unless the user turns them back on. App coverage is limited to the built-in list, but users can add their own shortcut mappings, and the article expects the list to grow.

## Why it matters

Global menus save vertical space on small laptop screens and are familiar to people coming from macOS. Ubuntu introduced one in its Unity desktop in 2011 and dropped it when it moved to GNOME. This extension brings the idea back in a way that works with today's apps.

Also reported by [Global Menu on GitHub](https://github.com/Unmade760/orbit-global-menu).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/global-menu-gnome-extension), 6 November 2026
