---
title: "AI-written NVDRIVER matches NVIDIA's own Linux driver in compute tests but shows no picture"
description: "Phoronix tested the reverse engineered Rust driver on an RTX 4080. Compute speed was on par with NVIDIA's R620 driver, but no monitor worked and the RTX 5080 failed."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, linux, reverse-engineering, nvidia]
date: 2026-12-22 07:30
image: /articles/nvdriver-ai-nvidia-kernel-driver/share.jpg
---

NVDRIVER, a Linux kernel driver for NVIDIA graphics cards that was largely written with AI, can keep up with NVIDIA's own driver in many compute tasks. That is the result of benchmarks published by Phoronix on December 21. The same test shows how unfinished the project is, because no monitor connected to the card displayed a picture.

## What NVDRIVER is

The open source driver appeared last month. It is written in Rust and based on reverse engineering, and it aims to replace NVIDIA's kernel driver without changes elsewhere in the system. NVIDIA's closed components, such as the OpenGL, Vulkan and CUDA libraries and the nvidia-smi tool, run on top of it unmodified.

The project promises no artificial software locks. It names GPU sharing between virtual machines (SR-IOV and vGPU) and wider overclocking and underclocking limits on GeForce cards. Many entries in its own support table are still incomplete, especially for Blackwell and newer generations.

## Fast in compute, blank on screen

Phoronix founder Michael Larabel tested with a GeForce RTX 4080. The comparison used NVIDIA's 620.73.04 driver and the open source Nouveau from the current Linux 7.4 code with Mesa 26.3.2.

- **Darktable with OpenCL:** NVDRIVER was the fastest in all four tests, and Nouveau lagged behind.
- **Blender with CUDA:** NVDRIVER led in four scenes, NVIDIA's driver in the Junkshop scene.
- **Blender with OptiX:** NVIDIA's driver was ahead in all five scenes.
- **V-RAY and NeatBench:** NVDRIVER took first place.

Larabel describes the CUDA and OptiX results of the two drivers as similar, so the order in the charts should not be read as a large lead.

Several 4K and 6K monitors stayed dark over both HDMI and DisplayPort. The machine could be used remotely, so the review covers only compute work and no games. A GeForce RTX 5080 had no display either and also produced kernel errors related to its firmware, which remained with other firmware versions. That card was left out of the results.

## Limited use for now

Larabel calls the usefulness of the driver "rather limited". NVIDIA already publishes open source kernel modules, which are the default on Turing and newer cards and the only option on Blackwell. A new driver called Nova is also being developed for the mainline kernel. Larabel sees a role for NVDRIVER mainly on selected cards where somebody wants to get around software restrictions.

For a fully open source system, the review recommends Nouveau, and later Nova, together with the NVK and Zink drivers.

## What it means for you

On a desktop PC there is no reason to switch, since the tested card could not even show an image. For a headless compute machine it is an interesting experiment, but one set of tests on one card says little about stability or security. Keep NVIDIA's official driver on anything you depend on, and try NVDRIVER only on a spare system.

Source: [Phoronix](https://www.phoronix.com/review/nvdriver-benchmarks), [Phoronix, p. 5](https://www.phoronix.com/review/nvdriver-benchmarks/5)
