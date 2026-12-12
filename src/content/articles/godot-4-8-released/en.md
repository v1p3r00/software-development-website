---
title: "Godot 4.8 released with built-in 3D trails, texture streaming to save VRAM and Apple Vision Pro support"
description: "The open source Godot engine's 4.8 release adds a Trail3D node, experimental texture streaming with a VRAM budget, floating editor views, theme sounds and visionOS XR."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Two monitors, keyboard and mouse on a desk in a gaming room"
coverCredit: "Photo: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-news, gaming, godot, open-source]
date: 2026-12-12 07:25
image: /articles/godot-4-8-released/share.jpg
---

The Godot Engine project has released Godot 4.8, a new version of the free and open source game engine that adds built-in 3D trail effects, experimental texture streaming to cut video memory use, and a long list of editor, rendering and platform improvements. GamingOnLinux reported the release on Friday, 11 December, calling it "another big release of the open source and cross-platform game engine." The official release page lists the highlights, from a new Android SDK manager to support for Apple Vision Pro.

## Trails and texture streaming

Two features stand out for 3D developers. The new Trail3D node gives Godot a built-in way to draw effects such as sword swipes, rocket trails and tyre tracks. Until now, developers had to build these themselves or rely on add-ons.

The second is texture streaming, which the Godot team calls texture mip-level streaming. It is experimental and works in the Forward+ and Mobile renderers. Instead of loading every texture at full detail up front, the engine loads finer detail only when it is needed, and developers can set a video memory budget for streamed textures. For games with large worlds, or for players on graphics cards with limited VRAM, that can make the difference between a scene that fits in memory and one that stutters.

Rendering also gets screen-space contact shadows for directional lights in Forward+, and decal support in the Compatibility renderer, which brings decals to web exports.

## Editor changes

The 2D, 3D and Script main screens now behave like docks, so they can be floated into separate windows or closed. During playtesting, supported 2D nodes can be moved and resized directly in the Game view.

UI themes can now play sounds for actions such as button presses and tab switches. VisualShader node groups let developers package parts of a shader graph as reusable blocks. Scripting gains experimental GDScript symbol renaming and a FuzzySearch API for approximate text matching, and Quick Open ranking has been improved.

Performance work includes a faster path for removing nodes from the scene tree. In Godot's benchmark, removing 16,000 nodes took 14 milliseconds, down from about 3.1 seconds, when children are removed last to first while the tree is read between removals.

## Platforms and input

The Android export workflow is simpler. A new Android SDK manager in the editor can download and configure the Android and Java SDKs and create the Gradle build folder when needed. Mobile screen reader support arrives on Android and iOS through AccessKit.

On the XR side, Godot 4.8 can build native immersive apps for Apple Vision Pro using the Mobile renderer, and adds support for XREAL Aura and OpenXR Spatial Containers. An experimental API reads multiple touches on controllers such as the DualShock 4 and DualSense, and supported gyroscopes now auto-calibrate once motion input is enabled.

Linux players get a default Alt+Enter shortcut to toggle fullscreen in standalone games, which developers can change or disable. The web editor adds performance profiling, live scene editing and scene tree inspection for running games. C# projects now need .NET 10 as the minimum SDK and can use C# 14 features.

## What it means for you

For indie studios and hobbyists, 4.8 removes several reasons to reach for third-party plugins, especially for trails and Android setup. Texture streaming is still experimental, so test it carefully before relying on it in a shipping game. C# users should plan the move to .NET 10 before upgrading. The project says Godot "is made possible by your donations" and points users to its Development Fund.

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/godot-4-8-is-out-with-built-in-3d-trails-and-texture-streaming-to-save-vram/), [Godot Engine](https://godotengine.org/releases/4.8/)
