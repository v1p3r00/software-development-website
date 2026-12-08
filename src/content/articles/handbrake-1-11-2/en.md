---
title: "HandBrake 1.11.2 fixes two-pass encoding crashes"
description: "The update also fixes WebM on Linux and a memory leak in several encoders."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, creative-tools, video-production, open-source]
date: 2026-06-08 00:15
---

HandBrake 1.11.2 is out, a maintenance update to the free video transcoder that fixes crashes and memory leaks in two-pass encoding and makes WebM files easier to open on Linux. OMG! Ubuntu reported on 7 June 2026 on the release, which updates the 1.11 stable series.

## Two-pass fixes

Two-pass encoding analyses a video in a first pass and uses that information to distribute bits more efficiently in the second, which usually gives better quality at a target file size. Version 1.11.2 fixes two problems with it:

- A crash during two-pass lossless encodes with the x265 encoder
- A memory leak during two-pass encodes with the MPEG-4, MPEG-2, VP9 and FFV1 encoders

## WebM on Linux

On Linux, WebM has been added to the list of supported file types in HandBrake's `.desktop` file. HandBrake could already handle WebM files, but now they can be opened directly from the file manager's right-click menu with "Open with HandBrake." It is a small change that makes the app fit better into Linux desktops.

## Other changes

- Better handling of unsupported presets on Windows and macOS
- A fix for automatic audio track names on Windows
- An updated list of valid dither and encoder combinations
- A fix for the 7.1 channel layout with Core Audio AAC
- A VobSub subtitle palette fix for MP4 files

The release also updates bundled libraries to FFmpeg 8.0.2 and SVT-AV1 4.1.0. SVT-AV1 is the AV1 encoder used by many tools, and updates often bring speed and quality improvements.

## How to get it

HandBrake is free and open source and runs on Windows, macOS (current builds require Apple Silicon) and Linux. The update can be downloaded from the [GitHub releases page](https://github.com/HandBrake/HandBrake/releases/latest) or HandBrake's website. On Linux, the Flathub version should receive the update within days.

Ubuntu 26.04 LTS ships version 1.11.1 in its own repositories. OMG! Ubuntu advises users who install HandBrake through the App Center to choose the deb package rather than the unofficial Snap, which has not been updated since 2019.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/handbrake-update-open-webm-linux), 7 June 2026
