---
title: "Ubuntu's old Unity desktop rebuilt on Wayfire and libadwaita"
description: "Community member Muqtxdir showed the experiment in a video."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-05-07 01:45
---

A member of the Ubuntu community is rebuilding the look of Unity, Ubuntu's former desktop, on top of the Wayfire Wayland compositor. OMG! Ubuntu reported on the project on 6 May 2026. A demo video shows a working launcher, dock and top panel that are recognisably Unity, built with modern GTK4 tools.

## Who is behind it

The work comes from Muqtxdir, who helps maintain Ubuntu's Yaru theme and contributes to Vanilla OS. The developer describes the project as "re-building ubuntu's unity shell in a wayfire session through gtk4-layer-shell and libadwaita widgetry." In practice this means the panels and launcher are separate GTK4 programs that use gtk4-layer-shell to place themselves on the screen in a Wayland session, and libadwaita for their widgets.

## What it looks like

In the demo, the launcher, dock and panel are clearly inspired by Unity. OMG! Ubuntu writes that the result is Unity "in spirit, if not identical in detail," with a flatter look and plenty of background blur. Some stuttering in the video is down to the processing of the recording, according to the report.

## Not an official revival

OMG! Ubuntu stresses that this does not appear to be a formal effort to bring Unity back. There is no Discord server, no public Git repository and no roadmap, and there are no instructions for trying it out. For now it is a demonstration of what is possible with current tools.

## Background

Unity was Ubuntu's default desktop from 2011 until Canonical switched to GNOME in Ubuntu 17.10. It ran on X11 and the Compiz window manager, and was never ported to Wayland. A community edition, Ubuntu Unity, keeps the classic desktop alive as an official Ubuntu flavour.

Wayfire is a Wayland compositor known for Compiz style effects, which makes it a natural base for recreating a desktop that grew up on Compiz. Layer shell based panels are also how many newer Wayland desktops and shells are built. If the project grows, it could offer Unity fans a version of the familiar layout that runs on Wayland, which most major distributions now use by default.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-unity-desktop-wayfire-recreation), 7 May 2026
