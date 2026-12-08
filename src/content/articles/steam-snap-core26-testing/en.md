---
title: "Steam Snap moves to a core26 base in testing"
description: "The new channel uses Ubuntu 26.04 LTS as its base with a separate snap for newer GPU drivers."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, gaming, distros]
date: 2026-09-20 23:15
---

Canonical has opened a testing channel for its Steam snap that moves the package to a new core26 base, built on Ubuntu 26.04 LTS. The test build comes with a separate content snap, gaming-graphics-core26, which supplies newer GPU drivers including an updated Mesa stack. OMG! Ubuntu reported the change on 20 September 2026.

## What changes

The Steam snap does not use the graphics drivers and system libraries of the host system. It brings its own runtime and a separate content snap with the drivers. Until now that runtime was core24, based on Ubuntu 24.04 LTS. The new channel moves it to core26 and pairs it with the gaming-graphics-core26 snap.

This matters most for people who stay on an LTS release. They can run Steam on newer components, including a newer Mesa, without upgrading the whole operating system. OMG! Ubuntu also mentions possibly better performance, but notes that this was not measured.

## How to test

Users who want to try it can switch with one command:

`snap refresh steam --channel stable/core26`

To go back to the regular core24 build, the command is `snap refresh steam --stable`. Testers are asked to use Steam as they normally would: install and play games, change settings, and report anything that breaks.

## Expect bugs

Canonical says the packages should be treated as a beta and that testers should expect "behavioural quirks and bugs." Problems go to the issue tracker of Canonical's steam-snap project on GitHub, not to Valve. Valve does not support the snap in any form, and its own official package for Ubuntu is a .deb file.

The announcement and discussion are on [GitHub](https://github.com/canonical/steam-snap/discussions/538), and the test code is in the core26 branch of the same repository.

## What it means

The general view among users, as OMG! Ubuntu sums it up, is that the snap runs as well as Valve's .deb and sometimes better. The move to core26 keeps the snap in step with the newest LTS base. If testing goes well, core26 is expected to become the default for everyone who installs Steam from the Snap Store.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/steam-snap-core26-testing), 20 September 2026
