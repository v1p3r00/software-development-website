---
title: "Free 32Silicon app runs old 32-bit Mac games on Apple silicon without Rosetta"
description: "Portal 2, BioShock Infinite and DiRT 3 are among the games tested by the developer. The app needs macOS 14 or later and your own copy of each game."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini desktop computer"
coverCredit: "Photo: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-news, gaming, apple]
date: 2026-12-28 07:14
image: /articles/32silicon-32-bit-mac-games/share.jpg
---

Old 32-bit Mac games can run again on Macs with Apple silicon, thanks to a free, open-source app called 32Silicon. Developer Jackson Dam released it on December 26, and version 0.1.5 followed a day later with support for Batman: Arkham Asylum and Age of Wonders III, Notebookcheck reports.

Apple removed support for 32-bit programs in macOS Catalina in 2019. Since then, many Mac games that people had paid for could no longer be started, even if they still sit in a Steam library.

## How it works

Rosetta, Apple's own translation layer, only handles 64-bit Intel programs, so it cannot help here on its own. Apple is also phasing it out. According to Notebookcheck, from macOS 28 it will work only for certain older games.

32Silicon takes a separate route. It translates the game's Intel instructions into Arm code while the game is running. It also supplies about 18,900 system functions from the era of Mac OS X 10.6, many of which had to be adapted or rewritten from Apple's public documentation. Graphics written for OpenGL are drawn through Metal.

"32Silicon runs those programs again on today's Macs," the project page says. The code is published under the MIT license, and the author states that Apple's code was not disassembled.

## Which games run

The developer lists 16 tested games, including:

- Portal and Portal 2
- BioShock Infinite
- DiRT 3 and GRID 2
- Surgeon Simulator 2013
- PopCap titles such as Peggle, Bejeweled 3, Zuma's Revenge and Plants vs. Zombies

Left 4 Dead 2 and an older version of Half-Life are also reported to run. Some ordinary programs work too, among them iMovie HD 6, QuickTime Player 7 and Firefox 45.

In the developer's own test, Portal 2 averaged 531 frames per second at 1920x1080 on a Mac mini with the M4 chip. The Windows version running through Wine reached 116. Notebookcheck did not verify these figures. The cost is memory: 32Silicon used 2,231 MB, more than twice as much as the Windows version.

## Limits and early bugs

This is version 0.1.5 of a project that is a few days old. One user reported that LEGO Star Wars: The Complete Saga still crashes. Another got about 80 frames per second in DiRT 3 on an M2 Max with an earlier version, but with distorted sound.

Controller support is inconsistent. PowerPC programs do not run, and neither do games whose copy protection needs its own kernel extension. The app requires macOS 14 or later, although the developer has tested it only on macOS 27.

## What it means for you

If you have old Mac games on Steam, the test costs nothing but some time. You need your own copy of each game, because the app contains no game files and does not remove Steam's ownership check. Select the game under Steam Games, click Patch and keep Steam running. The Restore button undoes the change.

Take three things into account first:

- **The app is not notarized by Apple.** You have to approve it once under System Settings, Privacy & Security. Download it only from the project's own GitHub page.
- **Avoid protected online servers.** Nobody knows how Valve's anti-cheat system reacts to patched games, and a ban could affect your account.
- **Run only games you trust.** A patched game can read and change your files.

Sources: [Notebookcheck](https://www.notebookcheck.net/Free-app-runs-old-32-bit-Mac-games-such-as-Portal-2-on-Apple-silicon-without-Rosetta.1489157.0.html), [32Silicon on GitHub](https://github.com/JacksonDam/32Silicon)
