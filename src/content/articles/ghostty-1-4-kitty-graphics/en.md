---
title: "Ghostty 1.4 terminal adds the full Kitty graphics protocol"
description: "The release comes after seven months of work and supports animated images."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source, dev]
date: 2026-10-29 06:15
---

Ghostty 1.4.0, a new version of the open-source terminal emulator, was released on 27 October 2026 after seven months of work. According to the release notes, 172 contributors made 2,889 commits. The headline feature is complete support for the Kitty graphics protocol, including animated images, along with large cuts in memory use.

## Full Kitty graphics support

The Kitty graphics protocol lets programs show images directly inside a terminal. Ghostty already supported most of it. Version 1.4 adds animation and relative placements, and the release notes say the implementation now covers 100% of the published specification. The Ghostty team says this makes it the first terminal outside Kitty itself to do so. Image parsing is also about 16 times faster in a 64 MiB benchmark.

## Less memory

Scrollback, the history of lines that have scrolled off screen, is now compressed when the terminal is idle. The release notes put the saving at 70% to 90% of physical memory for typical text. The history is decompressed when the user scrolls back or searches. The default scrollback limit rose from 10 MB to 50 MB. An empty terminal on macOS now uses about 16 KiB instead of 128 KiB, and with 20 hidden macOS tabs GPU memory dropped from about 385 MiB to 18 MiB.

## Faster I/O

Reading from the terminal and parsing its output now run on separate threads. On macOS this raised throughput by 25% to 55%. Printing a 150 MB file with `cat` dropped from 1.5 seconds to 566 milliseconds.

## Other changes

- a new `ghostty +ssh` wrapper installs Ghostty's terminal description on remote hosts
- support for the Kitty clipboard protocol
- an EGL-based renderer on Linux with sharper text at fractional scaling such as 125% and 150%
- drag-and-drop for splits in the GTK version
- fixes for macOS 27

There are breaking changes. The `copy-on-select` option has new values, some GTK shortcuts moved, and `scrollback-limit` is now `scrollback-limit-bytes`.

## Who can install it

The Linux build now needs GTK 4.18 and libadwaita 1.7, so Ubuntu 24.04 LTS is no longer supported, as OMG! Ubuntu points out. Ubuntu 26.10 packages Ghostty in its own repositories, but not the newest version. On macOS the official builds update themselves. OMG! Ubuntu also notes that future JetBrains IDEs will use Ghostty's `libghostty` library for their built-in terminals.

Also reported by: [Linuxiac](https://linuxiac.com/?p=221857)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ghostty-1-4-released), 29 October 2026
