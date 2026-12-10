---
title: "LLVM starts merging Intel PISA, a portable GPU ISA similar to NVIDIA's PTX"
description: "The first pull requests give upstream LLVM a full code generation pipeline for Intel's Portable ISA. The work is expected to ship in LLVM 24.1."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, programming, open-source]
date: 2026-12-10 07:01
---

Support for Intel PISA, the company's new portable instruction set for its GPUs, has started landing in mainline LLVM, Phoronix reported on 7 December. A first series of pull requests merged over the past week adds target registration, intrinsics, the instruction set definitions, instruction selection and an assembly printer, which together form what Phoronix calls a "complete code generation pipeline with end-to-end code emission for Intel PISA." Many more PISA patches are still open for review. The work is expected to be part of LLVM 24.1, due around the end of February.

## What PISA is

PISA stands for Portable ISA. It is a virtual instruction set for Intel GPUs: compilers emit PISA code, and a separate finalizer then lowers it to the hardware ISA of a specific GPU. In its LLVM proposal, quoted by Hardware Busters, Intel describes it as "a stable and portable compilation target that bridges high-level languages and hardware-specific GPU ISA." The stated design goal is that PISA programs run across several Intel GPU generations without having to be recompiled from source, while keeping "close to the metal" performance.

The obvious comparison is NVIDIA's PTX, the intermediate ISA that CUDA compilers have targeted since 2007 and that LLVM supports through its NVPTX back-end. AMD's GPUs have their own AMDGPU back-end in LLVM. Phoronix describes PISA as "akin to NVIDIA's PTX."

Intel draws a line between PISA and SPIR-V, the vendor-neutral intermediate representation from Khronos. "Unlike Khronos SPIR-V, which is a vendor-neutral portable IR focused on API interoperability, PISA is Intel specific," the company states in its proposal. SPIR-V is strongly typed. PISA's registers are largely untyped, and it supports inline assembly.

## What has been merged

The pull requests merged so far cover:

- target registration and a back-end stub
- PISA IR intrinsics
- the register file, instruction set and MC layer
- GlobalISel lowering and the instruction selector
- the code generation pipeline and lowering passes
- the assembly printer

According to Intel's RFC on the LLVM Discourse forum, the back-end was developed in an internal repository and uses GlobalISel only, with no SelectionDAG fallback. It keeps virtual registers through the whole pipeline and disables physical register allocation, leaving hardware-specific work to the finalizer.

The specification is public at intel.github.io/pisa and is currently at version 0.1, so details can still change. It defines six address spaces (register, private, shared, global, constant and parameter), a memory consistency model derived from C++ with a scope extension, and the OpenCL 3.0 hierarchy of work-items, sub-groups and work-groups.

## How it fits Intel's stack

Intel introduced PISA in September, when Intel Compute Runtime 26.35, the monthly update of its OpenCL and Level Zero driver stack for Windows and Linux, added initial support. That same release enabled LEO, Intel's OpenCL implementation built on Level Zero, by default for upcoming Nova Lake-S processors on Linux. Hardware Busters noted at the time that no independent performance data for PISA existed yet. The Phoronix report on the LLVM merge does not include any either.

## What it means for developers

For compiler and toolchain authors, an upstream PISA target means they can generate code for Intel GPUs directly from upstream LLVM, the same way they already target NVPTX or AMDGPU. Languages and frameworks built on LLVM get a clearer path to Intel hardware. The portability promise also matters for software vendors: code compiled once to PISA should keep running on newer Intel GPUs as long as the finalizer supports them.

The caveats are that the specification is still at 0.1, much of the back-end is still under review, and Intel has not published performance numbers. Developers who want to experiment can follow the open pull requests now. Those who need stability should wait at least for LLVM 24.1 and for the specification to settle.

Source: [Phoronix](https://www.phoronix.com/news/LLVM-Begins-Landing-Intel-PISA), [Hardware Busters](https://hwbusters.com/news/intel-pisa-answers-nvidias-ptx-with-a-portable-gpu-isa-and-nova-lake-s-gets-the-new-opencl-driver-first/), [LLVM Discourse RFC](https://discourse.llvm.org/t/rfc-upstreaming-the-pisa-backend-to-llvm/91474), [Intel PISA specification](https://intel.github.io/pisa/)
