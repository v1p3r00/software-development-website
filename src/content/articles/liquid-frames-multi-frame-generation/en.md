---
title: "Liquid Frames promises multi frame generation on any modern GPU"
description: "A ReShade add-on called Liquid Frames aims to add frame generation to NVIDIA, AMD and Intel GPUs. A Crysis Remastered demo is out, but no release date."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, gaming, graphics]
date: 2026-12-17 07:06
image: /articles/liquid-frames-multi-frame-generation/share.jpg
---

A new frame generation tool called Liquid Frames aims to bring multi frame generation to all modern NVIDIA, AMD and Intel graphics cards. The project runs as an add-on for ReShade, the popular post-processing injector, and its developer has shown a first gameplay demo in Crysis Remastered. There is no release date yet. DSOGaming reported on Monday, 14 December, that "there is no ETA for when it will come out."

GameGPU names the developer as LumeniteFX, a pseudonym. The project is still in active development, and pre-registration for early builds is open on the developer's page.

## What Liquid Frames does

Frame generation creates extra frames between the ones the game renders, so the image looks smoother on screen. NVIDIA's DLSS Frame Generation and AMD's FSR Frame Generation do this inside supported games. Tools such as Lossless Scaling apply a similar idea to almost any game, at the cost of some image quality.

Liquid Frames takes the second route but hooks into the game through ReShade. According to DSOGaming, it supports 64-bit games using DirectX 10, 11 or 12, Vulkan or OpenGL. It needs Windows 11 and ReShade 6.8.0 with add-on support. Installation is done by copying the release files into the game's executable folder, GameGPU reports.

The tool offers three modes:

- Fixed and Fractional modes set a specific frame rate boost.
- Adaptive mode tries to keep the frame rate near a chosen target.

It supports fixed-refresh screens, with a special smoothing mode for them, as well as VRR, HDR, G-Sync and FreeSync. On VRR displays it learns the panel's true refresh limit and adjusts frame timing to match. GameGPU adds that the tool includes buffering, frame pacing and a base frame rate limiter, and that other ReShade shaders can be applied on generated frames. The creator claims scaling of up to 6x with minimal GPU overhead.

## The Crysis Remastered demo

The demo video shows first-person gameplay in Crysis Remastered at 3840x2160, with high settings, SMAA 1TX and DLSS in Quality mode, without ray tracing. According to GameGPU, Liquid Frames roughly doubled the frame rate in three scenarios: 25 to 50 fps, 30 to 60 fps and 60 to 120 fps. The GPU model was not named.

The team's own benchmarks claim Liquid Frames is "significantly faster than Lossless Scaling" and aims for better image quality. GameGPU notes one practical advantage: unlike Lossless Scaling, it does not require the game to run in borderless windowed mode for capture. These are the developer's claims and have not been independently tested.

## A cautious view

DSOGaming's John Papadopoulos has tested earlier tools. He found Lossless Scaling's LSFG 3.0 inferior to DLSS 3 Frame Generation in 2025. He also found NVIDIA's Smooth Motion better than AMD's AFMF, with fewer artifacts than Lossless Scaling, while all of them fell short of official in-game frame generation. He plans to compare Liquid Frames once it launches.

Frame generation also does not reduce input latency. A game running at 25 fps still responds like a 25 fps game, even if it looks smoother.

## What it means for you

If your graphics card lacks official multi frame generation, Liquid Frames could become an alternative to Lossless Scaling. Its price has not been announced. Until a public build ships, there is nothing to install. Keep in mind that it needs Windows 11 and a ReShade build with add-on support, and that games with anti-cheat may not accept ReShade add-ons.

Source: [DSOGaming](https://www.dsogaming.com/news/liquid-frames-will-bring-multi-frame-gen-to-all-nvidia-amd-and-intel-gpus-promises-to-be-better-than-lowssless-scaling/), [GameGPU](https://en.gamegpu.com/news/igry/testirovanie-liquid-frames-v-crysis-remastered-prodemonstrirovalo-rost-s-25-do-50-fps)
