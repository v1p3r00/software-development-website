---
title: "AMD wants to move its CUDA translation tool HIPIFY into the LLVM project"
description: "HIPIFY converts code written for Nvidia graphics cards so that it can run on AMD hardware. LLVM developers have been asked whether they want it."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, programming, amd]
date: 2026-12-26 07:06
image: /articles/amd-hipify-llvm-upstream/share.jpg
---

AMD has asked the LLVM community whether its HIPIFY tool should become part of the LLVM project. HIPIFY translates programs written for Nvidia's CUDA platform into HIP, the C++ based system that runs on AMD's Radeon and Instinct graphics cards.

The proposal was posted on the LLVM forum on December 21. It is a request for comments, so nothing has been decided. When Phoronix wrote about it on December 24, no LLVM developer had yet commented on whether the tool should be accepted.

## Why AMD wants this

LLVM is a large open-source collection of compiler technology, and HIPIFY is built on its C and C++ compiler, Clang. At present HIPIFY lives outside the main project, in AMD's own version of LLVM.

AMD gives two reasons. The first is visibility: more developers would find and use the tool. The second is the cost of maintenance. According to the post, hipify-clang is built against the current LLVM main branch, "and it breaks frequently when upstream clang/LLVM APIs change". Inside the main project, such problems would be noticed earlier.

HIPIFY has existed for more than ten years. Phoronix lists PyTorch, TensorFlow, ONNX Runtime, LAMMPS and GROMACS among the projects that use it.

## What would move and what would not

Only `hipify-clang` is part of the proposal. This version analyzes the code with a real compiler. The simpler `hipify-perl` script is not included, and AMD says it has already decided to end support for it, whatever LLVM's answer is.

The documentation that maps CUDA functions to their HIP equivalents would move together with the tool. AMD suggests placing it among Clang's extra tools. The tool now supports LLVM versions from 5.0 onward, and the older ones would be dropped.

## What AMD promises

Large projects are careful about accepting code that nobody maintains later. AMD therefore offers to name an engineer who would look after HIPIFY indefinitely, and to run the servers that test it automatically. The post says the test suite takes less than 20 seconds for one combination of LLVM and CUDA versions.

The author says the question that matters most is whether HIPIFY should be in the LLVM project at all. The location and the build settings are secondary.

## What comes next

The LLVM community now has to discuss the proposal, and the sources give no deadline. If the answer is no, HIPIFY can stay in AMD's own repository, where it is today.

## Why it matters for your business

If your company runs its own AI or scientific code on Nvidia cards, tools like HIPIFY affect how hard it would be to use AMD hardware as well. A move into LLVM could make the tool more dependable over time, but it changes nothing today.

If you use the `hipify-perl` script, start testing `hipify-clang` now, because support for the script is ending. Do not base a hardware purchase on automatic translation alone. Convert a part of your own code first, then check both the results and the speed on an AMD card.

Sources: [LLVM forum](https://discourse.llvm.org/t/llvm-dev-rfc-should-hipify-be-upstreamed-into-the-llvm-project/93256), [Phoronix](https://www.phoronix.com/news/AMD-HIPIFY-Upstream-LLVM-RFC)
