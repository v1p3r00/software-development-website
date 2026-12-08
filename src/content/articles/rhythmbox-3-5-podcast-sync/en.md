---
title: "Rhythmbox 3.5 syncs podcast progress across apps"
description: "It is the music player's first major release in nine months."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, audio]
date: 2026-08-05 19:45
---

Rhythmbox, the long-standing music player of the GNOME desktop, has reached version 3.5.0. It is the first new major series in almost a decade, after years of 3.4.x releases that began in 2016. OMG! Ubuntu reported the release on 5 August 2026, calling it the first major update in more than nine months. The most visible new feature is podcast sync.

## Podcasts that follow you

A new podcast plugin uses the gpodder.net API to sync subscriptions and play counts with other apps. It works with self-hosted servers such as oPodSync or PinePods, so users can keep "podcast subscriptions and listening progress across apps" in step, for example between Rhythmbox on a laptop and a podcast app on a phone. The episode list on the Podcasts page now shows which episodes have already been played, and podcast notifications have been redesigned.

## Lyrics and playback

The Song Lyrics plugin now fetches lyrics from lrclib.net by default, a free and open lyrics database. It can also read lyrics from .lrc files next to the music or from lyrics embedded in .ogg files, the latter with GStreamer 1.25.90 or newer.

Under the hood, the multistream playback backend is now the default, replacing the old xfade backend. Each track gets its own GStreamer pipeline, and the system sound server, PipeWire or PulseAudio, handles the mixing. The backend first appeared as an option in 3.4.9. The release also fixes 32-bit time handling ahead of the year 2038 problem, along with various bugs and packaging updates.

## How to get it

The source code is available on GNOME's GitLab, but OMG! Ubuntu could not build it on Ubuntu 26.04 LTS. A Flatpak is on Flathub, currently marked as unverified. The version in Ubuntu's own archive includes interface changes to match the desktop and will take some time to update.

## Why it matters

Rhythmbox has been part of GNOME for more than 20 years and is still shipped by many distributions, including Ubuntu. Development slowed for years, so a new major series with modern features like open podcast sync and synced lyrics shows that the project is alive. Using open standards like gpodder.net and lrclib.net also keeps users independent from commercial streaming platforms.

Also reported by [Linuxiac](https://linuxiac.com/rhythmbox-3-5-music-player-arrives-after-nearly-a-decade-in-the-3-4-series/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/rhythmbox-3-5-podcast-sync), 5 August 2026
