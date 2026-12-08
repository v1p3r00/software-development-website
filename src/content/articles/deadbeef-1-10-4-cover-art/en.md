---
title: "DeaDBeeF 1.10.4 adds cover art editing and layout undo"
description: "The open-source music player also plays HLS streams through ffmpeg and fetches covers from MusicBrainz again."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, audio]
date: 2026-12-07 05:45
---

DeaDBeeF, a lightweight open-source music player for Linux, Windows and macOS, has reached version 1.10.4. The update brings a new artwork editor, undo and redo in the layout designer, and playback of network streams and HLS through ffmpeg, OMG! Ubuntu reported in December.

## Cover art returns

Album art gets the most attention in this release. The MusicBrainz cover art fetcher, which had been switched off, works again. A new Artwork tab in the track properties window lets users view and manage embedded cover images, including several covers in one file for FLAC, Ogg, Opus, APEv2 and MP4 tags.

Users can now choose how the media library shows album art: hidden, beside folders, beside tracks or both. A new playlist column can show each track's cover.

## Easier layout design

DeaDBeeF is known for its customisable interface, which users build from panels in a design mode. Version 1.10.4 adds undo and redo to that mode, so a wrong move no longer means starting again. Two one-click layout presets in the menu offer quick starting points.

In the GTK3 interface, search fields now have a clear button, and the colours of the scope and spectrum analyser can be customised.

## Under the hood

Through ffmpeg, the player can now play network streams and HLS, the streaming format used by many internet radio stations and video sites. Other additions include 32-bit ALAC support, plugin actions from the command line, a -q4 preset for MP3 encoding with LAME, DSD over PCM (DoP) output in the WavPack plugin, a fallback to unsynced lyrics, reading and writing of the ID3v2 TPE2 (album artist) tag, the AAC profile in track properties and clock speed options for SID chiptune files.

Mac users get Liquid Glass visual effects, the ability to drag tracks into other apps and QuickLook previews with the space bar.

The release also fixes more than 30 reported issues, among them a crash-prone CD audio plugin, buffer overflows in the spectrum analyser and hangs in the GTK interface.

## How to get it

Installers for Windows, macOS and Linux are on SourceForge. The Ubuntu DEB package is available for x86-64 and Arm64 and should work on Ubuntu 24.04 LTS and later, as well as Ubuntu-based distributions such as Linux Mint.

Read the [release announcement](https://deadbeef.sourceforge.io/posts/deadbeef_1.10.4_is_out.html) or go to the [downloads page](https://deadbeef.sourceforge.io/download.html).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/deadbeef-1104-update-album-artwork), 6 December 2026
