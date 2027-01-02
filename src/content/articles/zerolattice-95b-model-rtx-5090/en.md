---
title: "ZeroLattice fits a 95-billion-parameter AI model into the memory of one RTX 5090"
description: "Its developers report over 320 tokens per second. A second project runs a 482-billion-parameter video model on the same card by streaming from the SSD."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, ai, hardware]
date: 2027-01-02 07:25
image: /articles/zerolattice-95b-model-rtx-5090/share.jpg
---

Two independent projects show how very large AI models can run on a single Nvidia GeForce RTX 5090, a consumer card with 32 GB of memory. ZeroLattice squeezes a 95-billion-parameter Mistral language model entirely into the card. MAGI-2, a video model with 482 billion parameters, is read from the SSD piece by piece. Wccftech compared the two on January 1, 2027.

All speeds below come from the developers. Nobody has verified them independently.

## Why memory is the problem

A model's parameters are numbers that must be available while it calculates. Graphics memory is very fast, but there is little of it. If part of the model has to wait in system memory or on a drive, the card spends much of its time waiting.

Quantization helps by storing each number with fewer bits, much like a smaller and rougher version of a photo. The model shrinks, and the answers may become less accurate.

## ZeroLattice: everything on the card

ZeroLattice, made by Encodex, is a program written for this one job. The usual 4-bit version of the model needs about 58 GB. ZeroLattice stores different parts with different precision and brings it down to about 27 GB. The reported speeds on an RTX 5090 are:

- 4-bit model that does not fit in the card's memory: 3.28 tokens per second
- heavily compressed model in the popular llama.cpp program: 203 tokens per second
- ZeroLattice: 320 to 333 tokens per second

A token is a word or part of one, so this is far faster than anyone reads. The model's design helps too. It is made up of many specialised parts, and only about 6.7 billion parameters work on each token.

ZeroLattice can also hold about two million tokens of text at once, at 244 tokens per second. Finding details in such a long text is less reliable. In the developers' own tests, some of the searches failed.

## Quality and limits

Compression seems to cost little in some tasks, according to the project page. In a programming test of 50 tasks, ZeroLattice solved 41 and llama.cpp 42. In a test of terminal work it solved 28 of 50, compared with 32. Such small samples say little about everyday use.

The first version handles only text and code, needs Linux, and targets Nvidia's Blackwell generation. The model is labelled a preview.

## MAGI-2: streaming from the drive

MAGI-2, from Sand AI, generates video with sound. Even at 2 bits per number it takes up about 128 GB, so it cannot fit on the card. An add-on for the ComfyUI program moves the parts between graphics memory, system memory and the SSD as they are needed.

A test clip of 65 frames at 896x512 pixels took 194 seconds with 64 GB of system memory and 172 seconds with 128 GB. The larger difference was in wear on the drive. The first computer read 714 GB from the SSD, the second 266 GB. The add-on also supports the RTX 3090 and 4090, and smaller versions exist for cards with 12 GB.

## Why it matters for your business

Running a model on your own computer keeps confidential documents in the company and avoids a bill for every request. These projects show that one powerful desktop may be enough for larger models than before.

Treat them as experiments for now. Check the license first, because ZeroLattice's core and weights are free only for non-commercial use, and companies have to ask for a commercial license. Then compare the answers with a cloud service on your own tasks. Speed is useful only if the results are good enough.

Source: [Wccftech](https://wccftech.com/massive-95b-482b-ai-models-can-now-run-on-a-single-rtx-5090-but-theres-a-big-difference-in-how-they-use-your-pcs-memory/), [ZeroLattice on GitHub](https://github.com/EncodexLabs/ZeroLattice)
