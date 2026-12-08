---
title: "GNOME 51 adds passkey login and a Reduced Motion option"
description: "Maps can now download areas for offline use, and Papers adds visual signatures."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-09-16 18:45
---

GNOME 51 was released on 16 September 2026. The new version of the Linux desktop adds passkey and web login on the login screen, a Reduced Motion setting, per-monitor brightness memory, offline maps and many smaller improvements across its core apps. OMG! Ubuntu covered the release the same day.

## Shell and login

GNOME Shell and its window manager Mutter now estimate frame render times differently, which should reduce dropped frames. Screen recording and remote desktop use less background work. Wayland background blur is supported, although no apps use it by default yet.

The GDM login screen gains web login, with QR codes and URLs, and support for FIDO2 security keys and passkeys. These features are mainly aimed at company and remote setups. GNOME Shell now remembers brightness and colour mode for each monitor and restores them after a reboot.

## Settings

The Settings app adds a Reduced Motion switch in Accessibility for people who find animations distracting or uncomfortable. The touchpad can now be turned off automatically when a mouse is connected. Other additions include an Auto Rotate toggle, centre snapping when arranging displays, DNS search settings and SSH socket support for Remote Login. Support for the old and insecure WEP Wi-Fi encryption has been removed.

## Apps

The Files app (Nautilus) shows how many items are being dragged, selects copied files after a transfer, has a tab overview in narrow windows and loads large folders faster. Maps can download areas for offline use and show live departure times and delays where available. GNOME calls offline maps "a huge win for traveling abroad."

The Papers document viewer can add visual signatures, drawn by hand or imported from a photo with the background removed. Image Viewer shows camera and colour details. The Web browser can generate passwords. Software warns when a Flatpak app has reached end of life. Extensions is now a standalone app, and the Sushi file previewer has moved to GTK4.

A GTK4 port of the Disks app and a touchpad scroll speed slider did not make it into this release.

## When to get it

Ubuntu 26.10, due on 15 October 2026, will ship GNOME 51. Ubuntu 26.04 LTS stays on GNOME 50. Rolling-release distributions will get the new version sooner. Full details are in the [release notes](https://release.gnome.org/51/).

## What it means

GNOME 51 is an incremental release, but several changes matter in daily use: fewer dropped frames, accessibility options and passkeys at login. Passkey and web login also make GNOME easier to fit into managed company environments, where Windows and macOS have had such options for years.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/gnome-51-released), 16 September 2026
