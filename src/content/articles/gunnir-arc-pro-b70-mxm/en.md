---
title: "Gunnir shows Intel Arc Pro B70 as a compact MXM module for edge AI systems"
description: "Gunnir displayed MXM versions of Intel's Arc Pro B70, B60 and B50 at an Intel event in China. The B70 module uses the full BMG-G31 chip with 32 Xe2 cores."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, hardware, gpu, intel]
date: 2026-12-13 07:08
image: /articles/gunnir-arc-pro-b70-mxm/share.jpg
---

Chinese graphics card maker Gunnir has shown Intel's Arc Pro B70 workstation GPU in the compact MXM module format, alongside MXM versions of the Arc Pro B60 and B50. The modules were presented at the 2026 Intel AI and Workstation Annual Innovation Development Conference in China, held on 9 and 10 December, according to IT Home and Wccftech.

Gunnir says the modules are meant to let system builders put Intel's professional GPUs into compact machines for edge AI, embedded vision and mobile workstations.

## What the B70 module offers

According to Wccftech, the Arc Pro B70 MXM module uses the full BMG-G31 die, Intel's larger Battlemage-generation professional GPU. It has 32 Xe2 cores and 256 XMX matrix engines, the units that accelerate AI workloads. Gunnir advertises up to 367 INT8 TOPS of AI performance and 608 GB/s of memory bandwidth.

Several important details are still missing. It is not clear whether the MXM version keeps the 32 GB of GDDR6 memory found on the standard Arc Pro B70. Power consumption, cooling design, the exact MXM variant, pricing and availability have not been disclosed. Wccftech notes that Gunnir has not published full specifications.

IT Home adds that Gunnir also displayed small workstations with Arc Pro B60 and B70 built in, pitched at local large language model inference, video effects and industrial design.

## Why MXM matters

MXM, short for Mobile PCI Express Module, is a standard for small plug-in graphics boards. It started in laptops and is also used in industrial PCs, embedded systems and rugged computers, where a full-size graphics card will not fit. An MXM module can be swapped or upgraded without redesigning the whole system board.

For Intel, MXM versions of its Arc Pro cards open a route into embedded and edge markets where buyers want local AI processing in a small footprint. Running inference on site, rather than in a data centre, can cut latency and keep data such as camera feeds or production line images on the premises.

Gunnir already sells Intel Arc Pro hardware under its own brand. Wccftech has previously covered its launch of an Arc Pro B65 Super card with 32 GB of memory and a blower-style cooler.

## Why it matters for your business

For companies building edge AI systems, such as machine vision for quality control, video analytics or on-premise inference boxes, an MXM Arc Pro B70 could become another option among compact GPU modules. The 367 INT8 TOPS figure gives a first point of comparison, but buyers should wait for power, thermal and memory specifications before planning designs around it. Software support matters as much as hardware: teams should check that their inference stack runs well on Intel's toolchain before committing. Since no prices or ship dates are known, this is one to watch for 2027 hardware planning rather than to order today.

Source: [Wccftech](https://wccftech.com/gunnir-prepares-arc-pro-b70-in-compact-mxm-form-factor/), [IT Home](https://www.ithome.com/1/040/836.htm)
