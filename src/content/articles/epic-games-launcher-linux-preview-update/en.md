---
title: "Epic's Linux launcher preview moves to GE-Proton 11-14"
description: "Epic keeps fixing bugs in the preview of its Games Launcher for Linux."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, gaming]
date: 2026-12-05 11:45
---

Epic Games has updated the Linux preview of its new Epic Games Launcher to use GE-Proton 11-14, a much newer version of the community compatibility tool that runs Windows games on Linux. GamingOnLinux owner Liam Squires-Hand reported the change on 5 December 2026.

## From GE-Proton 10 to 11

Until now, the launcher ran games with GE-Proton 10-34, a release from March 2026. Version 0.129.0 of the launcher, released on 4 December, changes that. The release notes state: "Linux: GE-Proton 11 is now supported, and the launcher will now use version GE-Proton11-14." GE-Proton 11-14 itself came out a few weeks earlier.

Squires-Hand wrote that the switch should bring "hopefully *much* improved compatibility" with games from the Epic Games Store. Users do not need to do anything: the launcher updates the compatibility tool in the background and stores it under `~/.local/share/com.epicgames.eglv2/compat/runtime`. The app does not let users pick a different Proton version.

GE-Proton is maintained by the developer known as GloriousEggroll. It builds on Valve's Proton and adds extra fixes and media codecs that the official version does not ship.

## A busy week of updates

The Linux preview first appeared in October 2026, when Epic also announced native Linux support for the launcher and work towards Fortnite on Linux with an upgraded Easy Anti-Cheat. Since then, Epic has shipped updates at a fast pace. Within one week, versions 0.125.0 to 0.129.0 arrived.

Among the changes, version 0.128.0 fixed two Linux problems: clicking a notification did not restore a minimised launcher, and the tray menu sometimes failed to bring the window forward. Version 0.127.0 pauses downloads when the drive is full and offers a "Play offline" option when sign-in fails at launch. Earlier builds fixed games that sometimes started twice and let users undock the social panel into its own window.

## Community reaction

Readers on GamingOnLinux debated the move. Some asked why Epic can ship GE-Proton while Valve keeps its own Proton separate. One commenter said the launcher downloads GE-Proton from GitHub after the user agrees, rather than Epic distributing it.

For Linux players, an official launcher that handles compatibility on its own is a big change from earlier years, when Epic games needed third-party tools such as Heroic or Lutris. The newer Proton base should help more games work out of the box, though the store's anti-cheat titles still depend on what each developer allows.

The full changelog is in Epic's [launcher release notes](https://launcher.epicgames.com/release-notes).

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/epic-games-launcher-preview-for-linux-adds-in-ge-proton-11-14/), 5 December 2026
