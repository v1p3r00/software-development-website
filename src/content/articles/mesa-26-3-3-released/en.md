---
title: "Mesa 26.3.3 brings nearly 300 patches in what may be the project's largest stable release"
description: "The Linux graphics driver update fixes bugs in Counter-Strike 2, ARC Raiders, Crimson Desert and Dune: Awakening. The next version is due December 30."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, linux, graphics]
date: 2026-12-23 07:19
image: /articles/mesa-26-3-3-released/share.jpg
---

Mesa 26.3.3 was released on December 22 with nearly 300 patches for the open source graphics drivers used on Linux. Release manager Dylan Baker calls it "(possibly) the largest Mesa stable release ever". It is a bug fix release, so it brings corrections and no big new features.

Mesa contains the drivers that most Linux systems use for AMD and Intel graphics, along with drivers for Apple, Raspberry Pi and other hardware. Point releases normally appear every two weeks.

## How large it is

"This beast weighs in at nearly 300 patches (more than that if we include the meta patches for stable maintenance!)," Baker wrote in the announcement quoted by GamingOnLinux. For comparison, Phoronix described the previous version, 26.3.2, as having dozens of driver fixes. According to Baker, no driver was left out of this year's bug fixes.

## Games that should work better

Several of the listed fixes concern Intel graphics:

- **Crimson Desert:** on Lunar Lake chips the game showed only rectangular blocks of solid color.
- **ARC Raiders:** yellow image corruption on Meteor Lake, which appeared with Mesa 26.3.1.
- **Counter-Strike 2:** the graphics chip could hang on Tiger Lake systems.
- **Dune: Awakening:** faulty terrain on newer Intel graphics such as the Arc B570.

For Minecraft players who use the Sodium or Embeddium mod, a memory problem in the Direct3D 12 driver has been addressed. Memory use there grew rapidly with the mods' compact vertex format.

## Fixes beyond games

The list includes Blender's line drawing on AMD cards, video playback in mpv and FFmpeg on Apple hardware, and an image fault in H.264 encoding through Vulkan. There are also corrections for the Raspberry Pi 5, for the software renderers and for Rusticl, the OpenCL implementation.

Phoronix also points to many changes in NIR, the common layer that prepares shader code for the drivers. Fixes there can benefit several drivers at once.

Ten of the closed reports are marked confidential, so their content is not public. One reader of GamingOnLinux asked whether they might be security problems. The article gives no answer.

## What comes next

Mesa 26.3.4 is scheduled for December 30 and will be the last release of the year. The 26.3 series continues until February 24, 2027, when version 26.3.8 is planned as the final one. The first release candidate of Mesa 27.0 is due on January 27, and the finished version could follow in the second half of February if testing goes well.

## What it means for you

If you use a rolling distribution such as Arch Linux, the update will usually arrive with your normal system updates. Distributions with fixed releases often stay on an older Mesa version, so check what yours offers before you add a separate package source.

The update is most useful if you play one of the games above on Intel graphics or have seen new image errors since a recent update. If everything works, there is no need to hurry. Flatpak apps, including the Flatpak version of Steam, use their own copy of Mesa, which has to be updated separately. NVIDIA's proprietary driver is not part of Mesa.

Sources: [Phoronix](https://www.phoronix.com/news/Mesa-26.3.3-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/mesa-26-3-3-linux-graphics-drivers-out-now-as-possibly-the-largest-mesa-stable-release-ever/)
