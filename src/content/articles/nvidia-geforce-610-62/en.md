---
title: "GeForce 610.62 driver includes the G-Sync frame pacing fix"
description: "The fix had earlier shipped in a hotfix driver."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, graphics]
date: 2026-06-19 16:15
---

NVIDIA has released GeForce driver 610.62 WHQL, a Game Ready driver that fixes a long list of bugs, including frame pacing problems on some G-SYNC monitors. DSOGaming reported on 19 June 2026 that the driver is available for download. TechPowerUp listed the release on 16 June.

## Game Ready for Empulse

The driver is a Game Ready release, meaning NVIDIA has tested and tuned it for new titles. Its notes say it "provides the best gaming experience for the latest new games supporting DLSS and RTX technologies including Empulse."

## Fixes for games

Most of the release consists of bug fixes. Fixed game issues include:

- Stability improvements in World of Warcraft
- Occasional visual corruption in Apex Legends after long play sessions
- DLSS settings that appeared grayed out in some games after updating to driver 615.47
- Stability problems in multi-monitor setups using V-SYNC together with DLSS Frame Generation
- Jittering or ghosting in some DirectX 11 games with Smooth Motion enabled
- Crashes in some games launched with Smooth Motion

Smooth Motion is NVIDIA's driver-level frame generation, which works in games that do not support DLSS Frame Generation themselves. Several of the fixes target it, which suggests the feature is still being polished.

## General fixes

The driver also fixes problems outside games:

- Frame pacing issues on certain G-SYNC monitors with Ada Lovelace (GeForce RTX 40 series) GPUs
- Monitors whose EDID was not read correctly, so they showed up as "NVIDIA NV-Failsafe"
- Certain monitors that did not wake from sleep
- Stability when the system fails to create a new memory allocation

The EDID bug was particularly annoying, because a monitor detected as "NV-Failsafe" falls back to a basic mode and loses its proper resolution and refresh rate.

## Should you update?

For players with an RTX 40 series card and a G-SYNC monitor, or anyone who saw grayed-out DLSS options after the previous driver, 610.62 is worth installing. NVIDIA's release notes list each fix with an internal bug number for tracking.

Also reported by [TechPowerUp](https://www.techpowerup.com/350025/nvidia-releases-geforce-610-62-whql-game-ready-drivers).

Source: [DSOGaming](https://www.dsogaming.com/news/nvidia-geforce-610-62-whql-driver-available-for-download/), 19 June 2026
