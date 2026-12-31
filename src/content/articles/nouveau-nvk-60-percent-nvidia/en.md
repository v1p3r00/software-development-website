---
title: "Open-source NVIDIA drivers on Linux reach about 60% of the official driver's speed"
description: "Phoronix tested Nouveau and NVK on an RTX 4080 and an RTX 5080. Cyberpunk 2077 ran at half speed, and Vulkan ray tracing is not ready."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, linux, graphics]
date: 2026-12-31 07:13
image: /articles/nouveau-nvk-60-percent-nvidia/share.jpg
---

The open-source graphics drivers for NVIDIA cards on Linux deliver about 60% of the performance of NVIDIA's own driver at the end of 2026. That is the result of a comparison Phoronix published on December 30, 2026. Its founder Michael Larabel tested two cards, the GeForce RTX 4080 and the newer GeForce RTX 5080.

Across all gaming and graphics tests, the open-source drivers reached about 61% of the official speed on the RTX 4080 and about 59% on the RTX 5080.

## What was compared

The open side consists of several parts. Nouveau works in the Linux kernel and controls the card. NVK, part of the Mesa project, handles the Vulkan graphics interface. Zink translates programs that use the older OpenGL to Vulkan. The test used Linux 7.4 and Mesa 26.3.2.

The other side was NVIDIA's own driver in version 620.73.04, which was the latest at the time of testing.

## The gap depends on the game

- **Batman: Arkham Knight:** 79% of the official speed on the RTX 4080, 69% on the RTX 5080
- **DiRT Rally 2.0:** up to 78%
- **HITMAN 3:** 60% on the RTX 4080, 53% on the RTX 5080
- **Cyberpunk 2077:** around half
- **GravityMark with Vulkan:** around half

The newer card did worse in several cases. The RTX 5080 belongs to the Blackwell generation, and the open drivers use less of its power than on the older Ada generation.

The published text gives percentages, while the frame rates appear only in charts. We therefore cannot say from it which games are comfortably playable.

## Where the open drivers fail

Speed is one problem and missing functions are another. GravityMark crashed in its OpenGL version with the open drivers. The Breaking Limit test did not run at all, even with ray tracing switched off.

Ray tracing, which calculates realistic light and reflections, is not finished in NVK. The Vulkan ray tracing test could therefore be done only with NVIDIA's driver. In an earlier comparison of [graphics cards on Linux](/articles/linux-gpu-comparison-end-of-2026/), Phoronix also relied on NVIDIA's own driver for the company's cards.

## Hopes for 2027

A new kernel driver called Nova, written in Rust, is meant to take over from Nouveau on modern cards. According to Larabel, it is "still being brought-up and not yet usable for end-users." The article expresses the hope that it will be an option for enthusiasts and gamers in 2027, together with good ray tracing support in NVK.

A separate project, NVDRIVER, was written largely with AI. Phoronix [tested it earlier in December](/articles/nvdriver-ai-nvidia-kernel-driver/). Because monitors stayed dark with it, it could not take part in this comparison.

## What it means for you

- **For gaming on an NVIDIA card,** use the official driver for now. You paid for the whole card, and the open drivers use a little more than half of it.
- **For office work and browsing,** the open drivers can be enough. Try them from a live USB system first, and check your monitors and sleep mode.
- **If open-source drivers matter to you,** look at AMD or Intel cards before you buy. Their usual Linux graphics drivers are open source.
- **Keep the kernel and Mesa current** if you use Nouveau. These results are from Linux 7.4 and Mesa 26.3, and an older system can behave differently.

Source: [Phoronix](https://www.phoronix.com/review/nvidia-nouveau-eoy2026), [Phoronix, p. 3](https://www.phoronix.com/review/nvidia-nouveau-eoy2026/3), [Phoronix, p. 5](https://www.phoronix.com/review/nvidia-nouveau-eoy2026/5)
