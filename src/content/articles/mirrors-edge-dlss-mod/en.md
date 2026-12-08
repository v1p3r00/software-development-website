---
title: "Mod adds DLSS and frame generation to Mirror's Edge"
description: "Modder softsoundd brought the features to the Unreal Engine 3 game."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Two case modders building a custom PC at a show"
coverCredit: "Photo: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-news, gaming, modding, graphics]
date: 2026-07-30 01:15
---

A new fan mod adds Nvidia DLSS, DLAA and DLSS Frame Generation to Mirror's Edge, a game that never supported any of these technologies. DSOGaming reported on 30 July 2026 that the mod, made by the modder softsoundd, improves both performance and image quality in the 2008 parkour game.

## The problem it solves

Mirror's Edge was developed by DICE and published by Electronic Arts in 2008. It runs on Unreal Engine 3 and uses Direct3D 9. Its main anti-aliasing option is MSAA, which smooths the edges of polygons but misses much of the shimmer on fine details. According to DSOGaming, even 8x MSAA at 4K still leaves visible jagged edges. That matters in a game known for its clean, bright white architecture, where every stair-step on an edge stands out.

## How the mod works

The mod adds three Nvidia technologies:

- DLSS Super Resolution renders the game at a lower resolution and uses an AI model to upscale it, which raises frame rates.
- DLAA uses the same AI model at native resolution purely for anti-aliasing, for the best image quality.
- DLSS Frame Generation inserts AI-generated frames between rendered ones, so motion looks smoother.

According to Generation Amiga, the mod uses "an NGX passthrough version of a customised RTX Remix runtime." RTX Remix is Nvidia's toolkit for modding older DirectX 8 and 9 games. Here, only its ability to hook into the game's rendering is used, without replacing the lighting with path tracing. Installation consists of copying the supplied files into the game's Binaries folder.

DLSS needs an Nvidia GeForce RTX graphics card. DLSS Frame Generation works only on the RTX 40 and RTX 50 series.

## Other games

The creator believes the approach may also work with other Unreal Engine 3 games that use Direct3D 9. DSOGaming named Batman: Arkham City, BioShock Infinite and the Mass Effect games as possible candidates. If that proves true, the method could bring modern image reconstruction to a large group of games from the late 2000s and early 2010s.

## A busy year for Mirror's Edge mods

This is not the first modern upgrade for the game in 2026. In March, a separate RTX Remix mod added path tracing to Mirror's Edge. The DLSS mod takes a lighter approach: it keeps the original look and only improves image quality and frame rates.

## Why it matters

Mirror's Edge already runs well on current hardware, so the main gain is not speed but a cleaner image, especially at high resolutions. EA released a sequel, Mirror's Edge Catalyst, in 2016, but the original has not received an official remaster. Fan mods are the only way for players to bring it up to modern standards.

Also reported by [Generation Amiga](https://www.generationamiga.com/2026/08/01/new-mod-brings-nvidia-dlss-and-dlaa-to-mirrors-edge/).

Source: [DSOGaming](https://www.dsogaming.com/news/new-mod-adds-dlss-dlaa-dlss-frame-generation-to-mirrors-edge/), 29 July 2026
