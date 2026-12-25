---
title: "Duke Nukem 3D path tracing mod reaches version 0.7.0 with relit Episode 4"
description: "Duke-RT 0.7.0 brings new lighting to every level of Episode 4, adjusts Episode 5 and shortens the pauses when saving. You need your own copy of the game."
cover: "/images/library/lib-gaming-arcade/cover.webp"
coverAlt: "A row of arcade machines in a games hall"
coverCredit: "Photo: Arcade Perfect / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Retrovolt_Arcade_2017_-_Arcade_Machines_1.jpg"
tags: [it-news, modding, gaming]
date: 2026-12-25 07:07
image: /articles/duke-nukem-3d-rtx-remix-0-7/share.jpg
---

Version 0.7.0 of Duke-RT, the fan project that adds path tracing to Duke Nukem 3D, is out. The developer, known as postmemetic, has relit every level of the fourth episode and started the same work on the fifth, DSOGaming reported on December 24. The release is free and hosted on GitHub.

Path tracing calculates light, shadows and reflections by following simulated light rays through the scene. In an old shooter full of neon signs, dark streets and explosions, that changes the mood of a level more than sharper textures do.

## What is new in 0.7.0

Most of the work went into lighting.

- **Episode 4:** all levels have new surface lights and better sunlight, and lights now react when the player flips a switch
- **Episode 5:** sunlight has been adjusted, all lights controlled by switches have been redone, and dark areas got a first pass

Several visual effects were fixed as well. The impact animation and flash of the Expander weapon are back, and shots from the Shrinker now glow steadily. The glow of buttons made from voxels is limited to the center of each button.

Saving is smoother too. The preview images of saves and quicksaves reuse the last frame of gameplay, which shortens the pause.

Two maps received repairs. Footprints in Rabid Transit no longer flicker or vanish, and two missing wall cracks have returned to the pyramid in Mirage Barrage. The mod's version number is now shown in the main and pause menus.

## Its own renderer

DSOGaming describes the project as an RTX Remix mod, after NVIDIA's toolkit for remastering old games. The project's own page tells a different story. It presents Duke-RT as a fork of Raze, a modern port for games built on the Build engine, with its own ray tracing renderer based on NVIDIA's NRI library. RTX Remix is not mentioned there.

The first version, 0.1.0, came out in April 2026. TechSpot wrote at the time that only Episode 1 had the new lighting. The project page now lists Episodes 1 to 3 as remastered with new materials and lights, and version 0.7.0 moves on to the last two.

## Requirements and known problems

You need a commercial copy of Duke Nukem 3D, for example the 20th Anniversary World Tour edition. Windows is the main platform, and Direct3D 12 is recommended. An early Linux version exists, but it is less tested.

NVIDIA cards can use DLSS Super Resolution and Ray Reconstruction. AMD support is at an early stage: smoke is turned off, and lighting can flicker. The project page, which we saw in a version from November, also warned that performance can drop during long levels.

## What comes next

According to DSOGaming, the developer is experimenting with reading the point lights that the World Tour edition uses, and is planning a visual pass for fluids. No date has been given for either.

Old shooters remain a popular target for this kind of project. Earlier this year a modder also showed [Carmageddon with path tracing](/articles/carmageddon-rtx-remix/).

Sources: [DSOGaming](https://www.dsogaming.com/news/duke-nukem-3d-path-tracing-rtx-remix-mod-v0-7-0-released/), [TechSpot](https://www.techspot.com/news/112151-duke-rt-adds-ray-traced-rendering-duke-nukem.html), [GitHub](https://github.com/postmemetic/Duke-RT)
