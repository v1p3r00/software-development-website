---
title: "AMD posts 34 Linux patches for GPU SR-IOV host support"
description: "The RFC lets AMDGPU control the physical function and manage virtual GPUs."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, kernel, hardware]
date: 2026-12-04 23:45
---

AMD has posted a series of 34 patches that add SR-IOV host support to its AMDGPU Linux kernel driver, a step towards splitting one physical GPU into several virtual GPUs under Linux. Emily Deng of AMD sent the series as a request for comments, and Phoronix's Michael Larabel reported on it on 4 December 2026. The cover letter sums it up in one line: "This RFC adds SR-IOV PF host mode to the amdgpu driver."

## What SR-IOV does

SR-IOV, short for single root I/O virtualisation, lets one PCI Express device present itself as several devices. The host controls the physical function, or PF. From it, the host can create virtual functions, or VFs, and hand each one to a virtual machine or container. Each guest then sees what looks like its own GPU and can load the normal driver, while the hardware shares its resources between them.

This matters for cloud providers and virtual desktop infrastructure, where many users share expensive GPUs, and for running AI and graphics workloads in separate, isolated environments.

## What the patches add

The series adds a new control plane in the kernel tree under `drivers/gpu/drm/amd/sriov/`, built on the existing PF device lifecycle in the amdgpu driver. A documentation patch describes the new PF scheduler, which divides GPU time between the virtual functions.

The current validation target is modest. The patches have been tested by bringing up one VF on real hardware: a single virtual function is created, the amdgpu driver in the guest loads and reloads, and a workload runs inside the guest.

## Tied to the next GPU generation

The work appears to be linked to AMD's upcoming GFX13 graphics, which is believed to be RDNA5. One patch adds a GPU virtualisation provider for GC 13.0.1, and only GFX 13.0.1 is enabled for this back end so far.

There is no sign yet whether consumer Radeon cards will get SR-IOV. Phoronix notes that the support may be limited to enterprise or professional products based on GFX13. GPU virtualisation on consumer cards has long been a request from home lab users and people who want to share one graphics card between a Linux host and a Windows virtual machine for gaming.

## Next steps

As a request for comments, the series is meant to start a review on the kernel mailing lists rather than to be merged as it stands. It will likely change before it lands in a future kernel release, which could line up with the arrival of the first GFX13 hardware.

Source: [Phoronix](https://www.phoronix.com/news/AMDGPU-PF-SR-IOV-Host-Driver), 4 December 2026
