---
title: "Free NoExcuse mod brings up to 6x multi-frame generation to Radeon RX 6000, 7000 and 9000 cards"
description: "A student developer's mod adds AMD's machine-learning frame generation to older Radeon GPUs. The published frame rates are the developer's own figures."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, hardware, gpu, modding]
date: 2026-12-23 07:21
image: /articles/noexcuse-mod-radeon-multi-frame-generation/share.jpg
---

A free mod called NoExcuse-FG adds multi-frame generation to AMD Radeon RX 6000, RX 7000 and RX 9000 graphics cards. A student developer who uses the name umutcancill presented it on Reddit, and Wccftech reported on it on December 21. AMD itself has not released multi-frame generation for its cards.

## What the mod does

Frame generation inserts computed images between the frames that the game actually renders, which makes motion look smoother. AMD officially offers its machine-learning version only on the RX 9000 series. Older cards have to use FSR 3, which works without a neural network.

NoExcuse-FG brings version 4.0.2 of AMD's FSR Frame Generation to three generations of cards. It works in compatible DirectX 12 games and does not need OptiScaler, a tool that many similar mods depend on. Users can choose:

- a fixed multiplier of 2x, 3x, 4x, 5x or 6x
- an automatic mode that adapts the multiplier to the refresh rate of the monitor

HDR, variable refresh rate and AMD's Anti-Lag 2 are supported.

## The developer's figures

The tests were made in Crimson Desert at 1440p on a Radeon RX 7800 XT, with FSR 4 upscaling in Quality mode:

- 2x: 133.2 frames per second
- 4x: 223.5 frames per second
- 5x: 281.5 frames per second
- 6x: 287.4 frames per second

Nobody has verified these results independently. They also show the price of a high multiplier. By our calculation the game itself renders about 67 frames per second at 2x and only about 48 at 6x. Generated frames make the picture smoother, but the game does not react faster to the mouse or controller. The step from 5x to 6x adds just six frames per second.

## A second mod for upscaling

The same developer offers NoExcuse-SR, which brings FSR 4.1.2 upscaling to the RX 6000 and RX 7000 series. One mode aims for better image quality, another for higher speed. According to the developer, the faster mode cuts the time the upscaler needs on an RX 7800 XT by 38.3% at 1440p and by 40.9% at 4K.

Wccftech stresses that these are measurements of the upscaler alone and do not mean the same gain in games. The upscaling mod has not been tested on a physical RX 6000 card.

## What AMD is planning

There are signs that AMD is working on its own solution. In July, PC Guide reported on a screenshot from the Chinese forum Chiphell that showed an 8x multi-frame setting in connection with AMD's drivers. The report is unconfirmed, and nothing in it suggested support for the RX 6000 or RX 7000. According to PC Guide, official FSR 4.1 upscaling is due to reach the RX 6000 series in early 2027. NVIDIA already offers multipliers of up to 6x with DLSS 4.5.

## What it means for you

If you have an older Radeon card and want to experiment, start with 2x in a single-player game. Choose a higher multiplier only if the game already runs smoothly without it, because low base frame rates lead to slow response and visible errors in the picture.

Do not install the mods in multiplayer games with anti-cheat software. Wccftech advises against it, and altered game files can get an account banned. Download the NoExcuse Launcher only from the developer's GitHub page. It can also remove the mods again.

Sources: [Wccftech](https://wccftech.com/amd-fsr-4-mod-brings-up-to-6x-multi-frame-generation-to-radeon-rx-6000-rx-7000-rx-9000-gpus-no-optiscaler-required/), [PC Guide](https://www.pcguide.com/news/amd-looks-ready-to-upgrade-fsr-with-8x-multi-frame-generation-and-more-to-take-on-nvidias-dlss-4-5/)
