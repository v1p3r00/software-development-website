---
title: "NVIDIA's 88-core Vera CPU tops EPYC and Xeon in first benchmarks"
description: "Early results show about 63% over Grace."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, chips, servers]
date: 2026-05-26 18:45
---

The first independent benchmarks of Nvidia's Vera server processor show it beating both AMD's EPYC and Intel's Xeon in overall performance. Wccftech reported on 26 May 2026 on the results, which come from the Linux benchmarking site Phoronix. Vera is an Arm-based CPU with 88 custom Olympus cores, designed for agentic AI and inference workloads.

## The results

Phoronix ran a broad set of tests and compared the geometric mean of all results. On that measure, Vera was 63 percent faster than its predecessor, Nvidia's 72-core Grace CPU. It was 10 percent faster than AMD's EPYC 9575F, a 64-core Zen 5 chip that runs at up to 5 GHz. Against Intel's Xeon 6980P, a 128-core Granite Rapids processor, Vera came out 55 percent ahead.

Phoronix called Vera the "most performant ARM Linux server processor" it has tested. That is a strong result for an Arm design competing with the latest x86 server chips on general workloads, not only on tasks tuned for Nvidia's own platforms.

## The caveats

The results come with limits. The Vera unit Phoronix tested was early pre-production hardware, so final systems may perform differently. Phoronix was also not allowed to run or publish performance-per-watt tests, which means one of Nvidia's central claims about the chip has not been independently checked.

Nvidia says Vera delivers 50 percent better performance, twice the performance per watt and four times the density per rack compared with traditional x86 CPUs. The first two claims cover areas where Phoronix could only verify raw speed.

## Why Nvidia builds CPUs

Nvidia is best known for its GPUs, but its data centre platforms pair them with its own Arm CPUs. Grace was the first of these, and Vera succeeds it as the CPU in Nvidia's next-generation AI systems. In AI clusters, the CPU handles data preparation, orchestration and other tasks around the GPU, and agent-based AI workloads put more weight on these general-purpose parts.

A CPU that also performs well on its own gives Nvidia a stronger position in data centres, where AMD and Intel have long dominated the server CPU market. Whether Vera will be sold separately in large numbers or mainly as part of Nvidia's complete systems remains to be seen. Full results are in the Phoronix review.

Source: [Wccftech](https://wccftech.com/nvidia-vera-cpu-outperforms-amd-epyc-intel-xeon-in-debut-benchmarks/), 26 May 2026
