---
title: "Evolve benchmark shows DirectX 12 neural rendering running up to 9.6 times faster on NVIDIA, AMD and Intel GPUs"
description: "Traverse Research tested neural radiance caching with the new DirectX LinAlg API. NVIDIA leads on driver support, while AMD and Intel still have gaps."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, hardware, gaming]
date: 2026-12-10 07:13
---

Traverse Research, the company behind the Evolve GPU benchmark, has published cross-vendor test results for neural rendering through DirectX 12. Its results, released on 7 December, show that running a small neural network through Microsoft's new Linear Algebra (LinAlg) API is 4.1 to 9.6 times faster than doing the same work with conventional shaders on current NVIDIA, AMD and Intel graphics cards. Wccftech reported the findings on 9 December.

## What was tested

Microsoft added LinAlg to DirectX 12 with Shader Model 6.10 and Agility SDK 1.621. It gives game developers one vendor-neutral way to use the matrix hardware in modern GPUs, such as NVIDIA's Tensor Cores, for machine learning tasks inside a frame.

Traverse Research used it for Neural Radiance Caching (NRC), a technique first published by NVIDIA Research in 2021. A small neural network learns to estimate indirect lighting while the scene renders, which cuts the cost of computing extra light bounces. Evolve's hybrid renderer runs at 1440p by default, with global illumination and reflections at half resolution. The NRC score measures only inference, which happens three times per frame, and leaves out training.

LinAlg offers three scopes, called Thread, ThreadGroup and Wave. They differ in how the work is spread across the GPU, and not every vendor supports all of them yet.

## The numbers

The table compares median inference time per frame with a conventional software implementation against the fastest LinAlg mode on each card:

| GPU | Conventional shaders | Fastest LinAlg | Speedup |
|---|---|---|---|
| NVIDIA GeForce RTX 5070 Ti | 2.306 ms | 0.240 ms | 9.6x |
| NVIDIA GeForce RTX 4090 | 1.240 ms | 0.163 ms | 7.6x |
| Intel Arc B390 (integrated) | 17.066 ms | 2.421 ms | 7.0x |
| AMD Radeon RX 9070 XT | 1.546 ms | 0.379 ms | 4.1x |

Wccftech points out that these figures describe one rendering workload, not overall game frame rates.

## Driver support is uneven

According to Traverse Research, NVIDIA's developer driver 635.05 supports all three LinAlg scopes. Intel supports Wave, does not support ThreadGroup, and lacks two training operations in Thread mode, so the benchmark disables Thread on Intel hardware. AMD supports Wave and Thread but not ThreadGroup, and its Thread mode is slow. In inference it is only about 1.1 times faster than the software path, and the training backward pass took about 40 ms per frame compared with 0.151 ms using conventional shaders.

Drivers are moving quickly. AMD's driver 26.20.12.04, which is not yet on the company's standard download pages, made Thread inference about 1.7 times faster than the earlier 26.20.12.01. On NVIDIA, moving from driver 621.40 to 635.05 sped up ThreadGroup by about 7 percent but slowed Thread by about 10 percent. Traverse Research concludes that the best scope depends on vendor and driver and recommends rerunning the benchmark after driver updates. A follow-up post with implementation details is in progress.

## What it means for you

For PC players, nothing changes overnight. Games first need to adopt Shader Model 6.10 and techniques such as NRC, and the drivers used in these tests are developer builds, not regular releases. The results do show that the same neural rendering code can now run on dedicated AI hardware from all three GPU makers through one standard API, instead of vendor-specific extensions. Wccftech suggests the API could also support neural texture compression, neural materials and AI ray tracing denoisers. Owners of AMD and Intel cards will depend on driver updates before they see the full benefit. Anyone curious can download Evolve and compare their own results on its leaderboards.

Source: [Wccftech](https://wccftech.com/directx-12-neural-rendering-delivers-up-to-9-6x-faster-ai-inference-across-nvidia-amd-intel-gpus-in-new-evolve-benchmarks/), [Traverse Research](https://www.evolvebenchmark.com/blog-posts/neural-radiance-caching-linear-algebra/), [Microsoft DirectX blog](https://devblogs.microsoft.com/directx/agility-sdk-1-621-retail-and-shader-model-6-10/)
