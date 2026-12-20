---
title: "Wine 12.0-rc3 brings 50 bug fixes, including one reported 19 years ago"
description: "The third release candidate for Wine 12.0 fixes 50 known bugs, among them a 2007 report about Reason's menus, ahead of a stable release in January."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, wine]
date: 2026-12-20 07:24
image: /articles/wine-12-0-rc3-released/share.jpg
---

The Wine project has published Wine 12.0-rc3, the third weekly release candidate on the way to the Wine 12.0 stable release. The build, released on December 18, lists 50 known bug fixes since the previous candidate, Phoronix reports. One of them closes a bug report filed in 2007, which makes it 19 years old.

## A bug from 2007

The oldest fix in this round is bug 10845. It describes the application menu not working in Reason, the digital audio workstation from Propellerhead. According to Phoronix, the code change that actually solved the problem landed in Wine's win32u component at the end of October. The developers only recognized this week that the change had also resolved the old report, so it now appears in the rc3 list.

Long-running reports like this are not unusual for Wine. The project tries to reimplement Windows behavior closely enough that Windows programs run on Linux, macOS and other systems without modification. Older applications often depend on details of Windows that are hard to reproduce, and a fix in one part of the code can quietly solve problems that were filed years earlier.

## What else is fixed

The other 49 fixes cover a wide range of software. Phoronix lists problems with MSYS, installation issues with Adobe Creative Cloud, game controller problems and Ubisoft Connect issues. Alt+Tab not working in Guild Wars has been fixed, as has Sony Vegas 13 failing to start. Problems with Euro Truck Simulator under XWayland are also addressed, along with a number of smaller issues.

Wayland support gets attention in this release as well. Fixes cover keyboard menu navigation and activation in the racing game e-Racer, and an issue with the Steam client running under XWayland. Wayland has become the default display server on many Linux distributions, so these fixes matter for a growing share of desktop users.

For comparison, the previous candidate, Wine 12.0-rc2, shipped with 29 bug fixes. The first release candidate arrived earlier in December. During the release candidate phase the project focuses on bug fixes instead of new features.

## When Wine 12.0 arrives

Release candidates will continue on a weekly schedule until Wine 12.0 is ready. Phoronix expects the stable release sometime in January 2027, in line with the project's usual pattern of shipping a new stable version at the start of each year. The full changelog for 12.0-rc3 is available on the WineHQ GitLab release page.

## What it means for you

For most users the release candidates are a preview. Anyone who runs Windows software on Linux through Wine, or through tools built on top of it, can test rc3 now to check whether their applications work and report regressions before the stable release. People who use audio software such as Reason, video editors like Sony Vegas or games such as Guild Wars and Euro Truck Simulator may notice the specific fixes in this build. Those who prefer a stable setup can wait for Wine 12.0 in January, when distributions and downstream projects usually start to pick up the new version.

Source: [Phoronix](https://www.phoronix.com/news/Wine-12.0-rc3-Released)
