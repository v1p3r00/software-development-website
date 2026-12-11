---
title: "Open-IOV 1.0 pre-release aims to run unmodified NVIDIA drivers in VMs without vGPU licences"
description: "A new clean-room open source project emulates NVIDIA's GSP firmware interface on the host so guest VMs can use GPU acceleration without NVIDIA's paid vGPU software."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, nvidia]
date: 2026-12-11 07:02
image: /articles/open-iov-nvidia-vgpu/share.jpg
---

A new open source project called Open-IOV has published a pre-release of version 1.0 that promises to let unmodified NVIDIA Linux and Windows drivers run with GPU acceleration inside virtual machines, without NVIDIA's vGPU licences and without the restrictions NVIDIA places on GeForce cards. Phoronix reported on the project on Wednesday, 9 December, after it was announced on the Level1Techs forums on 6 December.

Sharing one physical GPU between several virtual machines normally requires NVIDIA's own virtual GPU software, which is sold and licensed separately and supported on data centre and professional cards. Open-IOV takes a different route: it is a clean-room implementation, written without NVIDIA's code, that imitates the interface NVIDIA's drivers expect to see.

## How it works

Modern NVIDIA GPUs contain the GPU System Processor (GSP), a small processor that runs firmware handling much of the card's management. NVIDIA's drivers talk to it through the GSP and GSP-RM firmware interfaces. According to Phoronix, Open-IOV implements those interfaces on top of VFIO mediated devices, the Linux kernel framework for splitting a device between virtual machines.

The core is a kernel module named vgsp.ko that provides a virtual GSP. It handles control state and address translation and runs the guest's work on the physical GPU. The project's own description calls it "host-side GSP emulation for unmodified NVIDIA guest drivers," and its tagline sums up the approach: "Emulate the interface. Pass through the work. Never patch anyone."

The project says it needs no patches to guest or host drivers, no firmware patches and no hypervisor fork. Guests can run Windows or Linux, and the project claims support for CUDA, PyTorch, vLLM, OpenGL 4.6, Vulkan 1.4 and DXVK.

## Licence and status

In the Level1Techs announcement, posted by a user named vgpu-arthur, the project is described as "a BSD-3-Clause userspace project with GPL-2.0 Linux kernel modules." The code is on GitHub under the arthurrasmusson account and mirrored at git.vgpu.io, with architecture documentation on the open-iov.org wiki and a project blog at vgpu.io.

It is important to keep the status in mind. This is a pre-release, and the capabilities listed above are the project's own claims. Neither the Phoronix article nor the forum post lists specific supported GPU models or host requirements, and there are no independent test results yet. The forum announcement invites pull requests and hardware reports from users, which suggests that compatibility testing is at an early stage. No reaction from NVIDIA has been reported.

## Why it matters for your business

GPU sharing in virtual machines is expensive with NVIDIA hardware today, because it needs data centre or workstation cards plus ongoing vGPU licences. If Open-IOV works as described, small labs, VDI deployments and AI development teams could split cheaper GPUs between several VMs for CUDA or inference workloads such as vLLM. That is a big if. Before using it for anything beyond experiments, you would need to check hardware support, stability and isolation between guests, and get legal advice on how it interacts with NVIDIA's driver licence terms, which the project's announcement does not address.

Source: [Phoronix](https://www.phoronix.com/news/Open-IOV-1.0-Pre-Release), [Level1Techs Forums](https://forum.level1techs.com/t/vgpu-on-nvidia-free-at-last-introducing-open-iov-vgsp/261635)
