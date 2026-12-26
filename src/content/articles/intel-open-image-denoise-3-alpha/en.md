---
title: "Intel releases an alpha of Open Image Denoise 3 with temporal denoising"
description: "The free library now cleans up ray-traced images using several frames and can upscale them up to three times. For now it needs an Intel GPU with XMX."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, 3d-graphics, intel]
date: 2026-12-26 07:12
image: /articles/intel-open-image-denoise-3-alpha/share.jpg
---

Intel has released the first alpha version of Open Image Denoise 3.0, its open-source library that removes noise from ray-traced images with AI. The main additions are temporal denoising, which uses information from several frames, and upscaling by up to three times. Attila Áfra of Intel announced the release on X, and Wccftech covered it on December 24.

https://x.com/attila_afra/status/2135936609841238498

## What the library does

Ray tracing calculates the path of light in a 3D scene. If a renderer uses few rays, the image is fast but grainy. A denoiser estimates what the clean picture should look like, so artists can see a usable preview much sooner.

Open Image Denoise, or OIDN for short, is aimed mainly at professional renderers such as those used in Blender.

## What is new

Earlier versions worked out the finished image directly. Version 3 uses a new neural network that predicts filter kernels, meaning it calculates how neighboring pixels should be combined.

The temporal mode also looks at the previous cleaned frame, the depth of the scene and the motion of objects. According to Wccftech, this keeps fine detail and reduces flicker when the camera moves.

The alpha contains two filters for real-time previews:

- temporal denoising with upscaling
- spatial denoising, which works within a single frame

A presentation at the Blender Conference 2026 described the same up to threefold upscaling for previews in Cycles, the renderer built into Blender.

## The limits of the alpha

Both filters currently need an Intel graphics chip with XMX, the company's matrix units for AI calculations. Owners of Nvidia, AMD or Apple graphics cannot use them yet.

According to the public roadmap, these are the next steps:

- **March 31, 2027:** temporal denoising and upscaling on Intel, Nvidia, AMD and Apple GPUs, and on x86 processors with AMX-FP16. At present, only Intel's Xeon server chips from Granite Rapids onward have that.
- **June 30, 2027:** version 3.1 with temporal denoising for final frames, the setting that matters for finished animations.

Support for Vulkan and Direct3D 12 is also planned. These are target dates and may move.

## An alternative to DLSS and FSR

Wccftech sees OIDN 3 as a possible counterpart to Nvidia's DLSS Ray Reconstruction and AMD's FSR Ray Regeneration that does not depend on one brand of hardware. The site adds that it is still open if it can match them in image quality, speed and stability in games.

The code is available on GitHub in the oidn3 branch under the Apache 2.0 license, which also allows commercial use. Nvidia's vk_oidn project offers a Vulkan version of the denoiser, and its developer intends to move it to the new release.

## Why it matters for your business

If your studio makes product images, architectural visuals or animations, faster previews can shorten the time between a change and the client's approval. Because the library is free and open, it may appear in programs you already use at no extra cost.

Do not build paid work on the alpha. Test it on a copy of a project if you have a suitable Intel GPU, and otherwise wait for the spring version. Before buying a new graphics card, check which denoiser your renderer supports today.

Source: [Wccftech](https://wccftech.com/intel-open-image-denoise-3-0-alpha-brings-ai-powered-ray-reconstruction-with-amd-and-nvidia-gpu-support-coming-soon/)
