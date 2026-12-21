---
title: "SDL 3.6 beta adds WebGPU and OpenXR to its GPU API, letterboxing on Wayland"
description: "SDL 3.5.2, a preview of SDL 3.6, brings WebGPU and OpenXR support, system notifications, new controllers and Wayland changes for Linux games."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Pro game controller seen from the front"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-news, linux, gaming, programming]
date: 2026-12-21 07:16
image: /articles/sdl-3-6-beta/share.jpg
---

The developers of SDL, the Simple DirectMedia Layer, published SDL 3.5.2 on Saturday, 19 December. The release is a beta preview of the upcoming SDL 3.6 and brings new GPU features, a system notifications API, support for more controllers and several changes for Linux desktops running Wayland. Phoronix reported on the release the same day.

SDL is a cross-platform library that gives games and other applications one interface for graphics, input, audio and windows on Windows, macOS, Linux, mobile systems and consoles. It matters a great deal for Linux gaming, because the Steam Runtime and many cross-platform games depend on it. The release is marked as a pre-release on GitHub under the tag `preview-3.5.2`.

## GPU and rendering

The biggest additions are in SDL's GPU API. According to the release notes, it gains WebGPU support, with separate functions to create and destroy WebGPU surfaces, and OpenXR support for virtual and mixed reality, including session and swapchain functions. The old OpenVR video driver has been removed.

The GPU API also gets occlusion and timestamp queries, storage writes in vertex and fragment shaders, functions to copy between GPU buffers and textures, and a 10-bit vertex element format. The 2D renderer can now load textures from BMP, PNG or JPEG files, supports more YUV texture formats and adds HDR headroom controls. There are about 13 new properties for Metal integration and 8 for Vulkan.

## Desktop, input and new platforms

SDL 3.6 adds a system notifications API, a set of tray icon improvements, mouse passthrough for windows and 14 new system cursor types. On the input side, the notes list HIDAPI support for GameSir controllers, which Phoronix names as the G7 Pro, G7 Pro 8K and Tarantula 8K, plus five new gamepad types for NES, SNES, N64, Wii and Sega Genesis style controllers.

For Linux, the default for the Wayland mode scaling hint changes to letterboxing, so a game running at a lower resolution keeps its aspect ratio instead of being stretched to fill the screen. New Wayland properties let applications save and restore window state across sessions, give top-level windows stable identifiers and set custom border insets. Hold gesture events arrive on both Wayland and X11.

On Windows, Microsoft GameInput joystick support is now on by default on the desktop and needs the GameInput v4.x redistributable at runtime. The raw input and Windows Gaming Input controller drivers have been removed. New platforms include OpenHarmony, the distributed operating system framework from the OpenAtom Foundation that Huawei originally started, and SDL also gains detection functions for Ubuntu Touch and Google Play Games on PC.

## What it means for you

- Game developers should test their projects against the beta now. Removed drivers on Windows and the new Wayland scaling default can change how a game behaves.
- Linux players will mostly see the changes indirectly, as games and the Steam Runtime move to SDL 3.6 over the coming months.
- WebGPU and OpenXR in the GPU API make SDL a more complete choice for browser-based and VR projects that want to avoid writing separate graphics back ends.

Source: [Phoronix](https://www.phoronix.com/news/SDL-3.6-Beta), [SDL release notes on GitHub](https://github.com/libsdl-org/SDL/releases/tag/preview-3.5.2)
