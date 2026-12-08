---
title: "Dark Souls 2 path tracing mod adds directional texture AO"
description: "Ganaboy's DS2LightingEngine beta also fixes visuals on AMD and Intel cards."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gaming PC setup with monitor, keyboard and speakers"
coverCredit: "Photo: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-news, gaming, modding, graphics]
date: 2026-05-01 21:15
---

A new beta of the path tracing mode in DS2LightingEngine, a lighting mod for Dark Souls 2, has been released. The 1 May 2026 build applies directional texture ambient occlusion to everything in the game and fixes several problems on AMD, Intel and Linux systems. DSOGaming reported on the update on 1 May 2026.

## What the mod does

DS2LightingEngine replaces the lighting of Dark Souls 2, a game first released in 2014. Its path tracing mode simulates how light bounces through a scene, which changes the look of the game's dungeons, castles and caves considerably. The mod is made by a modder known as Ganaboy, and the path tracing version is still in beta.

## Directional texture AO

Dark Souls 2 has ambient occlusion baked into many of its textures, shading that darkens creases and corners. In this update, that texture AO is applied in the path tracing resolve pass, so it now works together with the path traced light. In the modder's words, "Directional Texture AO is now applied to everything." The aim is to give surfaces more depth.

## Fixes for more graphics cards

The update fixes several issues outside Nvidia hardware:

- pink colours and glow artefacts on AMD cards under Linux and on Intel GPUs
- oversaturated colours on AMD cards
- several problems with the BVH, the data structure used for ray tracing, in the Brume Tower and Shulva areas, with static cloth now added to it

## Other changes

The build adds new colour grading LUTs. They are 8 bit rather than 16 bit, so the modder suggests HDR users may want to avoid them. There are two new atmosphere presets, adjusted lighting for Heide's Tower of Flame and Things Betwixt, and an updated list of dynamic light emitting objects. A new section in the performance menu shows BVH statistics. Players who see assertion errors are advised to switch sun shadows to PCSS.

## Where to get it

The beta is distributed through the modder's official Discord server. Path tracing is demanding, and the mod is aimed at players with powerful graphics cards. It is one of a growing number of community projects that bring path tracing to older games.

Also reported by: [PC Gamer](https://www.pcgamer.com/games/dark-souls/the-creators-of-a-popular-dark-souls-2-lighting-mod-are-experimenting-with-path-tracing-and-oh-boy-it-no-longer-looks-like-an-xbox-360-game/)

Source: [DSOGaming](https://www.dsogaming.com/mods/new-dark-souls-2-path-tracing-mod-update-released-adding-directional-texture-ao-to-everything/), 1 May 2026
