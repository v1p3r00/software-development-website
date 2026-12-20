---
title: "Fan project FaceShip brings Super Mario Galaxy 2 to PC with path tracing and DLSS"
description: "An unofficial open-source port recompiles the Wii game into Rust and adds path tracing, DLSS Ray Reconstruction, HDR and uncapped frame rates."
cover: "/images/library/lib-gaming-wii/cover.webp"
coverAlt: "Nintendo Wii console with its controllers"
coverCredit: "Photo: Matthew Paul Argall / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Wii_Video_Game_Console_Pal.JPG"
tags: [it-news, modding, gaming, nintendo]
date: 2026-12-20 07:43
image: /articles/super-mario-galaxy-2-pc-port/share.jpg
---

An unofficial, open-source project called FaceShip has turned Super Mario Galaxy 2, Nintendo's 2010 Wii platformer, into a native PC game. The port, published on GitHub by a developer using the name tangerineturtle1, recompiles the game's original code into Rust and adds features the Wii never had, including experimental path tracing, NVIDIA DLSS Ray Reconstruction, HDR output and uncapped frame rates. Wccftech and DSOGaming covered the release this week.

## How the port works

FaceShip uses static recompilation. Instead of emulating the Wii hardware while the game runs, the project translates the game's PowerPC executable into Rust code ahead of time. The result runs natively on PC, without a conventional emulator in between. Graphics go through a custom Vulkan renderer.

The port ships no Nintendo content. According to Wccftech, players have to supply their own copy of the original North American Wii release, because the project does not distribute the proprietary game files. DSOGaming also notes that the port includes no game assets. Version 1.0.1 has already fixed several installation problems.

## Path tracing and modern graphics

The headline feature is experimental hardware-accelerated path tracing. It handles indirect lighting, reflections, ray-traced shadows and emissive light across the game. DSOGaming says any GPU with Vulkan ray tracing can use it. NVIDIA RTX owners get DLSS Ray Reconstruction for denoising, and other cards use the port's own denoiser.

Wccftech points out that the path-tracing comparisons in the reveal trailer were rendered offline at 4K and 60 fps, with DLSS Ray Reconstruction in Quality mode and four light bounces. Real-time performance on typical hardware will likely be lower.

The rest of the feature list reads like a modern PC release:

- Upscaling with NVIDIA DLSS, AMD FSR 3.1 and Intel XeSS, plus DLSS and AMD frame generation.
- NVIDIA Reflex for lower latency.
- HDR10 and scRGB output with calibration.
- Uncapped frame rates, with extra frames interpolated between the game's original 60 Hz logic updates.
- Ultrawide and super ultrawide screens up to 32:9, with the view widened rather than stretched.
- Internal rendering resolutions up to 8K.
- AI-enhanced textures at four times the original resolution per axis, generated locally from the player's own files.
- Modern controller support with full rebinding, and an experimental OpenXR VR theater mode.

DSOGaming adds that the port supports keyboard and mouse, XInput and PlayStation and Switch pads through SDL 3, and a Co-Star Mode for a second player.

## Platforms and plans

Windows is the main platform. Experimental builds for Linux and Apple Silicon Macs exist, but they lack several of the Windows rendering features and have seen less testing. The developer plans online co-op, six-degrees-of-freedom VR, more path-tracing work and a level editor for creating and sharing custom planets.

FaceShip follows a series of fan-made native PC versions of older Nintendo games built with decompilation and recompilation tools. The project was first shared on Reddit. Neither source reports any response from Nintendo.

## What it means for you

If you own a Wii copy of Super Mario Galaxy 2, FaceShip offers a way to play it at high resolutions and frame rates on a PC, with lighting the original hardware could not produce. You need your own legally obtained game files, and the path tracing is still experimental, so expect demanding hardware requirements. Windows users get the most complete version for now.

Source: [Wccftech](https://wccftech.com/super-mario-galaxy-2-gets-a-native-pc-port-with-path-tracing-nvidia-dlss-ray-reconstruction-hdr-and-uncapped-fps/), [DSOGaming](https://www.dsogaming.com/news/super-mario-galaxy-2-remastered-on-pc-with-path-tracing/)
