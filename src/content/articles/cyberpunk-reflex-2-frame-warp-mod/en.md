---
title: "Cyberpunk 2077 mod adds Nvidia Reflex 2 Frame Warp and combines it with frame generation"
description: "A ReShade add-on by modder chasmlol brings Reflex 2 Frame Warp to Cyberpunk 2077 using the runtime from The Finals, with experimental DLSS Frame Generation support."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Two monitors, keyboard and mouse on a desk in a gaming room"
coverCredit: "Photo: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-news, modding, cyberpunk-2077, nvidia]
date: 2026-12-13 07:22
image: /articles/cyberpunk-reflex-2-frame-warp-mod/share.jpg
---

A modder known as chasmlol has released a ReShade add-on that brings Nvidia Reflex 2 Frame Warp to Cyberpunk 2077, a game that does not support the technology officially. The mod, published on GitHub, uses the same Frame Warp runtime that ships with the shooter The Finals. DSOGaming reported the release on Thursday, 11 December, and Wccftech followed on Saturday with a demonstration that pairs Frame Warp with 6x DLSS Frame Generation.

The timing is notable. According to Wccftech, Nvidia rolled out Reflex 2 for The Finals only about two days before the mod appeared.

## What Frame Warp does

Reflex 2 is Nvidia's latency reduction technology. Nvidia claims it can cut PC latency by up to 75 percent. Its key part, Frame Warp, targets the delay between moving the mouse and seeing the camera turn on screen. Just before a frame is displayed, Frame Warp shifts it to match the latest mouse position, so the view reacts faster than the full rendering pipeline would allow. It does not remove all input delay.

In the Cyberpunk mod, the HUD stays in place during the warp, and the player's gun and hands can be excluded from the effect. Several extra options are included:

- Draw Ahead turns the camera slightly further before each frame, which reduces the amount of warping and can reduce smearing at the screen edges.
- An input delay option follows where the mouse pointed a few milliseconds earlier, trading some responsiveness for fewer edge artifacts.
- Extra frames can be inserted that warp the existing image to newer mouse positions for smoother camera turns. They do not render new views of the world, and the option is off by default.
- An FPS counter shows both the game's frame rate and the mod's frame count.
- A movement option lets Frame Warp follow player movement as well as mouse turns. DSOGaming says the gain is small and the option only works in Cyberpunk.

## Frame Warp with frame generation

The most unusual feature is experimental support for DLSS Frame Generation. Nvidia says Frame Warp is not compatible with Frame Generation, but the mod applies Frame Warp to generated frames as well. According to Wccftech, each generated frame gets adjusted to the latest mouse position.

DSOGaming says Frame Generation can reach up to 6x on an RTX 5090 with the tested game files, but results may vary and some HUD elements can show faint ghosting.

Reddit user goodive123 showed the mod in action. With maximum settings and path tracing, the base frame rate was about 60 FPS, rising to around 360 FPS with 6x Frame Generation. The overlay showed "Latency 0 ms", which Wccftech warns "shouldn't be interpreted as an actual zero end-to-end input latency". The user described the experience as "exceptionally responsive", but no independent latency measurement has been published. Nvidia officially recommends Reflex 2 at frame rates around 70 FPS for the best image quality.

## Limits of the mod

The add-on works only with a first-person camera controlled by the mouse. Controller aiming is not supported, and the mod does not run in menus or in situations where the next camera position cannot be predicted. DSOGaming states that Reflex 2 works on all GeForce RTX GPUs.

## What it means for you

If you play Cyberpunk 2077 with a mouse on a GeForce RTX card, the mod is a free way to try Reflex 2 before Nvidia brings it to more games. Treat the frame generation mode as experimental, expect occasional artifacts, and keep a backup of your ReShade setup. DSOGaming expects similar Reflex 2 mods for other games to follow.

Source: [DSOGaming](https://www.dsogaming.com/mods/nvidia-reflex-2-mod-released-for-cyberpunk-2077/), [Wccftech](https://wccftech.com/modder-combines-nvidia-reflex-2-frame-wrap-with-6x-frame-generation-in-cyberpunk-2077/)
