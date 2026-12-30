---
title: "Linux graphics card test: RTX 5090 leads, AMD closes in on ray tracing, Intel still trails"
description: "Phoronix compared 11 cards from NVIDIA, AMD and Intel with current drivers in games, computing and AI. Better AMD and Intel drivers were the news of 2026."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gaming PC with lit components behind a glass side panel"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-news, linux, hardware]
date: 2026-12-30 07:17
image: /articles/linux-gpu-comparison-end-of-2026/share.jpg
---

Phoronix published its year-end comparison of graphics cards on Linux on December 29, 2026. It tested 11 current models from NVIDIA, AMD and Intel in games, graphics tests, computing tasks and local AI. NVIDIA's GeForce RTX 5090 was the fastest in the charts we checked and in the overall average, while AMD and Intel drivers improved during the year.

## What was tested

- **NVIDIA:** GeForce RTX 5060 Ti, RTX 5070, RTX 5080 and RTX 5090
- **AMD:** Radeon RX 9060 XT, RX 9070, RX 9070 GRE and RX 9070 XT
- **Intel:** Arc B570, Arc B580 and Arc Pro B70

The operating system was CachyOS with the Linux 7.3 kernel. The AMD and Intel cards used the open source Mesa 26.3.3 drivers. The NVIDIA cards ran on the company's own 620.85.02 driver.

The article shows its detailed results as charts, so we describe the order and the author's remarks here and do not quote frame rates.

## NVIDIA is alone at the top

The RTX 5090 won the 4K tests in Cyberpunk 2077 at every quality setting shown. It was also first in HITMAN 3, DiRT Rally 2.0, 3DMark and the OpenCL computing tests. In ray tracing, which calculates realistic light and reflections, the author wrote that the RTX 5080 and RTX 5090 are still largely in a class of their own.

The result is not a surprise. The RTX 5090 is NVIDIA's top consumer card, and the author says the results were mostly in line with expectations.

## AMD has made progress

The open source AMD driver for the Vulkan graphics interface is called RADV. Its ray tracing was improved throughout 2026. In the GravityMark test, the Radeon RX 9000 cards kept up with NVIDIA better than in some of the site's earlier comparisons.

## Intel gains, but has two weak points

Intel's Arc cards also did better than before in 3DMark. Phoronix credits the new Jay shader compiler, the part of the driver that translates graphics code for the chip.

Two problems remain:

- **Ray tracing.** According to the author, Intel's cards "still have a ways to go for ray-tracing competitiveness" on Linux.
- **Waiting time in AI.** When running language models locally, the Intel cards took very long to produce the first word of an answer. The article calls Intel "the notable laggard when it came to latency." The amount of text generated per second was competitive between the makers.

## What it means for you

The fastest card is seldom the most sensible purchase. DiRT Rally 2.0, for example, remains easily playable on most modern cards, the article says.

- If you play on Linux and want open source drivers, the Radeon RX 9000 series is a reasonable first choice to look at, also for moderate ray tracing.
- If ray tracing at 4K or maximum computing speed matters most, NVIDIA leads, but you depend on its own driver.
- An Intel card can suit simple gaming needs. Think twice if you want it for a local AI chat.
- Use a recent distribution. This test ran on Linux 7.3 and Mesa 26.3, and an older system may lack the improvements described here.

Before you buy, look up the charts for the exact games and programs you use, and compare them with local prices and the power supply in your computer.

Source: [Phoronix](https://www.phoronix.com/review/linux-graphics-eoy2026)
