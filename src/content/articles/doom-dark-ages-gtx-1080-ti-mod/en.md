---
title: "Mod runs DOOM: The Dark Ages on a GTX 1080 Ti, a card without ray tracing hardware"
description: "Modder MrKrut0y reports about 64 FPS at 1080p on the lowest preset with DoomPascal. Shadows and reflections can break, and nobody has verified the result."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gaming PC setup with monitor, keyboard and speakers"
coverCredit: "Photo: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-news, gaming, modding, nvidia]
date: 2026-12-27 07:31
image: /articles/doom-dark-ages-gtx-1080-ti-mod/share.jpg
---

A modder known as MrKrut0y has released an experimental tool that starts DOOM: The Dark Ages on an Nvidia GeForce GTX 1080 Ti. The game officially requires a graphics card with ray tracing support, and this older card has no dedicated hardware for it. The modder reports about 64 frames per second at 1920x1080, Wccftech wrote on December 26.

The project is called DoomPascal, after Pascal, the Nvidia chip generation the GTX 1080 Ti belongs to. Version 0.2.0 is available on GitHub.

## What was tested

The figure comes from the modder, and Wccftech notes that it has not been checked independently. The test PC had these parts and settings:

- AMD Ryzen 5 5600 processor
- Windows 10 64-bit with Nvidia driver 582.78
- the lowest graphics preset, named Handheld PC
- native 1080p with TAA, no upscaling and no frame generation

Other older cards have not been confirmed to work.

## How it gets around the requirement

DoomPascal sits between the game and the graphics driver. It changes what the game is told about the card's abilities and translates the game's shaders, the small programs that draw the picture, into a form the older chip can run.

The key shortcut concerns ray queries. These are checks in which the game asks what a ray of light hits. In many cases the tool simply answers that the ray hit nothing. This saves the work the card cannot do quickly, but it has a visible price.

The project page says that this "can break shadows, reflections and visibility." Menus and cutscenes may also flicker. Wccftech warns that the result should not be mistaken for a complete version of the game without ray tracing that looks the same as the original.

## Built with help from AI

MrKrut0y says an AI model, listed as GPT Astra 6.3, was used throughout the project for research, coding, reading crash logs, testing and documentation. The work was also inspired by the Thanos Wrapper by jase212007, which was used to run Indiana Jones and the Great Circle on a GTX 1050 Ti.

The project says it is not connected to id Software, Bethesda or Nvidia.

## What it means for you

You need your own copy of DOOM: The Dark Ages installed through Steam. The launcher finds the game, backs up the files it changes and restores them after you quit normally. There is also a recovery option if the game crashes. The first start can take several minutes, and the tool needs about 440 MB for shader data.

Treat it as an experiment. If you own a GTX 1080 Ti and are curious, it shows what the card can still do. If you want to play the whole game with correct lighting and shadows, a card that officially supports ray tracing is still the safe choice. Do not buy an old GTX card because of this mod, since only one system has been tested so far. Before you install any tool like this, back up your saved games.

Sources: [Wccftech](https://wccftech.com/nvidias-gtx-1080-ti-refuses-to-die-ai-assisted-doom-the-dark-ages-mod-bypasses-mandatory-ray-tracing-achieves-64-fps-at-native-1080p/), [DoomPascal on GitHub](https://github.com/MrKrut0y/doom-dark-ages-gtx-1080-ti)
