---
title: "Ubuntu 24.04 LTS users can now upgrade to 26.04 LTS"
description: "Canonical enabled direct in-place upgrades, which users can run now or put off."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-09-29 19:45
---

Users of Ubuntu 24.04 LTS can now upgrade directly to Ubuntu 26.04 LTS through the normal update tools. Canonical has enabled the in-place upgrade path after the first point release, 26.04.1, which came out in August. OMG! Ubuntu reported on 29 September 2026 that "users can now upgrade to Ubuntu 26.04 from 24.04 directly, without command-line workarounds."

## Why the wait

Ubuntu 26.04 LTS was released on 23 April 2026. As with earlier long-term support releases, Canonical does not offer LTS-to-LTS upgrades until the first point release is out. The months in between are used for bug fixes, packaging changes and re-testing of the upgrade process, so that machines running the older release do not break when they move to the new one.

## How to upgrade

The first step is to install all pending updates with the Software Updater. After that, the updater offers a message that Ubuntu 26.04 is available, with an "Update" button. Users who prefer the terminal can run `sudo do-release-upgrade`. In both cases a graphical wizard guides the process. If the system has software from outside the main Ubuntu repositories, a prompt about foreign packages appears. OMG! Ubuntu says that accepting it is usually safe.

## Changes to know about

The biggest change is that the default GNOME desktop no longer runs on X11. After the upgrade Xorg stays installed, but there is no GNOME Xorg session at the login screen. X11 applications still work through XWayland, which is preinstalled. Desktops such as Xfce, LXQt, Cinnamon and MATE still support X11.

The recommended amount of memory has also risen. "The distro now recommends 6GB RAM for smooth running, whereas 24.04 recommended just 4GB," the site writes. This is not enforced, so the upgrade also works on machines with less memory.

Ubuntu 26.04 brings Linux 7.0, GNOME 50, Mesa 26.0, new applications such as the Showtime video player, redesigned folder icons, performance improvements and updated drivers.

## Staying on 24.04

There is no rush for users who prefer to wait. Ubuntu 24.04 LTS receives standard updates until 2029, and Ubuntu Pro adds five more years of security fixes after that. For most desktop users, however, the upgrade path is now the simplest way to move to the new LTS.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-2604-upgrades-live-2404), 29 September 2026
