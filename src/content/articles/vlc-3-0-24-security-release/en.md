---
title: "VLC 3.0.24 fixes more than 130 issues"
description: "VideoLAN calls it its biggest security release, and it also adds ATRAC3 and ATRAC9 decoding."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, vulnerabilities]
date: 2026-09-30 02:15
---

VideoLAN has released VLC 3.0.24, which it calls the media player's biggest security release so far, with more than 130 security fixes across VLC and its bundled libraries. The update also brings a large FFmpeg upgrade and new format support. OMG! Ubuntu reported on the release on 29 September 2026.

## Security fixes

According to Betanews, the issues were found by outside security researchers and by Google's OSS-Fuzz automated testing project. VideoLAN president Jean-Baptiste Kempf wrote that most of the flaws are "hard to exploit in practice," but added that not all of them are harmless and encouraged users to update. VLC opens files from many untrusted sources, so bugs in its decoders and demuxers can be dangerous when a user plays a crafted file.

## New features

VLC 3.0.24 upgrades its bundled FFmpeg from version 4.4 to 8.1.2, which adds support for Samsung's APV video format. It can now decode ATRAC3 and ATRAC9 audio and show CEA-708 closed captions in MP4 files. Streaming gains SRT listener mode and RIST input and output through librist, in the Main and Simple profiles. SFTP gets public key authentication options, WebVTT subtitles are improved, and VLC can detect subtitle languages from file names and metadata.

Other changes include the Chromecast model name in the renderer list, HEVC disabled on the original Chromecast, Super Resolution scaling on Moore Threads GPUs and a fix for a slow first launch after a daylight saving time change. The old NPAPI browser plugin has been removed, and update checks now use an RSA-4096 key.

## How to update

Official installers are available for Windows and macOS. On Linux, the official snap package is the newest build and can be installed from the App Center or with `sudo snap install vlc`. VLC is also on Flathub as an unofficial listing, and this release adds Flatpak build support. Ubuntu 26.10 includes 3.0.24 as a Debian package. The VLC PPAs on Launchpad are mostly outdated.

## Why it matters

VLC remains one of the most used media players on desktop systems, and the 3.0 branch is still the stable version while VLC 4 is in development. A release with this many fixes is a good reason to check that every installation is up to date, including copies bundled on shared or older machines.

Also reported by: [Betanews](https://betanews.com/article/vlc-3-0-24-fixes-130-security-flaws/)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/vlc-major-security-update), 30 September 2026
