---
title: "Shotwell 33 is the photo manager's first stable GTK4 release"
description: "The port comes 14 years after Shotwell moved to GTK3 in version 0.12.0."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-09-13 23:45
---

Shotwell 33 is out, and it is the first stable version of the GNOME photo manager built on GTK4. The port brings Shotwell onto the current version of GNOME's toolkit, although the app looks almost the same as before. OMG! Ubuntu reported the release on 13 September 2026.

## A long-awaited port

Work on the GTK4 port started in 2025. It is Shotwell's first major toolkit move since 2012, when version 0.12.0 switched to GTK3. GTK3 still works, but new GNOME features and many current libraries target GTK4, so staying behind makes maintenance harder over time.

Visually, Shotwell 33 looks essentially like version 32. That is a deliberate contrast with gThumb, another Linux photo app, whose GTK4 and libadwaita port earlier this year looked like an entirely new program. For Shotwell, the GTK4 move is a foundation, and OMG! Ubuntu suggests a fuller libadwaita redesign could follow in a later release.

## Other changes

Besides the port, version 33 improves printing, fixes memory leaks and removes old code. Several bugs have been fixed, including toolbar quirks, spacing problems in dialogs and issues with face detection. The full list is on the [GNOME GitLab release page](https://gitlab.gnome.org/GNOME/shotwell/-/releases/33.0).

## Ubuntu's default photo app

Shotwell has been the default photo manager and editor on Ubuntu since version 10.10, on standard and extended installs, though not on minimal installs. Because the release came late in the Ubuntu 26.10 development cycle, it is not yet clear whether 26.10 will ship version 33 in time for its October release.

## How to get it

Users who want the new version now can watch the [Flathub](https://flathub.org/en-GB/apps/org.gnome.Shotwell) and Snap Store listings, where the update is expected to appear soon. Distributions will add it through their normal repositories.

## Why it matters

Many core Linux apps are still in the middle of moving from GTK3 to GTK4. Each port reduces the number of old toolkit versions that distributions must keep, and lets apps use newer features such as better scaling and rendering. For Shotwell users, the result is mostly invisible for now, which is a sign the port went smoothly.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/shotwell-gtk4-port-released), 13 September 2026
