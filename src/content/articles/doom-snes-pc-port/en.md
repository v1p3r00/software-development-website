---
title: "Unofficial PC port lets SNES Doom run at 60 FPS and beyond with mouse and keyboard"
description: "DoomSNESRecomp turns the Super Nintendo version of Doom into a native PC game with widescreen, frame interpolation and higher 3D resolution."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Classic 16-bit video game console with controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-news, modding, retro-gaming, doom]
date: 2026-12-13 07:05
image: /articles/doom-snes-pc-port/share.jpg
---

The Super Nintendo version of Doom now has an unofficial native PC port. The project, called DoomSNESRecomp, lifts the famously low frame rate of the console version, adds widescreen and higher 3D resolution and supports mouse and keyboard. DSOGaming highlighted the release on Saturday, and the code is available on GitHub.

On the SNES, Doom was held back by a very low frame rate. The new port supports frame rates above 15 FPS, at least visually, along with sharper graphics. DSOGaming's John Papadopoulos writes: "The PC version is superior to the SNES version. There is no doubt about that." According to the article, it also runs better than the updated SNES version that uses the Super FX 3 chip.

## How the port works

DoomSNESRecomp is developed by Cacodemontube and builds on the SNESrecomp framework. The GitHub page describes it as a "PC Recomp of the SNES Version of Doom using SNESrecomp." The repository does not include any game code or assets. Players need their own copy of the "Doom (USA).sfc" ROM, which they select in the launcher.

Builds are available for Windows (x64 and x86), Linux x64 and macOS on both Intel and Apple Silicon. The project is still in development, and the latest listed release at the time of writing was v0.04. The page also lists one open issue, a crackle in the music of the first level, E1M1.

## New display options

All display enhancements are off by default. Players can turn on:

- **Adaptive widescreen** in 4:3, 16:9, 21:9 or 32:9, or a mode that fits the window.
- **Interpolated frame rate** at Auto, 60, 90, 120, 144, 165, 240 or 360 FPS. It fills in frames between the game's own updates to smooth camera turns, weapon sway and the automap. As DSOGaming points out, "the game itself does not run faster," so timing and game speed stay the same.
- **Higher 3D resolution** at 2x, 3x or 4x. At 4:3 that means 432x288, 648x432 or 864x576. The HUD and weapon keep their original pixel art. DSOGaming suggests starting at 2x because higher settings put more load on the CPU.
- **Transparent automap** that draws map lines over a dimmed live view while keeping the original map controls and discovery system.

The high-resolution option also applies to menus, which get sharper backgrounds and centered text.

## PC controls and extras

The port adds WASD movement, mouse look with optional vertical look and weapon selection with the number keys. All three episodes are unlocked at every difficulty level. Classic PC cheat codes such as IDDQD, IDKFA, IDCLIP, IDCLEV and IDMUSxy also work. When a music cheat is used, the picture pauses while the new track loads.

The project joins a long series of unofficial recompilation ports that DSOGaming has covered this year, from Nintendo classics to arcade games. The same article also points to an unofficial PC port of International Superstar Soccer Deluxe with widescreen and new camera options.

## What it means for you

If you own the SNES cartridge of Doom and want to see the console version without its slideshow frame rate, this port is the easiest way to do it on a modern PC, Mac or Linux machine. Start with the default settings, then turn on widescreen and frame interpolation, and raise the 3D resolution step by step if your CPU allows it. Since the project is early, expect bugs, and download it only from the official GitHub page.

Source: [DSOGaming](https://www.dsogaming.com/news/you-can-now-play-doom-snes-on-pc-at-60-fps-with-kbm/), [GitHub: DoomSNESRecomp](https://github.com/cacodemontube/doomsnesrecomp)
