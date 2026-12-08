---
title: "Linux Mint 27 beta is available with better Wayland support"
description: "It is based on Ubuntu 26.04 LTS and Linux 7.0. The stable release is due near Christmas."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, distros]
date: 2026-11-27 00:45
---

The beta of Linux Mint 27, codenamed "Adrien", is out for testing, with a new installer, the Cinnamon 6.8 desktop, fully supported Wayland and several new apps. Joey Sneddon covered the release for OMG! Ubuntu on 26 November 2026. The final version is due "near Christmas".

## The base

Mint 27 is built on Ubuntu 26.04 LTS and will get long-term support until 2031. It ships with Linux 7.0, and Linux 7.3 is due shortly through Ubuntu's hardware enablement updates. Cinnamon 6.8 is the main edition, with Xfce 4.20 and MATE 1.26 also available.

## A new installer

Mint replaces Ubuntu's old Ubiquity installer with the live installer from LMDE, the Debian-based edition of Mint. The article warns that there is no easy dual-boot option yet, so people who want to keep Windows next to Mint will need to partition the disk manually.

## Cinnamon 6.8 and Wayland

Cinnamon 6.8 can show a different wallpaper on each monitor, supports one-to-one trackpad gestures, groups WireGuard and VPN connections in the network applet, supports the IBus and Fcitx5 input methods and adds a keyboard layout viewer. Wayland is no longer marked experimental and is described as "fully supported", but according to the article it is "still not a flawless experience, nor the default." Project lead Clement Lefebvre keeps X11 as the default for now. The screen lock and screensaver were rebuilt to work on Wayland.

## New apps

Mint's own XApps grow by several tools: Velocitty becomes the default terminal, Superlight is a system monitor, Unfold handles archives (without drag and drop so far) and Xepub reads e-books. A new calendar app supports local and online calendars, and the screenshot tool was rewritten. The Nemo file manager gets a preview pane on F7 and an interactive search that filters a folder as you type. The System Administration tool can now edit user accounts, set environment variables and manage kernels. Hibernation returns with a Sleep Modes panel, as long as swap is at least as large as RAM.

## How to try it

Beta images are on Mint's mirrors, and bugs go to the project's mint27-beta tracker on GitHub. As with any beta, it is meant for testing, not for a main machine.

Also reported by [the Linux Mint blog](https://blog.linuxmint.com/?p=5120).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-mint-27-beta-download), 26 November 2026
