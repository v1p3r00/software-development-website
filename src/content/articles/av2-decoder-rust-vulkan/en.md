---
title: "AV2-Vulkan project decodes AV2 video partly on the graphics card, written in Rust"
description: "The open source decoder uses Vulkan compute shaders. Its author reports 1.5 to 2.1 times the speed of dav2d, but most of the work still runs on the processor."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, linux, open-source, video]
date: 2026-12-29 07:09
image: /articles/av2-decoder-rust-vulkan/share.jpg
---

A new open source project called AV2-Vulkan decodes video in the new AV2 format with help from the graphics card. It is written in Rust and does its GPU work through Vulkan compute shaders. Phoronix reported on it on December 28, 2026. According to the project's own measurements, it runs 1.5 to 2.1 times as fast as dav2d, the decoder from VideoLAN that uses only the processor.

## Why AV2 needs software decoders

AV2 is the successor to AV1, the royalty-free video format. Version 1.0 of its specification was completed in 2026. Graphics cards contain fixed circuits for decoding older formats, but such circuits take years to design and reach the shops. Phoronix notes that native GPU decoding of AV2 is still some way off.

Until then, software has to do the job. VideoLAN published dav2d in the spring of 2026. It builds on dav1d, the same team's AV1 decoder, whose [version 1.6 appeared a few days ago](/articles/dav1d-1-6-released/). On the encoding side there is [SVT-AV2](/articles/svt-av2-open-source-encoder/).

AV2-Vulkan tries a middle way. Compute shaders are small programs that run on the general-purpose part of a graphics chip. They do not need a special video circuit, so in principle they can bring a new format to hardware that is already in use.

## What it can do

The decoder handles both basic types of picture in a video:

- **Key frames**, which contain a complete picture.
- **Inter frames**, which describe only the changes compared with other frames.

Most of the work still happens on the processor. The author hopes to move more of it to the graphics chip. The source code is on GitHub in the account fer-marino, under the permissive BSD 2-Clause licence, so companies may also use it in their own products.

## How to read the speed figures

The 1.5 to 2.1 times gain is the author's own result, and Phoronix did not publish a test of its own. The outcome of such a comparison depends on the processor, the graphics chip, the resolution and the test clips. The advantage may therefore be different on your machine.

Its rival is also still changing. When dav2d was published, its developers were planning further optimizations for x86, ARM and RISC-V processors.

Speed is only half of the question. A decoder that uses the graphics chip has to move data between the two parts of the computer, and power use matters on a laptop. The Phoronix report gives no figures on consumption.

## What it means for you

There is nothing to install for everyday viewing yet. AV2 video is still rare, and this is an early project aimed at developers. If you work on video software or learn Vulkan, the code is a useful example of how decoding can be divided between two processors.

If you plan to buy a graphics card, do not choose one because of AV2 support through shaders. Check instead whether it decodes AV1 in hardware, which is what current services can use.

Sources: [Phoronix on AV2-Vulkan](https://www.phoronix.com/news/AV2-Vulkan), [Phoronix on dav2d](https://phoronix.com/news/dav2d-open-source-av2-decode)
