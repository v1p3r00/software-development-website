---
title: "Firefox 157 makes the Nova theme the default"
description: "The redesign brings rounder controls and pastel gradient tints, which Linux users can turn on."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-09-28 14:15
---

Mozilla has released Firefox 157 with Nova, a new default theme that the company calls the browser's "biggest visual refresh in years." Nova makes the interface rounder and adds soft colour gradients, while compact mode returns as an official option. OMG! Ubuntu reported the release on 28 September 2026.

## What Nova changes

Nova rounds the corners of most interface elements: tabs, menus, the address bar, pop-overs, the sidebar, search boxes and info bars. On Windows and macOS it also adds subtle pastel gradients to the window frame. On Linux those gradients are opt-in. According to OMG! Ubuntu, the final design is more restrained than earlier mockups, and the gaps between "floating islands" shown in those mockups did not ship.

Users who prefer the old look can, for now, set `browser.nova.enabled` to `false` in about:config. No restart is needed.

## Compact mode is back

Compact mode, which reduces the height of toolbars and tabs, returns as a supported option. A new "auto" setting turns it on when Firefox thinks it fits. Mozilla says it is "useful on smaller screens and in split-screen layouts." Mozilla had hidden compact mode in earlier versions, which annoyed many users of small laptops.

## Other changes

Firefox 157 shows a warning in Settings and in the site information panel when the SSLKEYLOGFILE environment variable is used to record encryption keys, which can expose traffic. Firefox Suggest appears in the address bar for users in several European countries and can be turned off under Settings, Search. The new tab button is always visible, and there is a new icon to list all tabs. Amazon is no longer a built-in search engine.

WebRTC video calls can use hardware AV1 decoding where supported. The Tab key now moves focus to the address and search fields, alert, confirm and prompt dialogs follow the page theme, and the CSS value `overscroll-behavior: chain` is supported. The release also contains several security fixes.

## How to get it

Firefox 157 was published on Mozilla's servers on 28 September, and updates reached Windows, macOS and Linux users from 29 September. On Ubuntu, Firefox comes as a Snap and updates automatically from the Snap Store. If the browser is running, a desktop notification says when the update is ready to install.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/firefox-157-released-nova-theme), 28 September 2026
