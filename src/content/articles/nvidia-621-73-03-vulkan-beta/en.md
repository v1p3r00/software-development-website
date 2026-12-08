---
title: "Nvidia ships a 621.73.03 Linux beta driver for new Vulkan features"
description: "It is in the Vulkan beta channel while the stable branch is 620."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, linux, graphics, hardware]
date: 2026-12-05 08:15
---

NVIDIA has released a new Vulkan beta driver for Linux, version 621.73.03, together with Windows driver 621.51. The release appeared on NVIDIA's Vulkan driver support page on 4 December 2026, and Phoronix reported it the next day. These developer betas are where NVIDIA ships new Vulkan features before they reach its regular consumer drivers.

## New Vulkan extensions

The driver adds five extensions:

- VK_KHR_maintenance12, the latest in Khronos' series of maintenance extensions that tidy up small gaps and corner cases in the Vulkan specification
- VK_EXT_cooperative_vector, which exposes vector and small matrix operations that suit neural network work inside shaders
- VK_EXT_shader_early_and_late_fragment_tests, which gives shaders more control over when depth and stencil tests run
- VK_EXT_vertex_address_binding_unrestricted, which loosens rules for binding vertex data by memory address
- VK_NV_internal_handle, an NVIDIA-specific extension

Cooperative vector support is notable because it brings small machine learning workloads, such as neural texture compression or neural shading, closer to standard graphics code across vendors.

## Fixes

NVIDIA lists a long set of fixes. They include further fixes for the Vulkan conformance test suite version 1.4.7.1, GPU hangs and synchronisation problems with barriers, events and back-to-back compute dispatches, and stale results from `vkCmdCopyQueryPoolResults` when the wait bit is not used.

Other fixes cover descriptor heap stability, graphics pipeline library linking and pipeline binary keys, and ray tracing problems with pipeline libraries, acceleration structure builds and scratch buffer alignment. Cooperative matrix performance and correctness are improved. The SPIR-V compiler gets fixes for memory copies, variable pointers, subgroup broadcasts and shader execution reordering. Vulkan Video decode and encode fixes cover H.264, H.265 and AV1, and there are fixes for swapchain and present issues.

## Who it is for

The Vulkan beta branch is aimed at developers who want to test new extensions early, including those working on DXVK, VKD3D-Proton and game engines that ship on Linux. For most gamers, the fixes will matter once they move into NVIDIA's stable driver series. The download and the full change list are on NVIDIA's [Vulkan driver support page](https://developer.nvidia.com/vulkan-driver).

Source: [Phoronix](https://www.phoronix.com/news/NVIDIA-621.73.03-Linux-Driver), 5 December 2026
