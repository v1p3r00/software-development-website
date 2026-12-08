---
title: "Modder lifts Oblivion Remastered performance by 40 percent"
description: "LTSharpe used AI tools for the fix, as the game has had no official update since July 2025."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Two monitors, keyboard and mouse on a desk in a gaming room"
coverCredit: "Photo: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-news, gaming, modding]
date: 2026-10-20 13:45
---

A modder known as LTSharpe has released Oblivion Remastered Performance Fix, a mod that raises frame rates in The Elder Scrolls IV: Oblivion Remastered by 30% to 40% in the open world and cuts stuttering. The fixes were found with the help of Anthropic's Claude AI. DSOGaming reported the mod on 20 October 2026, and Tom's Hardware covered it the same day.

## How AI was used

There is no public source code for Oblivion Remastered, which combines the original Gamebryo engine with Unreal Engine 5 for graphics. According to Tom's Hardware, LTSharpe therefore worked on the compiled machine code. The first step was a repeatable benchmarking tool that measures the game's real behaviour. DSOGaming writes that this tool "let Claude find and fix slow spots in the game on its own." Tom's Hardware describes about two weeks of work, with Claude doing most of the analysis while LTSharpe directed it.

## What the mod fixes

The mod addresses about 40 slow spots in the game. The fixes target code in the remaster's Unreal Engine layer, in the original Gamebryo engine, in AMD's frame generation and in Unreal Engine itself. Some keep AMD FSR upscaling and frame generation working after the player switches windows with Alt+Tab, which a game bug normally disables. The mod also adds support for AMD FSR frame generation and fixes several bugs from the base game and the remaster. According to Tom's Hardware, it changes no game assets or visuals.

## The results

On the modder's own PC, frame rates in cities rose from 30 to a steady 60 frames per second, and open-world frame rates rose by 30% to 40%. Tom's Hardware reports even larger peak figures and a reduction of stutters by up to 90%. The test system used an AMD Ryzen 7 5800X processor and a Radeon graphics card. DSOGaming adds a clear caveat: "Do note that your gains will depend on your PC." If the graphics card is the bottleneck, "you may see little or no gain."

## Why it matters

Oblivion Remastered launched in April 2025 to strong sales but with widespread complaints about stuttering on PC. The case is an example of AI tools helping hobbyists work on software without source code, a task that used to take deep reverse engineering skills. It also raises the question why fixes of this kind came from a modder rather than from the developers.

The mod is available on Nexus Mods, and the code is published on GitHub.

Also reported by: [Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/oblivion-gamer-uses-claude-ai-to-boost-average-fps-gains-up-to-48-percent-stutters-slashed-by-90-percent-performance-mod-doesnt-change-game-assets-or-alter-visuals)

Source: [DSOGaming](https://www.dsogaming.com/mods/modder-has-used-ai-to-boost-oblivion-remastered-performance-by-40-and-reduce-stutters/), 20 October 2026
