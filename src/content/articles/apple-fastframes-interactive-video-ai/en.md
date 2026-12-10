---
title: "Apple's FastFrames research cuts AI video response time to under 50 milliseconds"
description: "Apple and Cornell researchers released FastFrames, video models that react to keyboard input almost instantly. Code and model weights are public."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, ai, apple]
date: 2026-12-10 07:20
---

Apple researchers have published FastFrames, a family of AI video generation models designed to respond to user input fast enough for interactive use, such as moving through a generated virtual world with a keyboard. The paper, "FastFrames: Video Generation at Interactive Latency", lists authors from Apple and Cornell University. 9to5Mac reported on it on Tuesday, 8 December, and Apple has released the code on GitHub and model weights on Hugging Face.

There are two variants. FastFrames-S has 1.3 billion parameters and FastFrames-L has 14 billion. Both generate 480p video. According to the paper's abstract, the smaller model "runs at 36 ms per frame, or 28 responses per second (RPS), on a single B200 GPU". The larger model reaches 45 ms per frame, or 22 responses per second, on a node with eight GPUs.

## Why latency is the hard part

Interactive video models generate each new frame in response to what the user does. If the delay between a keypress and the change on screen is too long, the experience feels broken. The researchers aimed for 50 ms or less, citing research that people start to notice delays at about 50 to 60 ms.

To show the effect, they applied their optimisations to an existing interactive model, LingBot. The delay between a keystroke and the camera moving dropped from 827 ms to 52 ms. On a single Nvidia B200 GPU, FastFrames-S reached 36 ms, while FastFrames-L took 158 ms and missed the target. Spread across eight B200 GPUs, FastFrames-L came down to 45 ms and FastFrames-S to 14 ms. Compared with other recent video models of similar size, the team reports comparable or slightly better visual quality and up to 10.6 times lower response latency on equivalent hardware.

## How they did it

The paper says the parts of the pipeline around the main model "in fact account for over half of end-to-end inference latency". So the team replaced them. Instead of the usual VAE decoder, which turns the model's internal representation into pixels, FastFrames uses a lightweight pixel decoder. On a B200 it runs in about 1 ms, compared with 147 ms for the Wan VAE. A small KV refinement network replaces an extra pass of the main diffusion transformer, taking about 2 ms for the 1.3B model and 6 ms for the 14B model.

On top of that come system-level changes: persistent cache buffers, fused operations, parallel processing of the attention cache, CUDA graphs and, for the multi-GPU setup, context parallelism over NVLink. On one B200 these cut the 1.3B model's main step from 41.6 ms to 16.4 ms, and to 5.8 ms with context parallelism. Both models build on the open Wan 2.1 video models.

## What testers thought

In a blinded study, participants moved through a virtual environment using both the original LingBot and the FastFrames version. 72% found FastFrames more responsive, against 9% for the original. 47% found it more controllable and 49% more suitable for gaming. On photorealism, the faster version did not win: 19% preferred it, 27% preferred the original and 54% saw no difference.

The researchers list open problems: raising resolution without losing responsiveness, keeping generated environments consistent over longer sessions, and running interactive video models on the device itself. The 9to5Mac report compares the work to Google's Project Genie, which generates explorable worlds in response to user actions.

## Why it matters for your business

FastFrames is research, not a product, and it runs on data centre GPUs that cost far more than a consumer device. It does show where the bottlenecks in interactive generative video sit, and Apple has published the code and weights, so developers can test the approach themselves. Teams working on game prototyping, training simulations or interactive product demos can use it to judge how close real-time generated video is to being practical, and how much GPU capacity it would take today.

Source: [9to5Mac](https://9to5mac.com/2026/12/08/apples-experimental-ai-model-lets-users-interact-with-video-as-it-is-generated/), [arXiv paper](https://arxiv.org/pdf/2611.23226), [FastFrames project page](https://apple-aiml-research.github.io/ml-fastframes/)
