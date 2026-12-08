---
title: "Ubuntu 25.04 support ends on 15 January"
description: "Users need to move to 25.10 for security updates."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-01-08 04:45
---

Ubuntu 25.04 "Plucky Puffin" reaches the end of its support on 15 January 2026. OMG! Ubuntu reminded users on 8 January 2026 that after that date the release will receive no more security patches, application updates or bug fixes.

## What end of life means

Ubuntu 25.04 is an interim release. It came out in April 2025 and, like all non-LTS versions, received nine months of updates. Once support ends, the system still boots and runs, but any newly found security flaws stay unpatched.

Third-party software is affected too. Vendors, PPAs and other APT repositories usually stop publishing packages for a release once it reaches end of life. Canonical eventually moves the release's repository to its archive server, which makes installing packages with apt harder.

## The upgrade path

Users should upgrade to Ubuntu 25.10 "Questing Quokka". It can be done with the Upgrade button in Software Updater or by running `sudo do-release-upgrade` in a terminal. The in-place upgrade usually takes 30 to 60 minutes, and OMG! Ubuntu recommends backing up files first.

Two things to watch:

- Third-party PPAs and repositories are disabled during the upgrade and must be re-enabled afterwards in Software & Updates.
- GNOME 49 in Ubuntu 25.10 runs only on Wayland. Users who rely on an X11 (Xorg) session should consider another desktop or a reinstall with Ubuntu 24.04 LTS.

## A short stop

Ubuntu 25.10 itself has about six months of support left, until around July 2026. The next long-term release, Ubuntu 26.04 LTS "Resolute Raccoon", is expected in April 2026.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/ubuntu-25-04-end-of-life), 8 January 2026
