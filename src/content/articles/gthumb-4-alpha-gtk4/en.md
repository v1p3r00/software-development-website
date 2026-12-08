---
title: "gThumb 4.0 alpha shows its GTK4 redesign"
description: "The rewrite adds animated WebP and PNG support, JXL export and a censor filter."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-05-03 17:45
---

gThumb, a long running image viewer and organiser for Linux, has been ported to GTK4 and libadwaita in an alpha build of version 4.0. OMG! Ubuntu reported on the alpha on 3 May 2026 and wrote that the app is barely recognisable after its redesign. The code has also been rewritten in Vala.

## A new look

The port brings gThumb in line with the current GNOME design language. OMG! Ubuntu describes better spacing and a clearer visual hierarchy. The sidebar with image properties has more room, and the thumbnail strip can be toggled and now sits on the left. The tools in the image editor have text labels and new icons, and the preferences have been reorganised.

## New features

The alpha adds several new capabilities:

- support for animated WebP and PNG images
- export to JPEG XL (JXL), a newer image format with better compression than JPEG
- a censor filter that pixelates or blurs parts of an image, for example faces or number plates

## What is missing for now

Some older features are not part of the alpha. Web albums, the contact sheet, the dialog for adjusting the time of individual images and the tool for finding duplicate images are gone in this build. According to OMG! Ubuntu, these could come back in later versions.

## How to try it

The alpha is meant for testing, not daily use. It can be built from source with the Meson build system, or installed on Ubuntu from an unofficial PPA on Launchpad. Users who rely on the removed features should stay with the stable GTK3 version for now.

## Why it matters

GTK3 apps still work on modern GNOME desktops, but they look increasingly out of place next to apps built with GTK4 and libadwaita. Many GNOME and third party apps have made this move in recent years. gThumb has been developed for more than two decades and is a common choice for organising photo collections on Linux, so its port is a sign that even long established apps are adopting the new toolkit. The rewrite in Vala, a language designed for GNOME development, could also make the code easier to maintain.

Also reported by: [UbuntuHandbook](https://ubuntuhandbook.org/index.php/2026/04/gthumb-gtk4-libadwaita-image-organizer/)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/gthumb-gtk4-port-redesign), 3 May 2026
