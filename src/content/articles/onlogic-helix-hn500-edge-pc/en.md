---
title: "OnLogic Helix HN500 is a fanless Jetson mini PC with up to 157 TOPS"
description: "The cheaper model uses a smaller Jetson Orin NX module and has fewer ports than the HN800."
cover: "/images/library/lib-hw-minipc/cover.webp"
coverAlt: "Mini PC small enough to hold in one hand"
coverCredit: "Photo: VIA Gallery from Hsintien, Taiwan / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZOTC_ZBOX_mini-PC_-_In_Hand_(5763974959).jpg"
tags: [it-news, hardware, mini-pc]
date: 2026-12-07 07:15
---

OnLogic, a maker of industrial computers, has introduced the Helix HN500, a fanless mini PC for AI at the edge built on Nvidia's Jetson Orin NX modules. It delivers up to 157 TOPS of AI compute and is a cheaper, smaller sibling of the higher-end HN800, Notebookcheck reported on 7 December, citing FanlessTech.

## Two Jetson options

The HN500 comes with one of two Jetson Orin NX modules. The 8 GB version has a 6-core ARM processor, 8 GB of LPDDR5 memory on a 128-bit bus, a GPU with 1,024 CUDA cores and 32 Tensor cores running at up to 1,173 MHz, and one NVDLA 2.0 deep learning accelerator. The 16 GB version has an 8-core ARM processor, 16 GB of memory, the same GPU and two NVDLA accelerators. Both include a PVA v2.0 vision accelerator.

In sparse INT8 terms, the 8 GB model reaches 70 TOPS, or 117 TOPS in Nvidia's "super" mode. The 16 GB model reaches 100 TOPS, or 157 TOPS in super mode.

## Built for cameras and machines

The HN500 is aimed at industrial and AI jobs such as automated inspection, warehouse robots and traffic monitoring with several camera feeds. Its ports reflect that. It has two USB 3.2 Type-A ports, one HDMI 2.0 output, two Gigabit Ethernet ports and four Power over Ethernet ports for IP cameras. Four FAKRA-Z connectors support GMSL2, a camera link used in vehicles and robots. A 20-pin header offers two I²C, two UART, four GPIO and one CAN bus connection, and 4G or 5G modules can be added.

Storage goes in an M.2 2280 slot, and the base model ships with a 128 GB PCIe 4.0 SSD. Two more M.2 slots, an E-key and a B-key, take wireless or cellular cards.

The case measures 209 x 78 x 96 mm and weighs 3.5 kg, much of it in the metal body that acts as a heatsink. There is no fan, which keeps out dust and removes a common point of failure in factories.

## Software and price

The HN500 supports Nvidia's CUDA, TensorRT and the JetPack SDK, the standard toolset for Jetson devices. Prices start at 2,332 dollars for the 8 GB model with a 128 GB SSD. The 16 GB model costs 666 dollars more, about 2,998 dollars in total.

The higher-end HN800 uses the larger Jetson AGX Orin module with up to 64 GB of memory. The HN500 offers a lower entry point for projects that need fewer cameras and less AI power.

See the [OnLogic HN500 store page](https://www.onlogic.com/store/hn500/). Also reported by [FanlessTech](https://www.fanlesstech.com/2026/12/nvidia-powerhouses-for-edge.html).

Source: [Notebookcheck](https://www.notebookcheck.net/Onlogic-introduces-Nvidia-Jetson-equipped-fanless-mini-PC-with-up-to-157-TOPS-of-compute-for-edge-AI.1469620.0.html), 7 December 2026
