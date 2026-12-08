---
title: "Hedge Canopy finds footage by description, even on unplugged drives"
description: "The macOS and Windows app uses a local vision model of about 2 GB and costs 179 dollars per activation."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, creative-tools, video-production, apps]
date: 2026-12-07 17:15
---

Hedge, the company behind the video tools OffShoot and EditReady, has released Canopy, an app that finds footage when you describe the shot, even if the drive holding it is not plugged in. Canopy 27.1 is out in Early Access for macOS and Windows, CineD reported on 7 December.

## Why Hedge built it

Video teams store years of footage on many hard drives, SSDs and network shares. Finding one clip often means plugging in drive after drive. Hedge says many users asked for something like Kyno, a media management tool that, according to Hedge, "has barely changed" since Signiant bought it in 2021.

## How Canopy works

For each disk or folder a user adds, which Canopy calls a "location," the app builds a catalogue of thumbnails, metadata and what Hedge calls visual understanding. Locations can be a whole drive or a single folder on an HDD, an SSD, a NAS over SMB or LucidLink. Canopy indexes files where they are and does not move or rename them.

The main feature is Contextual Search. Users type a plain-language description and Canopy finds matching clips by their image content, without anyone tagging them first. This needs an optional vision model, a download of about 2 GB. According to Hedge's documentation, analysis and search run on the user's own computer, and no footage is sent to an online service. Hedge warns that Contextual Search "may not recognize every shot," and Canopy does not create keywords by itself. Searches by file name and keyword work without the AI model, and typing "@" in the search bar adds filters such as camera or frame rate.

Once a location has been processed, it can be disconnected. Thumbnails, metadata and search data stay in the catalogue, and the AI analysis can even continue while the drive is offline. When a user needs the original file, Canopy says which drive to connect. The Inspector panel lists every location that holds a copy of a clip, which CineD calls a real time-saver.

## Limits

This is a first release. Canopy does not watch locations for new files, so users must run "Scan for Changes" by hand, and a drive should not be unplugged before processing ends. There is no shared catalogue for teams yet, only exportable reports.

## Price

A perpetual licence costs 179 dollars per activation and includes one year of updates. After that, updates cost 119 dollars a year, and users who stop paying keep their version. A project licence costs 29 dollars a month. Activations can move between Macs and PCs, the app works offline after activation, and a free trial lasts ten days. Canopy is sold only through Hedge's own store.

See the [Canopy product page](https://hedge.co/products/canopy).

Source: [CineD](https://www.cined.com/hedge-canopy-released-in-early-access-find-footage-by-describing-the-shot-even-on-disconnected-drives/), 7 December 2026
