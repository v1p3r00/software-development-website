---
title: "D7VK 2.5 can pretend to be a 3dfx Voodoo 4 for old games"
description: "The project translates Direct3D 3 to 7 to Vulkan and now adds a Glide compatibility mode."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, gaming, open-source]
date: 2026-12-06 03:45
---

D7VK, a translation layer that runs old Direct3D games on top of the modern Vulkan graphics API, has reached version 2.5. The new release adds a Glide compatibility mode in which D7VK can present itself as a 3dfx Voodoo 4 graphics card, Phoronix reported on 6 December.

## What D7VK does

D7VK is a fork of DXVK, the widely used layer that translates Direct3D 9, 10 and 11 to Vulkan for Wine and Valve's Proton on Linux. D7VK covers the much older Direct3D versions 3, 5, 6 and 7, which were used by Windows games from the second half of the 1990s and the early 2000s. These games often run badly or not at all on modern drivers, on Windows as well as on Linux, so a Vulkan-based path helps keep them playable. The project is developed on GitHub under the WinterSnowfall account.

## Why a Voodoo 4

In the late 1990s, 3dfx's Voodoo cards and their Glide API dominated PC gaming, and many games treated 3dfx hardware specially. Some titles check which graphics card is installed and change their behaviour or enable features only for certain cards. A mode that makes D7VK report itself as a Voodoo 4 can help with such games, which might otherwise refuse to start or fall back to a worse rendering path.

## Glide on Vulkan as well

The Glide mode fits with a related project. In October, alongside D7VK 2.4, a separate DXVK fork called GXVK appeared. It implements the 3dfx Glide API itself on top of Vulkan, so that Glide-only games can run with Wine and Proton. GamingOnLinux described GXVK as "still in the early prototype stage," but noted that Diablo II already runs with it.

## A mature project

D7VK has developed quickly. Version 1.0 was released as "production ready" for Direct3D 7, and later releases added Direct3D 5 and Direct3D 3 support and performance improvements of up to two times or more. With version 2.4 in October, the project entered maintenance mode. That release rebased D7VK on the latest DXVK code, preserved the aspect ratio when stretching the image, added a legacy option that reports only 4:3 and 5:4 resolutions for games such as Earth 2150, and fixed problems in Re-Volt, 3DMark 2000 and H.E.D.Z.

The project and its releases are on [GitHub](https://github.com/WinterSnowfall/d7vk/releases).

Source: [Phoronix](https://www.phoronix.com/news/D7VK-2.5-Released), 6 December 2026
