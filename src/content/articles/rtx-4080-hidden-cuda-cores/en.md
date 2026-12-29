---
title: "Modder says they unlocked 256 disabled CUDA cores on a GeForce RTX 4080"
description: "A Reddit user reports 9,984 active cores instead of 9,728, reportedly without a modified VBIOS. The gain is 2.6%, and Nvidia does not support such changes."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware, graphics, reverse-engineering]
date: 2026-12-29 07:14
image: /articles/rtx-4080-hidden-cuda-cores/share.jpg
---

A Reddit user called itscrss says they have switched on 256 disabled CUDA cores on an Nvidia GeForce RTX 4080. The card now reports 9,984 cores instead of the factory 9,728, Wccftech wrote on December 28, 2026. According to the report, this did not need a modified VBIOS, the firmware stored on the card. It is an unofficial experiment, and we have not found an independent confirmation.

## Why a card has disabled cores

Graphics chips are large, and some parts of them often turn out faulty in production. Manufacturers therefore switch off a few blocks and sell the chip as a cheaper model. Sometimes the disabled blocks work perfectly well and are turned off only so that all cards of the same model perform alike.

Nvidia groups its cores in units called Streaming Multiprocessors, or SMs. In the RTX 40 series, one SM contains 128 CUDA cores. Two extra units therefore bring 256 cores.

## The figures

- **Factory RTX 4080:** 76 SMs, 9,728 cores
- **Modified card:** 78 SMs, 9,984 cores
- **RTX 4080 Super:** 80 SMs, 10,240 cores

The increase is 2.6%. In games you would hardly notice such a difference even in the best case, because speed also depends on memory, clock rate and the power limit. The summary we read contains no game results.

## Not every block can be recovered

The user believes that other RTX 40 cards with disabled units could also gain two, as long as the units have no real defect. There are clear limits, however:

- If a whole Graphics Processing Cluster is switched off, its units cannot be brought back.
- Two more units on the RTX 4080 are locked by a mechanism that Wccftech calls OPT. It cannot be bypassed at present.

A similar attempt on the RTX 4090 could add 512 cores. It has not been tested, so for now it is only a theory.

## A series of similar experiments

This is not the first attempt to get more out of older GeForce cards. In October we wrote about [NV UEFI Unlocker](/articles/nv-uefi-unlocker-rtx-tensor/), which raises the AI compute throughput of RTX 20, 30 and 40 cards. That tool removes a restriction on calculations. The new experiment turns on physical units, which is a different thing.

## The risks

A unit may have been switched off for a good reason. A faulty one can cause crashes, image errors or wrong results in calculations, and the last of these is easy to miss. Extra units also use more power. Changes of this kind are not supported by Nvidia and can affect the warranty. The Wccftech report contains no statement from Nvidia.

## What it means for you

If you use an RTX 4080 for games or work, leave it as it is. A gain of 2.6% is not worth an unstable computer. A small change to the settings in a game brings more, and it can be undone in seconds.

Be careful when buying a used card as well. If a seller advertises an "unlocked" RTX 4080, ask for the original condition, and test the card under load for at least an hour before you pay.

Source: [Wccftech](https://wccftech.com/modder-unlocks-additional-256-cuda-cores-on-nvidia-geforce-rtx-4080/)
