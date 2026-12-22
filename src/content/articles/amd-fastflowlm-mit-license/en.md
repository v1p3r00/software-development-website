---
title: "AMD's FastFlowLM 1.0.17 puts its whole codebase under the MIT license"
description: "The tool that runs language models on the NPU of Ryzen AI laptops drops its mixed licenses and adds 17 models, including Gemma 4 26B."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Laptop opened up for servicing"
coverCredit: "Photo: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-news, open-source, ai, amd]
date: 2026-12-22 07:10
image: /articles/amd-fastflowlm-mit-license/share.jpg
---

AMD's FastFlowLM, a program that runs language models on the NPU of Ryzen AI processors, is now under the MIT license in its entirety. The change comes with version 1.0.17, released on December 21, Phoronix reports. The release also adds support for 17 more models, among them Gemma 4 26B.

## What FastFlowLM does

Recent Ryzen AI laptop chips contain an NPU, a separate unit for AI calculations. FastFlowLM is a runtime that lets language models run on this unit, on the user's own computer. It started as university research, and its developers joined AMD this past summer. Since August it has been part of ROCm, AMD's collection of software for GPU and AI computing.

Phoronix credits FastFlowLM with making the NPU in Ryzen AI chips useful under Linux this year. It is also used by the Lemonade AI server and, more recently, by Unsloth Desktop.

## From closed parts to MIT in one month

The project had been called open source earlier, but parts of it were supplied only as compiled files. That applied to the engine libraries, the code that runs on the NPU, and components for handling model weights.

The first step came in early December with version 1.0.15. A note dated December 4 said: "The FLM NPU backend design is now fully open source." The missing parts were published in a folder called flm-dev-kit, with build instructions. Phoronix author Michael Larabel found the note while going through the release, because the announcement itself did not mention it.

The licenses remained mixed after that, with separate terms for binary files and the runtime. Version 1.0.17 removes this difference, and the MIT license applies to the entire codebase.

One closed part remains outside the project. The firmware of the NPU itself is still a binary file, which Linux distributions ship in the linux-firmware package.

## Also new in the release

An experimental component called OGA-HIPEP, which uses the GPU for acceleration, has been updated to support the latest Linux capabilities. It first came to Linux in version 1.0.16.

## Why it matters for your business

The MIT license allows commercial use, modification and inclusion in closed products. The main condition is that the copyright and license text stays with the software. A company that wants to build a local AI function into its own program no longer has to examine separate terms for individual files.

Running a model on the laptop also means that documents do not have to be sent to a cloud service. This can make it easier to handle confidential material, although access rights and storage on the device still need attention.

Two points should be checked before a purchase or a project. FastFlowLM is made for the NPU in Ryzen AI chips, so it does not help on other hardware. The language models have their own licenses too, and the MIT license of the program does not cover them. Phoronix gives no speed figures for the new version, so a test with your own documents is the best basis for a decision.

Source: [Phoronix](https://www.phoronix.com/news/AMD-FastFlowLM-1.0.17), [Phoronix (2026-12-07)](https://www.phoronix.com/news/FastFlowLM-Fully-Open-Source)
