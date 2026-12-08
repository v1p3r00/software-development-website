---
title: "OpenShot 3.4 adds LUT colour grading"
description: "The release also brings new effects and faster performance."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production, open-source]
date: 2025-12-18 00:45
---

OpenShot 3.4, a new version of the free and open-source video editor, adds support for colour lookup tables (LUTs), new effects and faster performance. OMG! Ubuntu reported the release on 17 December 2025. OpenShot runs on Windows, macOS and Linux.

## Faster and lighter

According to OpenShot developer Jonathan Thomas, the release is up to 32% faster overall and uses less memory. Masking is more than 60% faster than in OpenShot 3.3, and exports are about 23% faster thanks to low-level caching changes. Waveforms on the timeline render faster, and FFmpeg decoding is quicker because of better buffer alignment. A new Benchmark tool can be found among the developer tools. The developer also says that "many bugs and crashes" were fixed.

## LUTs for colour grading

A new Colour Map effect brings LUT-based colour grading. It accepts .cube files and supports both 1D and 3D LUTs.

## New effects

- Sharpen, with a High Pass mode for pulling out more detail
- Lens Flare
- Outline
- Spherical Projection, for 360-degree and 180-degree footage or a fake fisheye look

## Editing changes

- Cropping directly on the canvas with handles in the preview
- A retime toggle on the timeline, so clips can be sped up or slowed down by dragging their edges
- Keyframes that can be dragged and snap into place
- Loop and Boomerang options in the Time menu
- Transforms that can be applied to several selected clips at once
- Copying and pasting files between projects and the system clipboard
- Animated GIF import through FFmpeg and better Final Cut Pro XML import

An experimental new timeline can be turned on under Preferences > Experimental. It is not stable yet, but it adds keyframe editing in the timeline, more track visuals and deeper zoom.

## Download

Installers for Windows and macOS and an AppImage for most Linux distributions are available from openshot.org. Ubuntu users can also use the project's PPA. OMG! Ubuntu describes OpenShot as a good fit for basic tasks such as slideshows, trimming and adding music.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2025/12/openshot-3-4-released-with-lut-support), 17 December 2025
