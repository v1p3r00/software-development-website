---
title: "Shotcut 27.1 alpha adds a Vulkan video pipeline and an optional AI assistant panel"
description: "The free video editor can now decode, filter and encode on the graphics card through Vulkan. AI chat is off unless you set it up. Stable is due in late January."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production]
date: 2026-12-28 07:05
image: /articles/shotcut-27-1-alpha/share.jpg
---

The free video editor Shotcut has a preview of its next major version. The 27.1 alpha appeared on GitHub on December 26-27, 2026, and brings a new processing pipeline that runs on the graphics card through Vulkan. It also adds a panel called Coproducer, where AI features are optional. The developers expect the stable release at the end of January 2027.

## The graphics card does the whole job

Vulkan is a common interface that lets programs use graphics cards from different makers. In the new mode, decoding, filters, preview and encoding can all stay on the card, on Windows, Linux and macOS. Filters are calculated in 16-bit floating point, which preserves more detail when several of them are stacked. Phoronix reports that the pipeline is built on the libplacebo library.

You switch it on under Settings > Processing Mode > Linear 10-bit (GPU/CPU) > Vulkan (New). It is experimental. The release notes advise people with Nvidia cards on Windows or Linux to turn off parallel processing in the export settings.

More than twenty filters already have a Vulkan version, among them size and position, crop, masks, 3D LUT, colour grading, blur, sharpen, glow and time remap. HDR material can be converted for normal screens with a choice of several tone mapping methods, and a new filter goes the other way, from SDR to HDR.

The older OpenGL/Movit mode is now deprecated. The release notes say it will likely be removed sometime in 2027.

## Coproducer, with or without AI

The Coproducer panel works without any AI. It can search the user guide inside the program and run scripts that automate the timeline, playlist, filters, subtitles and export. Five example scripts are included, such as one that adds transitions.

Two AI features can be added on top:

- A chat that connects to an OpenAI-compatible service or to a model running on your own computer through llama.cpp. It can inspect the project, search the guide and forum, and make edits.
- A local MCP server, which lets external AI tools read and change the project. Edits are grouped so that they can be undone.

According to the release notes, all AI features are opt-in, and nothing connects or runs unless you configure it.

## Smaller changes you will notice

- Playback starts more smoothly, and dragging the playhead is faster because only keyframes are decoded.
- Animations can loop, and simple keyframes get their own easing curves.
- There is a new motion blur filter.
- Delete and Backspace now remove clips only when the timeline is active, which prevents accidental deletions.
- FFmpeg, the library that handles media formats, is updated to version 9.1.

One fix deserves attention on Windows. The installer no longer deletes files when it is pointed at an existing folder that does not belong to Shotcut.

## Part of a wider move

Shotcut is not alone. Phoronix notes that OpenShot 4.3, another free editor, recently added a full Vulkan video pipeline as well.

## What it means for you

An alpha is for testing. Install it only if you want to try the new mode, keep a copy of your projects, and do not open paid work in it. If you use the OpenGL/Movit mode today, try the Vulkan mode on a short project before the old one is removed. Check that the filters you rely on exist there and that the export looks the same.

If AI in an editor bothers you, there is nothing to switch off. The chat stays inactive until you enter a service or start a local model.

Sources: [Shotcut 27.1 alpha release notes](https://github.com/mltframework/shotcut/releases/tag/v26.12.26), [Phoronix](https://www.phoronix.com/news/Shotcut-27.1-Alpha)
