---
title: "GTA 4 RTX Remix path tracing mod adds DLSS 5"
description: "Modder xoxor4d's update 1.5.1 also supports DLSS 4.5 Ray Reconstruction."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, gaming, modding, graphics]
date: 2026-08-31 01:15
---

The RTX Remix path tracing mod for Grand Theft Auto IV has received update 1.5.1, which adds support for DLSS 5 and DLSS 4.5 Ray Reconstruction. The mod is developed by the modder known as xoxor4d. DSOGaming reported the update on 31 August 2026.

## What the mod does

RTX Remix is Nvidia's platform for adding path tracing and modern rendering to older DirectX games. GTA IV from 2008 does not work with Remix out of the box, so xoxor4d's compatibility mod bridges the gap and lets the game run with full path tracing, where light, shadows and reflections are simulated by tracing light rays.

## What is new in 1.5.1

The update moves the mod to a recent version of the Remix runtime, which includes DLSS Ray Reconstruction 4.5. Ray Reconstruction is Nvidia's AI denoiser, which cleans up the noisy image that path tracing produces and keeps fine details sharp. The update also brings in DLSS 5 (neural rendering) support from a separate fork of the Remix runtime maintained by another developer. To use DLSS 5, players have to supply the required Nvidia library file themselves and place it in the mod's folder.

Other changes affect the sky. Sunrise and sunset are now slower and smoother, and their timing has been adjusted slightly. A bug that could leave the sun or moon stuck has been fixed. A hair decal that sometimes created holes is now ignored, and subsurface scattering is disabled on the character Roman to fix problems in cutscenes.

## Installing

The mod needs a working copy of GTA IV and the base Remix mod. The installer now renames the user settings file during updates, so players start with fresh settings, and it logs errors during zip extraction more clearly. Any custom Steam launch options for GTA IV should be removed. In the game, Alt+X opens the Remix menu and F4 the mod's own menu. The mod and its documentation are on [GitHub](https://github.com/xoxor4d/gta4-rtx).

## Why it matters

Rockstar has never remastered GTA IV for current PCs, and the PC version is known for its demanding and uneven performance. The RTX Remix mod gives the 2008 game lighting close to current releases. Each update makes it more stable and easier to install. Path tracing still needs a powerful Nvidia RTX graphics card, so this remains a showcase for high-end PCs.

Source: [DSOGaming](https://www.dsogaming.com/mods/gta-4-rtx-remix-path-tracing-mod-update-1-5-1-adds-dlss-5-and-dlss-4-5-ray-reconstruction-support/), 31 August 2026
