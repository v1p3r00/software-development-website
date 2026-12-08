---
title: "GIMP 3.2.8 improves right-to-left text"
description: "It is the fourth maintenance release of the 3.2 series."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, creative-tools, open-source]
date: 2026-11-04 00:15
---

The GIMP team has released GIMP 3.2.8, a maintenance update that improves the text tool for right-to-left languages and fixes a long list of smaller problems. The release was announced on 2 November 2026, and Joey Sneddon covered it for OMG! Ubuntu the next day, summing it up plainly: "No shiny new features ship, as fixes and fine-tuning are the primary focus."

## Better right-to-left text

The biggest user-facing change is in the text tool. Support for right-to-left languages such as Arabic and Hebrew has been improved. The arrow keys now move through the text in the expected direction, and the on-canvas text editor shows icons for the text direction.

When no direction has been set, GIMP now uses the Unicode Bidirectional Algorithm to choose one based on the first character typed. A user who starts typing in Hebrew gets right-to-left text without changing a setting.

## Smaller fixes

The rest of the release is a set of smaller improvements:

- dialogs open in better positions
- the Preferences dialog loads faster
- the Add Border filter can make colourful, semi-transparent borders
- when adding a linked layer file, OK can no longer be clicked before the file has loaded, while Cancel stays available
- large gradients, around 6000 pixels, are cached, and the "marching ants" selection animation uses fewer resources
- HEIF loading has been changed to allow larger images
- fixes for macOS and Windows cover theme matching, printing and window behaviour
- several libraries bundled with GIMP received security updates

For developers, the project has added a GUI testing suite to catch interface regressions during development, and the team says more details will follow.

## Where it fits

GIMP 3.2 arrived in March 2026 as the second feature release of the GIMP 3 series. Version 3.2.8 is its fourth maintenance update, following 3.2.6 in September. Regular bug-fix releases like this are part of the team's effort to ship smaller updates more often instead of waiting years between versions, as happened before GIMP 3.0.

## How to get it

GIMP 3.2.8 is available as an AppImage for Linux and as installers for Windows and macOS, all for 64-bit Intel or AMD and 64-bit ARM. It can also be installed from Flathub, the Snap Store and the Microsoft Store. Users who installed GIMP from one of those stores will receive the update there.

For users who work with right-to-left scripts, this is a release worth installing. For everyone else it is a routine but welcome round of polish.

Also reported by [GIMP](https://www.gimp.org/news/2026/11/02/gimp-3-2-8-released/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/gimp-3-2-8-brings-bug-fixes-fixes-fixes), 3 November 2026
