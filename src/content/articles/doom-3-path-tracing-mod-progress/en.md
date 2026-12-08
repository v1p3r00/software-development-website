---
title: "A Doom 3 path tracing mod moves a step closer"
description: "Modders showed new progress on full ray traced lighting for the 2004 shooter."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Two monitors, keyboard and mouse on a desk in a gaming room"
coverCredit: "Photo: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-news, gaming, modding]
date: 2026-04-29 14:15
---

A path traced version of Doom 3 may have moved a step closer. Modder Justin Marshall has added DirectX 12 and DirectX Raytracing (DXR) support to the official Doom 3 level editor. DSOGaming reported the work on 29 April 2026.

## Why Doom 3 is a hard case

Doom 3 came out in 2004 and runs on id Tech 4, an engine built on OpenGL. That makes it difficult to use with Nvidia's RTX Remix, the toolkit that modders use to add path tracing to older PC games. RTX Remix works by intercepting DirectX 8 and DirectX 9 calls from games with fixed-function rendering, and it cannot simply hook into an OpenGL game like Doom 3.

A path tracing mod for Doom 3 therefore needs a different route: the renderer itself has to be extended or replaced with one that supports ray tracing.

## What Marshall has done

Marshall's first step was the level editor that id Software shipped with the game. By adding a DX12 and DXR renderer to the editor, Marshall now has a ray tracing capable rendering path inside the Doom 3 toolchain. DSOGaming sees this as a step toward bringing the same technology to the game itself.

The id Tech 4 source code has been public under the GPL since 2011, which makes this kind of deep engine work possible.

## What comes next

There is no release date and no playable build yet. A full mod would need to bring the new renderer into the game and handle Doom 3's dynamic lights and shadows, which are central to its horror atmosphere. Path tracing could make those dark corridors look very different, with realistic light bounce and soft shadows.

Doom 3 has a long modding history, including community source ports such as dhewm3 and RBDOOM-3-BFG that keep the game running on modern systems.

Source: [DSOGaming](https://www.dsogaming.com/news/we-may-be-one-step-closer-to-a-doom-3-path-tracing-mod/), 29 April 2026
