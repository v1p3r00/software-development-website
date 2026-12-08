---
title: "GTA 4 RTX Remix mod gets automatic PBR materials"
description: "xoxor4d's add-on applies them to every texture."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, gaming, modding]
date: 2026-01-27 15:45
---

The fan-made RTX Remix version of Grand Theft Auto IV, which adds full path tracing to the 2008 game, now has physically based materials for all of its textures. DSOGaming reported on 27 January 2026 that the add-on was released a day earlier by xoxor4d, the modder behind the project.

## What PBR materials change

Physically based rendering (PBR) materials describe how a surface reacts to light: how rough or shiny it is and how bumps affect reflections. Path tracing, which simulates how light bounces around a scene, looks most convincing when surfaces have such data. The original textures of GTA IV were made for a 2008 DirectX 9 renderer and lack it, so roads, walls and cars can look flat under realistic lighting.

## How the modder made them

According to DSOGaming, xoxor4d dumped the game's textures with a special build of the RTX Remix runtime while the game was running. A compatibility mod supplied data for each texture through the remixApi interface. From that, the modder built groups of textures and generated a USD file, the scene format RTX Remix uses, with the changes. Old DirectX 9 normal maps were converted for Remix, and specular maps were turned into roughness maps with Python scripts.

The result is an automatic material set that covers every texture in the game, rather than a hand-made remaster of selected assets. To install it, players place the z_gta4rtx_autopbr folder in the rtx-remix\mods folder of their installation. Screenshots in the DSOGaming article were provided by gabdeg from the ResetEra forum.

## Recent updates

The PBR add-on follows Title Update 1.1.8 of the mod, released the week before. That update enabled Remix's horizon-based fog and raised the horizon height based on the camera fog. It also fixed smearing on the in-game phone screen and reduced how much the field of view affects the phone's size.

RTX Remix is Nvidia's toolkit for adding path tracing and new assets to older DirectX 8 and 9 games. Other projects built with it include versions of Half-Life 2, Portal and Morrowind.

Source: [DSOGaming](https://www.dsogaming.com/mods/gta-4-rtx-remix-looks-spectacular-with-new-pbr-materials/), 27 January 2026
