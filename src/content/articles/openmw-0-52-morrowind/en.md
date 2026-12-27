---
title: "OpenMW 0.52.0 brings new lighting, rebuilt water and smarter enemies to Morrowind"
description: "The free open-source engine for Morrowind can now show many more lights at once. The new mode needs OpenGL 4.3 and is off by default. Combat and water are improved."
cover: "/images/library/lib-gaming-convention/cover.webp"
coverAlt: "Visitors playing a fighting game at Gamescom"
coverCredit: "Photo: Sergey Galyonkin from Raleigh, USA / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Street_Fighter_V_at_Gamescom_2015_(19808159733).jpg"
tags: [it-news, gaming, open-source, modding]
date: 2026-12-27 07:19
image: /articles/openmw-0-52-morrowind/share.jpg
---

The team behind OpenMW has released version 0.52.0 of its free and open-source engine for The Elder Scrolls III: Morrowind. The main addition is a lighting system that can show many more light sources at the same time. Enemy behavior, water and many smaller details have been changed too, DSOGaming reported on December 26.

OpenMW replaces the program that runs the game, while the quests, characters and world stay the same.

## More lights at once

The new system is called clustered lighting and was developed under the name Project Magnus. In the older system, the number of lights that can affect a scene is limited. The new one can handle many more of them, and DSOGaming says it may also raise the frame rate.

There is a condition. Clustered lighting needs OpenGL 4.3 or newer, so some older PCs and Macs cannot use it. The classic lighting stays the default, and you can switch to the new mode in the settings.

## Enemies follow you better

Several fixes concern fighting:

- enemies again focus on targets that are close to them
- they move more smoothly, and melee opponents chase the player better
- spell aiming at moving targets has been adjusted to match the original game
- guards no longer join fights against harmless opponents
- opponents who walk on water can drown when they are knocked down

Gravity and the limit on falling speed have also been corrected. This affects the Scrolls of Icarian Flight, the well-known item that launches the player high into the air. Followers, summoned creatures, werewolves, sneaking and teleport doors got fixes as well.

## Water, sky and Macs

Refraction, the way objects look bent under the surface, has been rebuilt. Fog, shore effects and light effects on water now work even when refraction is turned off. Spells that hit the water create ripples.

The sun's glare near the horizon, the night sky and the moons have been corrected, along with terrain, shadows and distant views. The Chameleon and Invisibility effects combine better with other effects. On Macs with Apple silicon, a red tint caused by a driver bug is gone.

## What it means for you

If you already play Morrowind through OpenMW, the update is available from the [project's website](https://openmw.org/downloads/). Back up your saved games first, and check that the mods you use support the new version before you continue a long playthrough.

After updating, try clustered lighting in the settings if your graphics card supports OpenGL 4.3. Places with many torches and lanterns are a good test. If you notice errors or a lower frame rate, you can return to the classic mode at any time.

If you are new to the engine, remember that it is a replacement engine and not the game itself. You still need the original Morrowind data files. Texture packs and other visual mods can be added later, so it makes sense to start with the plain game and see how it runs on your computer.

Source: [DSOGaming](https://www.dsogaming.com/mods/the-elder-scrolls-iii-morrowind-openmw-0-52-0-released/)
