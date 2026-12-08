---
title: "NVIDIA enables DLSS 4.5 Dynamic Multi Frame Generation and 6X mode"
description: "A new driver and NVIDIA App update bring the features to RTX 50 cards."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, gpu, games]
date: 2026-03-31 16:45
---

Nvidia has released the second part of DLSS 4.5, which adds Dynamic Multi Frame Generation and new 5x and 6x frame generation modes for GeForce RTX 50 series graphics cards. The features arrived on 31 March 2026 through the beta of the Nvidia App. DSOGaming tried them across a dozen games on the day of release.

## What Dynamic MFG does

Multi frame generation uses AI to create extra frames between the frames that the game actually renders. Until now, players picked a fixed multiplier. Dynamic Multi Frame Generation changes the multiplier on the fly to match the maximum refresh rate of the monitor. When the frame rate would exceed what the display can show, DLSS lowers the multiplier, and when the game slows down, it raises it again. Nvidia designed the feature for fast 240 Hz and 360 Hz monitors.

The new 5x and 6x modes push the ceiling higher. In 6x mode, five of every six frames shown on screen are generated rather than rendered.

## Which cards and how to enable it

Dynamic MFG and the 5x and 6x modes work only on RTX 50 series cards. Players can turn them on through the DLSS override settings in the Nvidia App for games that do not yet support the features natively.

Nvidia also released a new frame generation model, Preset B, in beta. It works with the DLSS 4.5 Super Resolution model and uses additional interface buffers to reduce artefacts in on-screen elements such as crosshairs, which can flicker with frame generation. Preset B also supports RTX 40 series cards.

## The limits

Generated frames make motion look smoother, but they do not make a game respond faster. Tom's Hardware points out that a game running at 30 frames per second still feels like 30 frames per second even with a 6x multiplier, because the game only reacts to input on real frames. A high base frame rate remains important, especially in fast shooters. Nvidia's Reflex 2 with frame warp could help with responsiveness, but it has been delayed and has no release date.

## Background

Nvidia announced DLSS 4.5 at CES in January 2026. Its multi frame generation is based on the second generation of the DLSS transformer model. The first part, with an improved Super Resolution model, was released earlier in the year.

## Why it matters

High-refresh monitors are becoming common, and frame generation is Nvidia's main way to fill them without more powerful hardware. Dynamic MFG removes some of the manual tuning, since players no longer have to guess the right multiplier for each game. Whether the extra generated frames look clean enough in practice is what hands-on tests such as DSOGaming's will judge.
Also reported by: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidia-dlss-4-5-dynamic-mfg-plus-5x-and-6x-framegen-modes-enter-beta-for-rtx-50-series-users-update-offers-greater-control-over-generated-frame-rates-and-more-headroom-for-high-refresh-rate-displays)

Source: [DSOGaming](https://www.dsogaming.com/articles/weve-tried-nvidia-dlss-4-5-dynamic-mfg-and-multi-frame-gen-x6-across-a-dozen-games-here-are-our-thoughts/), 31 March 2026
