---
title: "Minecraft Java Edition 26.4 makes Vulkan the default renderer and adds Ice Caves"
description: "The Deep Freeze update switches Java Edition to Vulkan with OpenGL as a fallback, and adds a new cave biome, the Frostbite mob and a Freezing effect."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gaming PC with lit components behind a glass side panel"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-news, gaming]
date: 2026-12-10 07:23
---

Mojang has released Minecraft: Java Edition 26.4, the "Deep Freeze" update, and with it the PC version of the game now uses Vulkan as its default graphics backend. The official patch notes on minecraft.net are dated 8 December. Alongside the rendering change, the update brings a new cave biome, a new hostile mob, new blocks and a music feature for jukeboxes.

## Vulkan by default, OpenGL as a fallback

Java Edition has long relied on OpenGL, so the switch changes how the game talks to graphics hardware on every supported PC. "Vulkan is now the default graphics backend," the patch notes state. Players whose hardware cannot handle it are not left out: "OpenGL will still be used as a fallback if Vulkan 1.2 is not supported."

Mojang also loosened the requirements for the Vulkan path. The backend no longer needs the dynamic rendering or push descriptor extensions, which should widen the range of graphics cards and drivers that can use it. In the video settings, the "Prefer Vulkan" option for the Graphics API is no longer marked as experimental, and "Default" now behaves the same as "Prefer Vulkan". According to the notes, the game will not change this setting on its own after a crash at startup.

GamingOnLinux, which covered the release, points out that the OpenGL fallback will not last forever as Mojang continues to modernise the game. The patch notes do not give a date for removing it.

Two further technical changes are worth noting. The default Java heap size now scales with system memory, using up to 25% of RAM with a maximum of 4 GB. Windows players also get a new experimental option called "Prefer DXGI Present".

## Ice Caves and the Frostbite

On the content side, the headline addition is Ice Caves, a new Overworld cave biome that generates beneath colder biomes. It is made mostly of Packed Ice and Calcite and decorated with icicles, snow patches and ice crystals.

The caves come with a new enemy. The Frostbite is a zombie variant that spawns in cold biomes and switches between melee attacks and throwing Ice Balls, a projectile that knocks targets back. A new Freezing mob effect slowly freezes affected players and mobs, and Leather Armor protects against it. Zombies, Drowned and Husks are immune to freezing, Leather Armor also prevents them from turning into Frostbites or Strays, and Strays now spawn in more cold biomes.

New blocks include Ice Crystal, Icicle, Brittle Ice, which cracks when stepped on, Packed Ice Bricks and Snow Bricks, plus full sets of Calcite, Polished Calcite and Polished Calcite Bricks. A new Cold Sulfur Cube archetype leaves Frosted Ice behind as it moves.

## Music, fog and accessibility

Jukeboxes gain playlists. Placing a chest directly above a jukebox lets it play the discs stored inside, and GamingOnLinux notes that this works with a Chest, Trapped Chest or any Copper Chest variant. There is also a new music disc, "Flurry" by Hyper Potions.

A new "Improved Fog" video setting blends the sky into terrain fog. It is on by default except on the Fast graphics preset. Gameplay screens such as the Crafting Table now support keyboard navigation and narration. The Social Interactions screen has been replaced by "Other Players", with a new Player Options screen. Javanese and Chavacano (Zamboanga) have been added as languages.

## What it means for you

For most players with a graphics card that supports Vulkan 1.2, the game will simply start on Vulkan after the update, and older hardware keeps working through OpenGL. If something looks wrong after updating, the Graphics API option in the video settings is the first place to look, keeping in mind that the game will not change it by itself after a crash. If you use mods that change rendering, it is worth checking whether they have been updated for 26.4 before you switch over a large world. Back up important worlds before updating, as with any major version.

Source: [Minecraft.net](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/minecraft-java-edition-26-4-deep-freeze-is-out-with-vulkan-as-the-default-lots-of-new-content/)
