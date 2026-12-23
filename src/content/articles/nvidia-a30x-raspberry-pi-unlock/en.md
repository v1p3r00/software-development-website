---
title: "Modder doubles the core count of an NVIDIA A30X to 7,168 with a $5 Raspberry Pi Pico 2"
description: "Greg Sky unlocked disabled units on an NVIDIA A30X data center card. It now has more CUDA cores than an A100, but the 230 W power limit holds it back."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi board seen from above"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-news, hardware, gpu]
date: 2026-12-23 07:22
image: /articles/nvidia-a30x-raspberry-pi-unlock/share.jpg
---

A hardware modder known as Greg Sky has doubled the number of active CUDA cores on an NVIDIA A30X data center card from 3,584 to 7,168. The tool was a Raspberry Pi Pico 2, a microcontroller board that costs $5. Sky published the result on X, and Wccftech reported on it on December 21.

## What was unlocked

The A30X combines a GPU from NVIDIA's Ampere generation with a BlueField-2 network processor on one card. Its GPU uses the GA100 chip, the same one as in the more expensive A100. NVIDIA switches off part of the chip at the factory to create different models.

After the modification the card shows these values:

- 112 active streaming multiprocessors instead of 56
- 7,168 CUDA cores instead of 3,584
- five hardware video decoders instead of four

The standard A100 has 6,912 CUDA cores, so the modified card has more. A complete GA100 chip contains 8,192.

## Measured performance

In Sky's tests the card reached 16.2 TFLOPS in FP32 calculations. NVIDIA's official figure for the A30X is 10.3 TFLOPS, so the gain is about 57%. In the FP16 format, which is common in AI work, the Tensor Cores reached 147.6 TFLOPS. A 60-second FP16 load test averaged 130.5 TFLOPS. Sky reported no uncorrected memory errors and no driver errors.

Twice the cores did not bring twice the performance. Wccftech says the 230 W power budget, which the GPU shares with the network processor, "prevents the additional compute resources from reaching their full potential." Nobody has yet published a direct comparison of the same card before and after the change under identical conditions.

## How it was done is not public

Sky has not revealed the exact procedure. Wccftech suspects a technique similar to one used on the CMP 170HX, an NVIDIA card made for cryptocurrency mining, but this is not confirmed.

That earlier case became known in November. Tom's Hardware reported that a researcher called Kate used carefully timed voltage glitches to gain write access to the chip's fuses, which determine what parts of it are active. Nine of the tested cards ended up with 80 GB of working memory, and one had 64 GB. Kate informed NVIDIA about the weakness. Tom's Hardware noted that the company can do little about cards that have already been sold, and that changes to the fuses are permanent.

## Not every card will work

Chipmakers often switch off units because they are defective. Wccftech therefore warns that there is no guarantee another A30X would give the same result. A faulty unit that is switched on again can cause wrong calculations or crashes.

## Why it matters for your business

Do not plan company hardware around a modification like this. The method is unpublished, the result differs from card to card, and you should not expect the manufacturer to honor a warranty on an altered card. For a business, an error in a calculation usually costs more than a proper card or rented cloud capacity.

The story does matter if you buy used accelerators. A modified card can report more cores or memory than the model originally had. Ask the seller for the exact model and serial number, compare the specifications with NVIDIA's data sheet and run a long load test before you pay.

Sources: [Wccftech](https://wccftech.com/modder-uses-5-raspberry-pi-to-double-nvidia-a30x-gpus-cuda-core-count-to-7168-unlocking-more-cores-than-an-a100/), [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/techie-turns-usd2-500-cmp-170hx-8gb-mining-card-into-a-full-fat-a100-80gb-with-voltage-glitching-carefully-blowing-onboard-fuses-to-unlock-entire-vram-and-shader-modules)
