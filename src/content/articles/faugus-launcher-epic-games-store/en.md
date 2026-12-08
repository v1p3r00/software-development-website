---
title: "Faugus Launcher adds Epic Games Store support on Linux"
description: "The open-source game launcher is quickly improving its Epic support."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, gaming, open-source]
date: 2026-12-07 14:15
---

Faugus Launcher, an open-source game launcher for Linux, now supports the Epic Games Store. Version 2.6.3 lets players log in to Epic, pick from the games they own and install them, GamingOnLinux reported on 7 December.

## How the Epic support works

Faugus Launcher uses Legendary, the same open-source Epic backend that the Heroic Games Launcher relies on and that the Heroic team develops. Players log in from Faugus's Epic screen. After that, clicking the Title field lists every game the account owns, and typing filters the list. A new field lets players choose where a game is installed.

The launcher checks each game when it starts. If the installation is missing or incomplete, Faugus installs or updates it automatically. The right-click menu gains Repair and Uninstall options, and the older Epic installer has been removed.

According to GamingOnLinux, the push for Epic support was prompted by Fortnite's arrival on Linux, which is currently in beta.

## Other changes in 2.6.3

The launcher can now show icons for the platform or store each game comes from. Release notes appear after an update, and users can turn this off. The AppImage package now comes in two versions. The Full version bundles all dependencies. The Light version uses packages already on the system, such as pillow, pygobject, gtk4, libadwaita, libmanette and webkitgtk-6.0, which makes the download smaller.

## Why it matters

Epic's store has no official Linux client. Linux players have so far used tools like Heroic or Lutris to reach their Epic libraries, usually running the Windows games through Proton or Wine. Faugus adds another option for people who prefer its simpler interface. Because it uses Legendary, it builds on code that has been tested by the Heroic community for years.

Faugus Launcher is a lightweight launcher for running Windows games on Linux. It is popular with Steam Deck and desktop Linux users who want to manage non-Steam games in one place.

The quick pace of updates suggests that the Epic integration will keep improving. Users who run into problems can report them on the project's GitHub page.

See the [Faugus Launcher 2.6.3 release](https://github.com/Faugus/faugus-launcher/releases/tag/2.6.3) and the [Legendary project](https://github.com/legendary-gl/legendary).

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/faugus-launcher-brings-epic-games-store-support/), 7 December 2026
