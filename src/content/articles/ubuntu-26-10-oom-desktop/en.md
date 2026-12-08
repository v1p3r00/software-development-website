---
title: "Ubuntu 26.10 protects the desktop session when memory runs out"
description: "A runaway browser tab is now less likely to take down the whole session."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros, kernel]
date: 2026-09-20 21:15
---

Ubuntu 26.10 changes how the system behaves when memory runs out, so that a runaway app is less likely to take down the whole desktop session. Canonical engineer Jean-Baptiste Lallement described the changes in a post on Ubuntu Discourse on 18 September 2026, and OMG! Ubuntu reported on them on 20 September.

## The problem

When a Linux system runs out of memory, the kernel's out-of-memory (OOM) killer picks a process to stop. It chooses using an OOM score. On the Ubuntu desktop, many apps and core desktop services have shared the same score. In practice this meant the kernel could kill GNOME Shell, and with it the whole session, instead of the browser tab that was eating all the memory. A Launchpad bug about the shared priority scores set by dbus tracks the issue.

## What changes

Two changes ship in the ubuntu-settings package of the 26.10 development release. First, critical desktop services get a lower OOM score. "Critical desktop services now use a lower OOM score, making them less likely to be selected by the kernel OOM killer," the Discourse post says. Apps and background services keep the higher default score, so they are picked first.

Second, systemd-oomd, the user-space daemon that watches memory pressure, no longer kills the whole user session. "The automatic systemd-oomd memory-pressure kill for the whole user session is disabled," the post says.

## A first step

The post is clear about the limits. "The goal is simply to preserve the desktop session where possible," Lallement wrote, calling the work "a first step" that "does not make Ubuntu immune to OOM conditions." More detailed OOM policies for individual desktop services and apps are planned for later releases.

## Timing

The changes arrive in time for the Ubuntu 26.10 beta, due on 24 September 2026, and the final release on 15 October 2026. Users who see unexpected behaviour under memory pressure can report it in the [Discourse thread](https://discourse.ubuntu.com/t/improving-ubuntu-desktop-stability-under-memory-pressure/87945).

## Why it matters

Losing a whole session, with every open window and unsaved document, is one of the worst outcomes on a desktop. Losing one browser tab is a much smaller problem. Making the system choose the right victim is a small configuration change with a large effect on everyday reliability, especially on machines with 8 GB of RAM or less.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-memory-oomd-changes), 20 September 2026
