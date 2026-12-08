---
title: "gThumb 4.0 is a GTK4 rewrite with a libadwaita interface"
description: "The image viewer is now written in Vala and uses the modern GNOME file chooser."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-09-29 06:15
---

gThumb 4.0, the image viewer and organiser for Linux, is now stable after a full port to GTK4 and libadwaita and a rewrite in the Vala programming language. The new version looks like a different application, with a more modern GNOME-style interface and several new features. OMG! Ubuntu reported the release on 29 September 2026.

## A new look

The interface has more padding and spacing, and buttons, toolbars and labels are easier to read. Some controls, such as zoom, now float over the image instead of sitting in a separate bar. On GNOME, gThumb uses the modern file chooser with icon thumbnails. Newer library versions in the backend also improve performance. An alpha of the rewrite was first shown in May 2026.

## New features

The editor gains a censor tool for hiding parts of an image. gThumb now supports animated WebP and PNG files and can save images as JPEG XL. In the viewer, touchpad gestures work: a horizontal swipe changes images and a pinch zooms. The side buttons on a mouse also move between images.

Smaller changes include a fade-in effect in slideshows, cached metadata, frame rate and sample rate in video metadata, tags sorted by name, a fast resize algorithm for large images and seeking in videos with the up and down arrow keys.

## Removed features

Some older tools did not make it into 4.0. Web albums, the contact sheet and the tool to find duplicate images have been removed. Users who rely on them may want to keep the old version for now.

## How to install

Source code is available from the project's GitLab at gitlab.gnome.org. At the time of the report, the unofficial Flathub and Snap packages had not been updated. A third-party PPA offers packages for Ubuntu 26.04 LTS. Ubuntu 26.10 does not yet ship 4.0, so `sudo apt install gthumb` still installs the GTK3 version.

## The bigger picture

gThumb is part of a wider move of Linux photo tools to modern toolkits. Shotwell is also being ported to GTK4, and KDE has a new Photos application set to replace Gwenview. For GNOME users, gThumb 4.0 brings one of the long-standing image organisers in line with the look of current GNOME apps.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/gthumb-4-0-improved-ui), 29 September 2026
