---
title: "Ubuntu 26.04 LTS is out with GNOME 50 and Linux 7.0"
description: "Resolute Raccoon is the first LTS release without an Xorg desktop session."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-04-23 19:45
---

Canonical has released Ubuntu 26.04 LTS, codenamed Resolute Raccoon. The new long-term support release ships with the Linux 7.0 kernel and GNOME 50, and it is the first Ubuntu release without an Xorg desktop session. OMG! Ubuntu reported the release on 23 April 2026.

## Wayland only

GNOME 50 no longer includes an X11 desktop, so Ubuntu 26.04 runs its desktop on Wayland only. Older X11 applications still work through XWayland, and their scaling on Wayland has been improved. Variable refresh rate (VRR) is turned on by default on supported displays, and Remote Desktop is now GPU-accelerated.

Under the hood, the release uses Mesa 26.0 graphics drivers, and the Nvidia driver defaults to the 595 series. ROCm and CUDA are available from the Ubuntu repositories, which makes it easier to set up GPU computing and AI tools. There is also support for SpaceMIT RISC-V hardware.

## New and replaced apps

Several default apps have changed:

- Showtime replaces Totem as the video player
- Resources replaces GNOME System Monitor
- Document Viewer gains ink tools and freeform text
- App Center can now manage Deb packages
- Security Center adds controls for encrypted installs and shows Ubuntu Pro status
- a new Telemetry panel controls Ubuntu Insights reporting

The Software & Updates tool has been removed, so there is no longer a graphical way to manage PPAs, repositories or drivers. Sudo now shows asterisks while a password is typed. The Files app is faster, folder icons are new, and the Ubuntu Dock is now opaque.

## Support and requirements

As an LTS release, 26.04 gets at least five years of updates, and Ubuntu Pro adds five more years of security coverage. Canonical recommends a 2 GHz dual-core processor, 6 GB of RAM and 25 GB of free disk space, though 4 GB of RAM still works. The 64-bit desktop ISO is now over 6 GB. ARM64, Raspberry Pi and Windows Subsystem for Linux images are also available.

## How to upgrade

Users of Ubuntu 25.10 will be offered the upgrade in the coming days. For Ubuntu 24.04 LTS, direct upgrades will open with Ubuntu 26.04.1, the first point release. Until then, OMG! Ubuntu recommends a clean install for anyone who does not want to wait.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-26-04-lts-released), 23 April 2026
