---
title: "Vulkan 1.4.370 adds four extensions"
description: "The Khronos graphics API update is out."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, graphics, open-source]
date: 2026-12-04 19:45
---

The Khronos Group has released Vulkan 1.4.370, a specification update that adds four new extensions alongside the usual fixes and clarifications. Phoronix's Michael Larabel reported on the release on 4 December 2026.

## Cooperative vectors for small neural networks

The most notable addition is VK_EXT_cooperative_vector, developed by NVIDIA, AMD, Imagination, Qualcomm and Google. It lets each shader invocation perform matrix-vector multiplication and outer-product accumulation using ordinary SPIR-V vector types. Khronos says it is "intended to help accelerate the evaluation and training of small neural networks."

That matters because games and graphics engines increasingly use small neural networks inside shaders, for tasks such as texture compression, material evaluation and upscaling. The extension builds on NVIDIA's earlier VK_NV_cooperative_vector. With several GPU vendors behind the cross-vendor version, developers can write such code once instead of targeting one company's hardware. NVIDIA's latest Vulkan beta driver for Linux already supports it.

## Better sync with the Linux graphics stack

VK_EXT_external_semaphore_drm_syncobj lets applications import and export Vulkan timeline semaphores as DRM synchronisation objects, the mechanism the Linux kernel's graphics subsystem uses to coordinate work between GPU drivers, compositors and applications. According to the specification, "This addresses the prior lack of any official mechanism for applications to export syncobjs from timeline semaphores." This is useful for Wayland compositors and for translation layers such as those that run Windows games on Linux.

## Skipping hidden pixels

VK_EXT_shader_early_and_late_fragment_tests adds a new SPIR-V execution mode, EarlyAndLateFragmentTestsEXT. It allows depth tests to run both before and after a fragment shader in cases where that was not possible before, "so occluded fragments are able to be discarded without being shaded." Skipping the work for pixels that end up hidden saves GPU time. The extension is the cross-vendor version of AMD's earlier VK_AMD_shader_early_and_late_fragment_tests.

## YCbCr images with mipmaps

The fourth extension, VK_NV_ycbcr_image_mipmaps from NVIDIA, removes a restriction on image formats that need YCbCr sampler conversion, which is common for video. Until now, such images could only have a single mip level. With the extension, they can have more than one, which helps when video frames are used as textures at different sizes.

Vulkan point releases like this arrive regularly and add features as optional extensions, so developers can adopt them as drivers catch up.

Source: [Phoronix](https://www.phoronix.com/news/Vulkan-1.4.370), 4 December 2026
