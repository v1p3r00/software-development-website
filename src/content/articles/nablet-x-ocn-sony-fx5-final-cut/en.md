---
title: "Free nablet extension opens Sony FX5 X-OCN footage in Final Cut Pro"
description: "Version 1.3.1 of the macOS extension supports the FX5's C1 and C2 recording and corrects how exposure is read. Check your macOS and Final Cut Pro versions first."
cover: "/images/library/lib-creative-camera/cover.webp"
coverAlt: "Full-frame mirrorless camera body"
coverCredit: "Photo: Franz van Duns / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_elevated_front_view_of_camera_body_with_exposed_sensor.jpg"
tags: [it-news, video-production, sony]
date: 2026-12-26 07:11
image: /articles/nablet-x-ocn-sony-fx5-final-cut/share.jpg
---

Owners of the Sony FX5 can now edit the camera's X-OCN footage directly in Final Cut Pro with a free extension from nablet. CineD reports that support for the camera arrived in version 1.3.0 of the nablet X-OCN Media Extension, and that the current version 1.3.1 also corrects how the exposure of imported clips is handled.

## What the extension does

X-OCN is Sony's compressed recording format, which leaves room to adjust exposure and colour after shooting. Final Cut Pro cannot open it without help. The nablet extension adds support at the level of macOS, so clips also open in QuickTime Player with a double-click, and in other apps that support Apple's Media Extensions. The files must be in an MXF container.

The FX5 records in three quality levels, X-OCN LT, C1 and C2, and can add 32-bit float audio. According to Sony figures quoted by CineD, C1 files are 25 percent smaller than LT, and C2 files are another 20 percent smaller than C1.

The extension also handles footage from the VENICE, BURANO, F65, F55 and F5 cameras. It has supported older Sony RAW files since version 1.1.0.

## Recheck the exposure of earlier projects

The change in version 1.3.1 matters to people who shoot in Cine EI mode with an exposure index that differs from the camera's base ISO. The extension now applies the original value on import. If you brought such clips into Final Cut Pro with an earlier version, look at their exposure again before you deliver the project.

## Settings in Final Cut Pro

The Edit RAW Properties button in the Info inspector opens these controls:

- **Colour temperature:** 2,000 to 15,000 K
- **Tint:** -100 to +100
- **Exposure index:** ISO 80 to 32,000, plus an offset of up to one stop in either direction
- **Sharpness:** for X-OCN only, not for older RAW files
- **Output colour space:** Scene Linear / 2020, S-Log3 / S-Gamut3 or S-Log3 / S-Gamut3.Cine

CineD also passes on advice from Apple: when importing, turn off the creation of optimized and proxy media. Otherwise the transcoded files have to be deleted before the RAW settings can be changed.

## Which versions you need

The basic X-OCN formats XT, ST and LT need macOS 15.6 Sequoia and Final Cut Pro 11.1. For C1, C2 and 32-bit float audio from the FX5, the product page asks for macOS 26 Tahoe and Final Cut Pro 12.4. However, CineD noticed that another part of the manual mentions Final Cut Pro 13 or newer. Until nablet clears this up, test a short clip first.

The computer has to be fast enough too, since X-OCN is demanding to process. Storage also matters. The FX5 records 5K open gate at 24 frames per second in LT quality at 721 Mb/s, or about 90 MB every second. By our calculation, that is roughly 325 GB an hour.

## Installation

The extension is free. nablet sends the download link by email, and no account is needed. After installation, turn on both the nablet X-OCN Decoder and Processor in the Login Items & Extensions section of System Settings, then restart Final Cut Pro. Apple's Pro Video Formats package should be up to date as well.

## What it means for you

If you shoot on the FX5 and edit in Final Cut Pro, you no longer need to convert X-OCN clips in another program first. Before a paid job, go through the whole process with a short test recording: import, colour, sound and export.

Do not update macOS or Final Cut Pro in the middle of a project just because of this extension. If you work in DaVinci Resolve, you do not need it, as version 21.0.4 has supported the FX5 since the summer. nablet offers a separate plug-in for Avid Media Composer, updated in August.

Source: [CineD](https://www.cined.com/nablet-x-ocn-media-extension-final-cut-pro-sony-fx5/)
