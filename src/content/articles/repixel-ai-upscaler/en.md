---
title: "Free open-source upscaler RePixel runs a 4-billion-parameter AI model on 8 GB graphics cards"
description: "RePixel 0.3.0 brings local AI upscaling and photo restoration with no account or subscription. Its Fine detail mode uses Kandinsky ImageSR 2.0 on an RTX 3070."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Artist drawing on a pen display"
coverCredit: "Photo: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-news, creative-tools, ai, open-source]
date: 2026-12-13 07:07
image: /articles/repixel-ai-upscaler/share.jpg
---

An independent developer has released version 0.3.0 of RePixel, a free and open-source desktop app for AI image upscaling and restoration that runs entirely on the user's own computer. The update, released on Friday, 11 December, adds the ability to run a 4-billion-parameter generative model on a graphics card with just 8 GB of video memory, Wccftech reported on Saturday.

RePixel requires no account or subscription, has no usage limits and does not send images to the cloud.

## A large model on modest hardware

The most advanced mode in RePixel is called Fine detail. It uses a quantized version of Kandinsky ImageSR 2.0, a generative super-resolution model from Kandinsky Lab with four billion parameters that can upscale images by up to 4x. According to Wccftech, the developer says it runs "without having to further compress the model or remove any of its four billion parameters".

The developer tested the mode on an Nvidia GeForce RTX 3070 with 8 GB of VRAM. Each 1024 by 1024 pixel section of the output takes about 45 seconds, while the first section takes about two minutes. Support for graphics cards with 4 GB of memory is reportedly in development.

The project's GitHub page lists further requirements for Fine detail: at least 16 GB of system memory, an 8.1 GB model download and about 13 GB of free disk space during installation, of which 4.2 GB is kept afterwards.

## Written in Rust, not Python

Most local AI image tools are built on Python and PyTorch. RePixel takes a different route. It is written in Rust, with the AI models implemented directly in the app to keep it lightweight, and it needs no Python or JavaScript at run time. The code is dual-licensed under MIT or Apache-2.0. The model weights are not included in the repository and come with their own licenses. They are downloaded from their publishers inside the app.

Wccftech says RePixel offers six upscaling models aimed at photos, artwork, screenshots and heavily compressed web images. Other features include face restoration, noise reduction, sharpening, removal of compression artifacts and batch processing. The GitHub page also describes side-by-side and split comparison views, export to PNG or JPEG without overwriting originals, custom output sizes, and a command-line tool called repixel-cli.

The app runs on Windows, macOS and Linux, according to Wccftech. Linux support is preliminary, and the most demanding model is currently limited to Windows and Apple Silicon Macs.

Wccftech also adds a caution that applies to all generative upscalers: the details they reconstruct "may not accurately reflect" what was in the original photo.

## Why it matters for your business

For small studios, marketing teams and anyone who handles product photos, RePixel is a no-cost alternative to subscription upscaling services, and it keeps images on local machines. That matters for unreleased products or client material that should not be uploaded to third-party servers.

- Test it on a few typical images before using it in production, and compare the results with your current tool.
- Do not use generative upscaling where accuracy matters, such as documentation, evidence or technical images, because invented detail can look convincing.
- Check the license of each downloaded model before commercial use, since the weights are licensed separately from the app.
- Plan for slow processing on mid-range GPUs and use batch mode for large jobs.

Source: [Wccftech](https://wccftech.com/free-ai-image-upscaler-repixel-runs-a-powerful-4-billion-parameter-ai-model-on-just-8-gb-of-vram-no-subscriptions-required/), [RePixel on GitHub](https://github.com/juansebsol/re-pixel)
