---
title: "Open-source GPU Unlock lifts RTX 3090 Ti BF16 compute on Linux"
description: "Zagitta's project reportedly raises BF16 throughput from 87.5 to 157 TFLOPS and vLLM inference by up to 36 percent."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, graphics, linux, reverse-engineering]
date: 2026-10-24 18:15
---

An open-source project called GPU Unlock can raise the AI compute speed of older Nvidia GeForce cards on Linux by removing a limit Nvidia places on their tensor cores. According to figures from the developer, who goes by Zagitta on GitHub, a GeForce RTX 3090 Ti jumps from 87.5 to 157.4 TFLOPS in BF16 math, close to 80% more. Wccftech reported the results on 24 October 2026.

## The limit it removes

Tensor cores are the units in Nvidia GPUs that speed up the matrix math used in AI. The project's documentation says Nvidia caps GeForce tensor cores at half speed for FP16, BF16 and TF32 math when results are accumulated in FP32, while the same silicon in professional RTX A-series cards runs at full rate. The documentation describes this as market segmentation.

## How it works

According to the project's GitHub page, GPU Unlock is a Linux kernel module. It runs from the initramfs, before Nvidia's own driver takes over the card, changes the speed settings and then resets the GPU. The project says it is neither a patched driver nor a modified VBIOS, so nothing is flashed to the card. It only acts on cards listed in a kernel boot parameter. Wccftech's report describes the method differently, as making the driver see the card as a professional model. The project's own documentation is the more direct source.

The README also stresses that the math itself does not change. Results are bit-identical before and after the unlock, and only the speed is different.

## The numbers

For the RTX 3090 Ti, the developer reports:

- BF16: 87.50 to 157.41 TFLOPS
- FP16: 87.46 to 118.39 TFLOPS
- TF32: 42.58 to 82.61 TFLOPS

An RTX 3080 reportedly goes from 65 to about 110 TFLOPS in FP16 and BF16 at its default 320 W power limit. In the vLLM inference engine, long-context prefill was 33% to 36% faster and time to the first token dropped by 25%. Token generation stayed about the same, because it depends mostly on memory bandwidth, which the unlock does not change. Gaming, INT8, FP8 and INT4 workloads also see no gain.

## Support and caveats

RTX 30 series cards are the stable target. The project's README now lists RTX 20 and RTX 40 support as experimental, and RTX 50 cards are not supported. Laptops can silently lose the unlock: "Laptops only stay unlocked if the dedicated GPU is never fully powered off." The module is licensed under GPL-2.0, while the Nvidia firmware it uses stays under Nvidia's terms. Cards may also run warmer. Nvidia has not commented.

For people running local AI models on second-hand RTX 3090 cards, a popular choice because of their 24 GB of memory, the project offers a large speedup without new hardware.

Also reported by: [AI Weekly](https://aiweekly.co/alerts/zagitta-releases-gpu-unlock-lifts-fp16bf16-caps-on-rtx-3000s)

Source: [Wccftech](https://wccftech.com/nvidia-geforce-rtx-3090-ti-gets-nearly-80-fp16-bf16-compute-boost-with-linux-based-unlocking-trick/), 24 October 2026
