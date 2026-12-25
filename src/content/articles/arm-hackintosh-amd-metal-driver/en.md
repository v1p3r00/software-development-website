---
title: "macOS 27 runs on a 128-core Arm workstation with AMD graphics"
description: "Jeff Geerling turned a System76 Thelio Astra into an Arm Hackintosh and wrote Windfall, a Metal driver for Radeon cards from Polaris to RDNA3."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Motherboard with its components"
coverCredit: "Photo: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-news, hardware, reverse-engineering]
date: 2026-12-25 07:26
image: /articles/arm-hackintosh-amd-metal-driver/share.jpg
---

Developer and blogger Jeff Geerling has macOS 27 running natively on a System76 Thelio Astra, an Arm workstation with a 128-core Ampere Altra Max processor. The machine even accelerates graphics on AMD Radeon cards, through a new Metal driver called Windfall. Geerling described the project in a blog post on 24 December.

## A driver Apple never made

Windfall is a native Arm driver for Metal, Apple's graphics and compute interface. Geerling says it was "vibecoded", meaning written largely with an AI assistant. It supports three generations of AMD hardware: Polaris, RDNA2 and RDNA3. Tests with RDNA4 are planned.

The driver works together with Pectin and Project Malum, the projects that [bring macOS to the Raspberry Pi 5](/articles/macos-raspberry-pi-5-pectin/). The same cards can therefore be attached to a Raspberry Pi as well, through an adapter.

https://www.youtube.com/watch?v=0pWoH1fNruA

## The measured results

- A Radeon RX 6700 XT in the Astra beats an M4 Pro in the Geekbench Metal compute test.
- A Radeon RX 580 on a Raspberry Pi 5 generates text faster than a base M4 Mac mini with the Llama 3.2 3B language model.
- In the HPL benchmark, 126 cores reached 1.5 teraflops under macOS. All 128 cores reached 1.6 teraflops under Linux. An M3 Ultra measured last year reached 1.3 teraflops.

There are limits on the other side too. The M3 Ultra is faster than these cards at processing prompts and slightly ahead in text generation. The M5 Ultra was not tested. A single core of the Ampere chip is only slightly faster than one in the Raspberry Pi 5, so the machine shines only in parallel work.

## 126 of 128 cores

Apple's XNU kernel has a hardcoded limit of 64 cores, so the kernel had to be modified. For now 126 of the 128 cores work. The workstation has 512 GB of memory and PCIe 4.0 x16 slots, which each reached 252 Gbps. By comparison, Thunderbolt 5 tunnels PCIe at 64 Gbps.

## Far from a daily computer

The list of caveats is long. Apple does not support any of this, and System Integrity Protection must be disabled. Apple TV, Messages and Apple Music do not work yet, and Rosetta, which runs older Intel software, works only somewhat. Safari has graphics bugs and apps are slow to start. It took a week to work through a few hundred rendering problems, after which most apps ran.

## What it could be used for

Geerling sees one practical use in hardware-isolated macOS machines for automated software builds and tests. The other is plain experimentation with many Arm cores and PCIe lanes, something Apple no longer offers since it stopped making the Mac Pro. The post also says that Linux is easier on this hardware and probably more efficient.

Source: [Jeff Geerling](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/)
