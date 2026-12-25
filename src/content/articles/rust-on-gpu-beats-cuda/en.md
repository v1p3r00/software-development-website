---
title: "VectorWare says ordinary Rust code beat an optimized CUDA library by up to 18% on GPUs"
description: "The startup ran a protein search written in safe Rust on five NVIDIA GPUs and reports 4 to 18% higher speed than CUDASW++. Nobody has verified it independently."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, programming, rust]
date: 2026-12-25 07:17
image: /articles/rust-on-gpu-beats-cuda/share.jpg
---

VectorWare claims that Rust code written in the style of a normal processor program can outrun hand-tuned CUDA on NVIDIA graphics chips. In a blog post dated December 23, the company reports a gain of 18% over CUDASW++ 4.0, which it calls the fastest GPU implementation it knows of for this task. All figures are VectorWare's own measurements.

## The test

The benchmark is the Smith-Waterman algorithm, used here to search protein sequence databases. The rival, CUDASW++ 4.0, was built by researchers at Johannes Gutenberg University Mainz together with NVIDIA engineers and described in a 2024 paper. It is written in CUDA, with separate code for each recent GPU generation.

VectorWare started from hyalite, an open source Rust library for ordinary processors. Unchanged, it was hopeless on the GPU, with 0.36 GCUPS (billions of cell updates per second) against 28.1 on the CPU. The company then switched it to Rust's portable SIMD and added a method for searching several sequences at once. It says the result contains no `unsafe` code and nothing specific to GPUs.

## The results

| GPU | CUDASW++ | Rust version | Gain |
|---|---|---|---|
| GB10 (DGX Spark) | 1,629 | 1,925 | 18% |
| H100 | 4,073 | 4,727 | 16% |
| B200 | 4,325 | 5,009 | 16% |
| L40S | 3,850 | 4,076 | 6% |
| A100 | 1,694 | 1,758 | 4% |

The values are in GCUPS. The headline figure therefore applies to one chip, and the advantage is small on the L40S and A100. The company also reports 6 to 14% lower power draw on the B200, H100 and A100 at the same clock speed.

## How Rust runs on a GPU

VectorWare has spent the past year bringing Rust's standard library, threads and async code to the GPU. In its system each Rust thread runs on a warp, a group of 32 GPU lanes, and each SIMD lane maps to one of them.

A second example shows the limits. The unmodified BLAKE3 hashing library ran on the GPU and gave correct results, but reached only 8.1 GB/s, compared with 31.3 GB/s on the processor. After changes to its SIMD code and memory access, it reached 103.3 GB/s.

Portable SIMD is also still unstable and works only in the nightly version of Rust. The post does not list driver versions or exact clock speeds.

## Why it matters for your business

GPU programming usually means a separate CUDA codebase and specialists who can maintain it. If VectorWare's approach holds up, one Rust codebase could serve both processors and graphics cards.

For now this is a vendor's demonstration on one scientific task. The company promises results for AI training and inference in later posts. Until independent tests appear, treat the numbers as a promising claim and do not plan a rewrite around them. [AMD's work on moving CUDA projects to ROCm](/articles/amd-moat-cuda-rocm-ai-agents/) shows another way of reducing dependence on CUDA.

Source: [VectorWare](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/)
