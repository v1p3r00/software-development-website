---
title: "Banshee music player returns as a Snap"
description: "Alan Pope packaged Banshee 2.6.2, the last stable release from 2014."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, audio]
date: 2026-09-25 19:45
---

Banshee, the music player that shipped as Ubuntu's default audio app in 2011 and 2012, is back as a Snap package. Developer Alan Pope, known as popey, packaged the old Banshee 2.6.2 so it can run on current Ubuntu releases. OMG! Ubuntu reported on the package on 25 September 2026.

## What the Snap is

The Snap runs Banshee 2.6.2, the last stable release from 2014. According to its Snap Store description, the build has "compatibility fixes and restores selected online services," but it warns that not all of the old services may work. It is not an official continuation of the project. OMG! Ubuntu calls it a "reanimated corpse" rather than a reincarnation.

## What works and what does not

In OMG! Ubuntu's test on Ubuntu 26.04 LTS, Banshee loaded a music folder quickly and played every music format tried. Album covers displayed correctly, MPRIS and media keys worked, and the original tray applet appeared.

Some features are broken. Logging in to Last.fm fails with a "Could not launch URL" error, and video playback does not work. To read music from an external drive, the Snap needs extra permission with `sudo snap connect banshee:removable-media`. Banshee is a GTK2 application, so its interface scales poorly with fractional scaling on modern screens, and bugs from 2014 are still there.

## A bit of history

Banshee replaced Rhythmbox as Ubuntu's default music player in 2011. It was written in Mono, the open-source reimplementation of parts of Microsoft's .NET created by Miguel de Icaza. Ubuntu later dropped Banshee, gBrainy and Tomboy from the default install because of disk space and Mono dependencies, and Rhythmbox returned. Debian removed Banshee from its archives in 2018 because it relied on outdated libraries. In 2024 Microsoft handed stewardship of Mono to the Wine project.

## How to install

Banshee can be found by searching for it in Ubuntu's App Center, or installed with `sudo snap install banshee`. It depends on the Core22 runtime, which is installed automatically where it is missing, such as on Ubuntu 26.04 LTS.

## Why it matters

For most users Banshee is a piece of nostalgia rather than a daily player, and modern alternatives are better maintained. But the package shows how Snap and similar formats can keep old desktop software running long after distributions have dropped it, with its dependencies bundled inside.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/banshee-music-player-snap-ubuntu), 25 September 2026
