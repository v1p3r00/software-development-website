---
title: "Khronos releases OpenCL 3.1.3 with the cooperative matrix extension for AI and HPC work"
description: "OpenCL 3.1.3 is a small spec update whose one new extension, cl_khr_cooperative_matrix, brings Vulkan-style matrix operations for inference and HPC."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, open-source, opencl, gpu]
date: 2026-12-19 07:01
image: /articles/opencl-3-1-3-released/share.jpg
---

The Khronos Group has published OpenCL 3.1.3, the latest point release of its open standard for parallel programming on GPUs, CPUs and other accelerators. The specification was tagged on GitHub on December 17, 2026, and Phoronix reported the release on December 18. Most of the changes are minor clarifications, but the update makes one notable addition: the cl_khr_cooperative_matrix extension, aimed at machine learning inference and high-performance computing.

## What cooperative matrix does

Modern GPUs contain dedicated hardware for multiplying small matrices, the core operation in neural networks and many scientific codes. Cooperative matrix extensions give programmers a portable way to use that hardware. Instead of each thread handling its own piece of data, a group of threads works together on a matrix tile, and the driver maps the operation to whatever matrix units the chip has.

Phoronix describes the new OpenCL extension as "akin to Vulkan's VK_KHR_cooperative_matrix," the equivalent extension that Vulkan developers have used for some time. The OpenCL version also accepts SPIR-V cooperative matrix code, so compilers that already produce SPIR-V for Vulkan compute can target OpenCL with the same building blocks.

Phoronix first covered the cooperative matrix work for OpenCL earlier in 2026. With version 3.1.3 the extension is now formally part of the published specification. Compiler work is following: an RFC on the LLVM community forum proposes Clang front-end changes for the OpenCL C cooperative matrix extension.

## A small point release

Phoronix notes that "OpenCL 3.1.3 comes with just a few changes over the prior point release." The previous update, OpenCL 3.1.2, promoted cl_khr_command_buffer, the extension for recording and replaying sequences of commands. The GitHub release itself carries only the line "OpenCL 3.1 Specification v3.1.3" along with the specification files, so there is no long changelog to study.

## The state of OpenCL

OpenCL has been overshadowed in AI by vendor-specific platforms, especially NVIDIA's CUDA, but it is still widely implemented and remains important in open-source stacks. Recent milestones covered by Phoronix include PoCL 7.2 with OpenCL 3.0 conformance on RISC-V and x86_64 CPUs, and the first conformant OpenCL 3.1 implementation, Mesa's Rusticl driver running on Apple M1 and M2 chips under Asahi Linux.

Phoronix does not list any vendor that already ships cl_khr_cooperative_matrix in a driver. As with most Khronos extensions, support will depend on GPU vendors and open-source driver projects adding it over the coming months.

## What comes next

The key question for the extension is adoption. Open-source drivers such as Rusticl could expose it on hardware that already supports Vulkan's cooperative matrix, since the underlying operations are similar. For developers, the extension will matter once it appears in shipping drivers and in compilers that generate OpenCL code.

## Why it matters for your business

Companies that run inference or numerical workloads on mixed hardware, or that want to avoid locking themselves into a single GPU vendor, now have a standard way to reach matrix acceleration hardware through OpenCL. The practical benefit is still some way off, because drivers have to catch up. Teams that maintain OpenCL code for AI or HPC should follow which vendors add the extension and plan to test it as support arrives.

Source: [Phoronix](https://www.phoronix.com/news/OpenCL-3.1.3-Released), [Khronos Group on GitHub](https://github.com/KhronosGroup/OpenCL-Docs/releases/tag/v3.1.3)
