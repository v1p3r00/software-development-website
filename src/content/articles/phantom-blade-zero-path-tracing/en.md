---
title: "Phantom Blade Zero launches on PC with path tracing"
description: "It runs on Unreal Engine 5.7.4. DLSS 5 is missing, but a mod adds it."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Pro game controller seen from the front"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-news, gaming, games, hardware]
date: 2026-10-29 15:45
---

Phantom Blade Zero, the action game from Chinese studio S-Game, launched on PC on 28 October 2026 with path tracing and Nvidia DLSS 4.5. The game runs on Unreal Engine 5.7.4. It does not support DLSS 5, Nvidia's newest neural rendering technology, but DSOGaming showed the next day that a community mod can switch it on.

## What ships in the game

On PC the game offers path tracing, a form of ray tracing that simulates how light bounces through a whole scene. Official upscaling support stops at DLSS 4.5, which includes Super Resolution and multi-frame generation for GeForce RTX 50 series cards. TechPowerUp reported the launch day support for GeForce RTX graphics cards and Nvidia's RTX Spark platform.

## Forcing DLSS 5 with a mod

DSOGaming used the latest version of the RHI Mod to enable DLSS 5. The site explained: "Since Phantom Blade Zero does not have native support for DLSS 5, I used the latest version of the RHI Mod to enable it."

The result is not clean. DSOGaming listed two problems. "The first is the white outline you can spot around the character." The second is lighting that shifts as the camera moves. A setting called Extra Neural Style controls how strongly DLSS 5 changes the image. Values of 5.00 or 6.00 reduce the artifacts, and 1.00 removes them. DSOGaming chose 5.50 as the best balance.

## Performance

The test PC used an AMD Ryzen 9 7950X3D, 32 GB of DDR5 memory at 6000 MHz and Nvidia's RTX 5080 and RTX 5090 cards with the Game Ready 621.01 driver. In one of the most demanding areas at 4K:

- DLSS 4.5 Quality with 4x multi-frame generation reached 260 frames per second
- DLSS 5 at its default setting reached 210
- DLSS 5 with Extra Neural Style at 5.50 reached 188

With DLSS 4.5 Performance and no frame generation the game stayed above 60 frames per second at all times. For the DLSS 5 mod, the site's verdict was clear: "this is only meant for those who own an RTX 5090."

## What comes next

Neither S-Game nor Nvidia has announced official DLSS 5 support for the game. Until then, the mod remains an experiment for owners of the fastest card, with visible flaws.

Also reported by: [TechPowerUp](https://www.techpowerup.com/354233/phantom-blade-zero-launches-today-for-geforce-rtx-rtx-spark)

Source: [DSOGaming](https://www.dsogaming.com/articles/next-gen-visuals-in-phantom-blade-zero-with-dlss-5-and-path-tracing/), 29 October 2026
