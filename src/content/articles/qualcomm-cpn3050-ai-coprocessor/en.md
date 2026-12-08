---
title: "Qualcomm's AI coprocessor for phones hits thermal limits in its own simulation"
description: "The CPN3050 pairs AI hardware with co-packaged DRAM, but a phone reached its skin temperature limit in under 90 seconds."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Silicon wafer with rainbow reflections"
coverCredit: "Photo: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-news, hardware, chips, mobile]
date: 2026-12-05 21:15
---

Qualcomm is working on an AI coprocessor for phones that brings its own fast memory, according to documents seen by Notebookcheck. The chip, the CPN3050, codenamed "Firewheel," has not been announced. Notebookcheck's Giang Bùi reported on it on 5 December 2026, based on information from an anonymous tipster, and the same material shows the chip reaching its thermal limit quickly in Qualcomm's own simulation.

## A separate chip for language models

The CPN3050 pairs Qualcomm's Hexagon AI hardware with custom DRAM in the same package. The idea is to run large language models without competing with the rest of the phone for bandwidth to the main memory. Qualcomm describes the design as offering "HBM-class internal bandwidth," a reference to the high-bandwidth memory used in data centre accelerators. No bandwidth figure is given. Notebookcheck notes that "HBM-class" usually means several hundred gigabytes per second, far above the 84.8 GB/s that the Snapdragon 8 Elite Extreme Gen 6 reaches with LPDDR5X.

The power rails listed for the memory do not match LPDDR5X, which suggests custom DRAM. The pin layout of the 10.6 by 8.8 by 1.0 mm package suggests the memory is stacked on top of the logic, though that is Notebookcheck's reading. Inside are a Hexagon DSP, vector extensions, a tensor accelerator, three memory controllers and a small Arm-based CPU cluster.

The coprocessor links to the main Snapdragon over PCIe Gen 4 with up to four lanes. Reference designs use one lane, about 2 GB/s in each direction, so the model has to live in the coprocessor's own memory.

## The thermal problem

The chip is designed to sustain 8 watts, with its own PMCP3050 power chip. In Qualcomm's simulation of an SM8975 reference phone at a constant 8 W, the surface temperature limit is reached and throttling starts after 86 seconds. With a more realistic language model workload, 8 W while processing the prompt and 3.6 W while generating text, throttling starts after 227 seconds.

These are pre-silicon projections, and final chips may behave differently. Still, they show the limit that any phone faces: a thin device without a fan can only shed so much heat, however fast the silicon is.

## What comes next

No phones are named. Notebookcheck expects an announcement in early 2027. If the chip ships, phone makers will have to decide whether the gain in on-device AI speed justifies a second chip, extra memory and the heat that comes with them.

Source: [Notebookcheck](https://www.notebookcheck.net/Exclusive-Qualcomm-s-Firewheel-AI-coprocessor-brings-its-own-HBM-class-memory-to-phones.1469164.0.html), 5 December 2026
