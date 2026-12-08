---
title: "LEST brings a first-person 3D puzzle game to the Commodore 64"
description: "It renders its view with optimised character cells and caching. Claude Code helped with development."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Classic 16-bit video game console with controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-news, gaming, retro]
date: 2026-12-06 20:15
---

LEST is a new first-person 3D puzzle game for the Commodore 64, a home computer from 1982 with a 1 MHz processor and 64 KB of memory. Its creator, Jonathan Field, who publishes as needlestack, wanted to find out whether an unmodified C64 could run a first-person 3D game "at full resolution with a decent frame rate." His answer: "better than I expected." Hackaday covered the game on 6 December.

## Not a bitmap at all

The 3D view looks like a raycasted bitmap, but it is drawn with characters. The screen is a grid of 40 by 25 custom character cells, which in multicolour mode gives 160 by 200 pixels. For each frame, the renderer picks the smallest set of characters that best fits the pattern of the wall edges, a statistical best fit rather than exact geometry. As Hackaday put it, the picture only has to look close enough.

Several more tricks keep the work per frame small. Only the top half of the scene is calculated, and the bottom half is a mirrored copy produced by switching to a mirrored character set. A small cache redraws only the parts of the screen that change. According to the project's README, the engine also uses binary-search ray casting, interpolated wall edges and the C64's hardware sprites for all objects and characters. Levels load from disk on demand through Krill's loader, a well-known fast loader in the C64 scene.

## Ten levels

The game has ten levels. Players move towards the exits and can pick up and put down objects to solve puzzles. It can be played with the keyboard or a joystick in either port. Hackaday gave no instructions, but noted that fans of Doctor Who may have a slight advantage.

## Written with an AI assistant

Field wrote the game with Anthropic's Claude in Claude Code, and Hackaday said the performance was "optimized with the help of Claude Code." The project's own code and art are released under the MIT licence. Third-party parts such as Krill's loader and the Exomizer decruncher keep their own licences.

The game is still marked as pre-release. It runs in the browser at [needlestack.github.io/lest-c64](https://needlestack.github.io/lest-c64/), and in the VICE emulator or on real hardware as a disk image or an EasyFlash cartridge image. The source code and build instructions are on [GitHub](https://github.com/needlestack/lest-c64).

Source: [Hackaday](https://hackaday.com/2026/12/06/3d-puzzle-game-for-c64-uses-every-optimization-there-is/), 6 December 2026
