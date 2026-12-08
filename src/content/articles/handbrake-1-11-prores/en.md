---
title: "HandBrake 1.11 adds ProRes and DNxHR encoders"
description: "The video converter can now also write MOV files."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production, open-source]
date: 2026-03-09 04:45
---

HandBrake 1.11.0, the first major release of the free and open source video transcoder in 2026, adds encoders for Apple ProRes and Avid DNxHR along with MOV output. OMG! Ubuntu reported the release on 9 March 2026. The update also brings a new AMD AV1 hardware encoder and better options for archiving video.

## Editing formats for the first time

HandBrake has long focused on compressing video for viewing and sharing, with codecs such as H.264, H.265 and AV1. Version 1.11 adds two "Production" encoders aimed at editing workflows: Production ProRes and Production DNxHR. ProRes is Apple's intermediate codec, widely used in Final Cut Pro and on professional cameras, while DNxHR is Avid's equivalent, common in Avid Media Composer and DaVinci Resolve workflows.

Both encoders come with standard, high quality and proxy presets at resolutions up to 4K. Proxies are lightweight copies of footage that editors use on slower machines before switching back to the full quality files for the final export. ProRes support comes from FFmpeg's ProRes encoder in libavcodec.

Both formats can be written to a MOV container, which HandBrake also supports for the first time in this release.

## Hardware AV1 on AMD

A new AMD VCN AV1 10-bit encoder, with a 4K preset, targets AMD Radeon 9000 series graphics cards and newer. The 7000 series can also run it, but according to the release notes the output dimensions may be wrong because of a hardware limitation.

## Better archiving

The Preservation presets based on the lossless FFV1 codec gain FLAC (lossless compressed) and PCM (uncompressed) audio options. FFV1 video can now be stored in MP4 files as well as MKV.

## Changes for Linux

- the Flatpak build can now open finished files in the user's default apps through sandbox portal handlers, so opening a file in VLC no longer fails silently
- the summary page gets buttons to step through preview frames
- improved file size display
- a fix for the disk space check
- a setting to choose the interface language independently of the system language

## Other changes

HandBrake 1.11 updates its libraries to FFmpeg 8.0.1, libdav1d 1.5.3 and SVT-AV1 4.0.1. On Windows it moves from .NET 8 to the .NET Desktop Runtime 10.0.x, so if HandBrake does not start after the update, the missing runtime is the likely cause. On macOS there are miscellaneous fixes, notification sounds when HandBrake is in the foreground and queue file names that now shorten in the middle.

## How to install it on Ubuntu

OMG! Ubuntu recommends the official Flatpak from Flathub, which updates automatically, though new versions can take a few days to appear. The site advises against the unofficial snap offered in Ubuntu's App Center, which has not been updated since 2019.

## Why it matters

ProRes and DNxHR support lets HandBrake prepare footage for editing, not just for viewing, which makes the free tool more useful for video editors on Linux and Windows who need these formats without paid software.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/handbrake-update-prores-encoding), 9 March 2026
