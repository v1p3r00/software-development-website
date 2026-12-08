---
title: "GIMP 0.54 from 1996 now runs as a Flatpak"
description: "Developer balooii packaged the pre-GTK version for 64-bit Linux desktops with Wayland."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, history]
date: 2026-06-29 01:15
---

A version of GIMP from 1996 can now be installed on a modern Linux desktop. OMG! Ubuntu reported on 29 June 2026 that a developer known as balooii has packaged GIMP 0.54, an early preview of the free image editor, as a Flatpak that runs on 64-bit Linux systems with Wayland.

## A piece of open-source history

GIMP 0.54 came out in 1996, two years before version 1.0 in 1998. Its interface was built on Motif, a toolkit that was not open source at the time. The GIMP project's own history page says Motif made "efficient distribution to a lot of users impossible."

That problem led to one of the most influential pieces of Linux software. Peter Mattis, a UC Berkeley student and one of GIMP's founders, replaced Motif with a new toolkit written for the program: GTK, the GIMP Toolkit. In 1997 GTK became the foundation of the GNOME desktop, and it remains one of the two main toolkits for Linux applications today.

Version 0.54 also has a place in Linux culture. According to OMG! Ubuntu, Larry Ewing drew the original Tux penguin, the Linux mascot, in this version of GIMP using a mouse.

## What runs and what doesn't

The Flatpak appears to be the earliest GIMP version whose source code is still available to build. It already had a plug-in system, although OMG! Ubuntu notes that the Motif interface put off many early contributors.

Users should not expect a usable editor by today's standards. The build is a beta with bugs. It has no layers, effects sit behind a right-click on the canvas, and the text tool may need legacy X11 fonts. Wilber, the GIMP mascot, is also missing because it came later. OMG! Ubuntu describes it as a tool for nostalgia or retro art, not serious work. The packager calls the audience "the two people out there" who want it.

## How to install it

This is a community project, not an official GIMP release. The Flatpak file is on balooii's page on the GNOME GitLab. On Ubuntu, users install Flatpak if needed and run `flatpak install --user gimp-0.54.1-10.flatpak`. If the text tool fails, installing the `xfonts-base` package should help.

The maintainer plans to add more plug-ins from the period and tutorials later. The project also has its own website on GNOME's GitLab Pages.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/gimp-1996-flatpak), 29 June 2026
