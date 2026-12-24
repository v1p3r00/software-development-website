---
title: "Google opens the code of VROOOM, a Vulkan driver in Rust that runs on the processor"
description: "The software driver targets Vulkan 1.4 on Linux and Android and does not build on Mesa. It is still in development, and no speed figures are public."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, open-source, graphics]
date: 2026-12-24 07:15
image: /articles/google-vrooom-vulkan-rust-driver/share.jpg
---

Google has published the source code of VROOOM, a new Vulkan driver written mainly in Rust. It draws graphics on the processor, so it needs no graphics card. Phoronix reported on the project on December 22, after a request appeared to register an official Vulkan driver ID for it.

Vulkan is a programming interface that games and other programs use to draw 3D graphics. The name VROOOM stands for "Vulkan Rust Out-of-Order Machine."

## Why it is a separate project

Open-source Vulkan drivers on Linux usually come from the Mesa project. Mesa already has a driver that runs on the processor, called Lavapipe. VROOOM is not based on Mesa and does not depend on other heavy libraries.

According to the project's page, it targets Vulkan 1.4. It supports 64-bit x86 processors with AVX2 and ARM processors with NEON, on Linux and Android. Small parts that connect to the window system are written in C.

## How it works

A processor cannot run graphics shaders directly, so the driver has to translate them first. VROOOM uses Cranelift, a code generator, to turn shaders into machine code while the program runs. The result is cached, so the same shader does not have to be translated again.

The work is split among a fixed group of processor threads. The page lists these features too:

- images up to 8K
- 4x MSAA edge smoothing
- geometry shaders
- ray query extensions
- a headless mode for automated tests, with no display attached

Memory is reserved in advance, and running out of it should produce a regular Vulkan error. The project's motto is "No OOM in VROOOM," where OOM means out of memory.

## What is not known yet

The project is in development. Google is working towards full conformance with the Khronos test suite for Vulkan, Phoronix writes. The project page shows no conformance result and no performance figures. A comparison with Lavapipe is possible with the included test script, but Google has not published one.

The sources differ slightly on window systems. Phoronix says that only Wayland on Linux and Android work for now, while the project page also lists X11.

Google does not say on the page which of its products will use the driver.

## What it means for you

If you play games, nothing changes. Drawing on the processor is far slower than on a graphics card, and this driver will not replace the one you use now.

If you develop software, it may be useful for automated graphics tests on servers without a graphics card. You can build it with Rust's standard cargo tool, and the test script can compare the results with Lavapipe. The Apache 2.0 license also allows commercial use. Wait for the conformance results before you depend on it in production, and keep Lavapipe as your reference until then.

Sources: [Phoronix](https://www.phoronix.com/news/Google-VROOOM-Vulkan), [VROOOM on GitHub](https://github.com/google/vrooom)
