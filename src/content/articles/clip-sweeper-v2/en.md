---
title: "Clip Sweeper v2 cleans up video project drives on Mac"
description: "The free app adds DaVinci Resolve CSV import and visual drive mapping."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, creative-tools, video-production, apps]
date: 2026-07-08 10:45
---

Clip Sweeper, a free Mac app for cleaning up video project drives, has reached version 2. CineD reported the release on 8 July 2026. The new version adds support for DaVinci Resolve projects, new ways to see where disk space goes and safer deletion, aimed at editors whose drives fill up with footage that never made it into a timeline.

## The problem

Video projects grow fast. Camera cards are copied in full, proxies and renders pile up, and after a job is delivered nobody remembers which clips were actually used. Deleting by hand is risky, because one missing file can break a project that a client later wants to revisit. Clip Sweeper analyses project files to find media that no timeline uses and helps reclaim that space.

The app was made by Leland Dutcher and started as a tool for analysing Adobe Premiere Pro projects.

## What is new in version 2

The biggest addition is DaVinci Resolve support. Because Resolve stores projects in a database rather than as separate files, the workflow is indirect. In Resolve, the user creates a Smart Bin that collects all clips with a usage count of zero, exports its metadata as a CSV file and imports that file into Clip Sweeper. The app then finds the media on disk and labels those files "DaVinci CSV" instead of "Unused."

Other changes, according to CineD:

- Besides the existing Table view, a new Cards view shows larger tiles with previews that scrub on hover.
- A new Map view shows reclaimable media as a storage treemap, so the biggest space wasters stand out.
- Protected Folders exclude stock footage, sound effects, graphics and shared assets from any cleanup.
- A virtual recycle bin stages files before removal. From there they can be restored, moved to the Trash, moved to another drive or deleted permanently.
- The app is built to handle hundreds of projects, network and cloud-backed drives and thousands of offline assets.

Previews work for professional formats including MXF, Sony XDCAM, R3D, ARRIRAW, BRAW, ProRes and DNG, as well as H.264 and HEVC. The app uses Apple's Pro Video Formats where installed and a built-in fallback decoder otherwise.

## Price and requirements

Clip Sweeper v2 is free on the Mac App Store and requires macOS 14 or later.

## Why it matters

Storage is one of the hidden running costs of video work, especially for freelancers and small studios that keep archives on local RAID arrays. Tools that clean drives safely, with a way to undo mistakes and to protect shared libraries, can save both money and hours of manual checking. Support for Resolve, which many independent editors now use, makes the app relevant to a much larger group.

Also reported by [Clip Sweeper blog](https://clipsweeper.com/blog/clip-sweeper-v2).

Source: [CineD](https://www.cined.com/clip-sweeper-v2-now-available-free-mac-app-for-cleaning-video-project-drives/), 8 July 2026
