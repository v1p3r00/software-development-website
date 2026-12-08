---
title: "Open-source NV UEFI Unlocker raises AI compute on GeForce RTX cards"
description: "GitHub user physicsdolphin's tool unlocks Tensor Core throughput on RTX 20, 30 and 40 cards without flashing the VBIOS."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, graphics, reverse-engineering]
date: 2026-10-31 17:15
---

A new open-source tool called NV UEFI Unlocker claims to raise the AI compute performance of Nvidia GeForce RTX 20, 30 and 40 series graphics cards by up to 75%, by unlocking Tensor Core throughput that Nvidia restricts on consumer cards. The tool comes from GitHub user physicsdolphin, and Sebastian Castellanos covered it for Wccftech on 31 October 2026.

## How it works

The tool runs as a UEFI application before the operating system starts. It changes the GPU's behaviour before Nvidia's driver initialises, then hands control back to the system. It does not flash the card's VBIOS and does not patch Nvidia's drivers. In Wccftech's words, "The unlock is temporary and disappears after a complete power-off."

Because it works below the operating system, the same method can be used with Windows, Linux and other systems that boot through UEFI. The project builds on an earlier GPU unlock project by GitHub user Zagitta, which Wccftech has covered before.

## The numbers

Early results reported by Wccftech come from users:

- An RTX 2070 went from about 36 TFLOPS to roughly 60 to 63 TFLOPS in matrix multiplication with FP32 accumulation, an increase of 67 to 75%.
- An RTX 4060 Laptop GPU went from 29.89 to 49.33 TFLOPS of FP16 compute, a gain of 65%.

These are synthetic throughput figures. Real gains in AI applications depend on the workload, memory bandwidth and power limits, and may be much smaller. Wccftech adds that there is "no convincing evidence" that the changes improve gaming performance or DLSS.

## Which cards work

According to the project's compatibility list, RTX 20, 30 and 40 series cards are supported, though certain models still have issues. GTX 16 series cards are experimental, and the RTX 50 series is not supported. Pascal and older generations are not supported either.

## What it takes

Users prepare a bootable USB drive with the UEFI application and required firmware files, then boot from it. Secure Boot must be disabled or set to trust the EFI application. RTX 20 series owners must first switch on the required GSP firmware mode.

## The risks

The project is experimental, and success is not guaranteed on every card or system. Running unsigned low-level code before the operating system loads also means turning off or adjusting Secure Boot, which weakens one layer of protection against boot-level malware. Tools that change how a GPU runs may also affect warranty and stability.

For people who run local AI models on older GeForce cards, the potential gain is large and the change disappears after a full power-off. But the numbers are early and come from a small set of users, so anyone trying it should treat it as an experiment, not an upgrade.

Also reported by [NV UEFI Unlocker on GitHub](https://github.com/physicsdolphin/nv-uefi-unlocker).

Source: [Wccftech](https://wccftech.com/new-nvidia-uefi-gpu-unlocker-brings-up-to-75-higher-ai-compute-performance-to-rtx-20-30-40-series-gpus-on-windows/), 31 October 2026
