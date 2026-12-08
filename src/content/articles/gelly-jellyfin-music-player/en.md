---
title: "Gelly is a desktop music player for Jellyfin and Navidrome"
description: "It is written in Rust with GTK4 and libadwaita and also works with Subsonic-compatible servers."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, audio]
date: 2026-10-30 01:45
---

Gelly is a new desktop music player for Linux that connects to self-hosted Jellyfin and Navidrome music servers. Its project describes it as a "native, lightweight music player" for those servers and compatible ones. Joey Sneddon reviewed the app for OMG! Ubuntu on 29 October 2026.

## What it is for

Jellyfin is a free, open-source media server that many people run at home to stream their own films, shows and music. Navidrome is a music-only server that uses the Subsonic API. Both have web interfaces, but a native desktop app is often faster and fits better with the rest of the desktop.

Gelly is only a front end. As OMG! Ubuntu puts it, "it won't do anything until you point it at your Jellyfin or Navidrome server." A setup wizard asks for the server address and login details on first launch.

## Features

Once connected, Gelly lets users browse, play and control music stored on the server. It offers album, artist, playlist and track views, with a grid of album covers as the default and sorting in most views. Other features include:

- a "play similar" action for a song, album or artist
- synced lyrics that scroll line by line, where available
- ReplayGain volume levelling and gapless playback
- favourite tracks
- MPRIS support, so desktop media controls and keyboard media keys work with it
- an option to trigger a library rescan on the server
- settings to turn off extra visual effects such as blurred backgrounds, use a compact mode, stop the computer from sleeping during playback and set transcoding

Lyrics download depends on Jellyfin's lyrics plugin. Gelly does not edit metadata, show the Jellyfin dashboard or manage plugins, because those tasks are handled on the server itself.

## How it is built

Gelly is written in Rust and uses GTK4 and libadwaita, the same toolkit and design library used by modern GNOME apps. That gives it the look of a native GNOME application and support for the desktop's light and dark styles. The code is on GitHub under the account Fingel.

## How to install

Gelly is available on Flathub under the app ID io.m51.Gelly, where OMG! Ubuntu says it was featured on the front page. Arch Linux users can also install it from the AUR.

## Why it matters

More people are moving their music collections to self-hosted servers to avoid streaming subscriptions or to keep files they own. Good desktop clients have been one of the missing pieces on Linux. Gelly does not try to replace the server's web interface, but for everyday listening it offers a fast, focused player that feels at home on a GNOME desktop.

Also reported by [Gelly on Flathub](https://flathub.org/en-GB/apps/io.m51.Gelly).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/gelly-jellyfin-desktop-music-player-linux), 30 October 2026
