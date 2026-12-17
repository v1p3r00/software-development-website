---
title: "Hygon unveils DCU-4G AI accelerator with 290 billion transistors"
description: "China's Hygon claims its new DCU-4G reaches up to 70% of Nvidia GB300 performance. Nvidia still leads by 6.49 times in FP4 performance per watt."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Silicon wafer with rainbow reflections"
coverCredit: "Photo: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-news, hardware, chips]
date: 2026-12-17 07:33
image: /articles/hygon-dcu-4g-ai-accelerator/share.jpg
---

Chinese chipmaker Hygon has unveiled the DCU-4G, a new AI accelerator with 290 billion transistors. The company presented the chip at its HAIC 2026 conference in Beijing on 15 December, together with supernode systems built around it. Hygon claims the DCU-4G reaches up to 70% of the performance of Nvidia's GB300, Tom's Hardware reports. That performance comes at a cost: by Tom's Hardware's comparison, Nvidia keeps a 6.49 times lead in performance per watt in FP4 operations.

## A big chip with a power problem

With 290 billion transistors, the DCU-4G is larger than Nvidia's Blackwell Ultra GB300 GPU, which has 208 billion across its two dies. More transistors have not turned into more speed. Hygon's own figure puts the chip at up to 70% of the GB300, and the efficiency gap in FP4, the low-precision number format used for fast AI inference, is much wider than the raw performance gap.

For Chinese data centers this trade-off is familiar. With access to the most advanced manufacturing limited by US export controls, Chinese vendors often accept lower efficiency to reach usable performance. Hygon has not said who makes the DCU-4G or whether it is produced in China or abroad.

Hygon's DCUs, or deep computing units, are accelerators designed for AI and deep learning workloads. The company is also known for its x86-compatible server CPUs and launched an embedded CPU line for industrial automation in July.

## Supernodes and supply chain

Ahead of the launch, TrendForce reported, citing the South China Morning Post and Cailian Press, that Hygon would show complete supernode clusters built on the DCU-4G. According to those reports, the supernodes are meant to match "international flagship" systems in overall performance. Clustering many chips is the main way Chinese vendors try to close the gap with Nvidia under US export controls.

Analysts have questioned how tighter US export rules could hit Hygon's foundry supply. On 25 November the company told investors that its supply chain was stable and that next-generation CPU and DCU development was on schedule.

Chinese manufacturing capacity is tight. TrendForce notes that SMIC's capacity utilization reached 97.3% in the third quarter, and its co-CEO Zhao Haijun has warned that wafer supply could stay tight into 2027. Other Chinese chipmakers are also moving: Moore Threads plans new GPUs by year-end, Alibaba's T-Head targets mass production of the Zhenwu V900 in the first quarter of 2027, and Biren has delivered its BR20X to customers for testing.

## Why it matters for your business

- Chinese cloud providers are building AI capacity on domestic chips. If you use AI services hosted in China, expect higher energy costs per task than on Nvidia-based clusters.
- Performance-per-watt figures matter more than peak numbers for total cost. A 6.49 times efficiency gap means much larger power and cooling budgets for the same work.
- Export controls are pushing China toward its own hardware stack. Software that must run in both markets may need to support more than one accelerator platform.

Source: [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/hygon-unveils-290-billion-transistor-ai-accelerator-claims-up-to-70-percent-of-the-performance-of-gb300-at-the-cost-of-efficiency-nvidia-retains-6-49x-performance-per-watt-lead-in-fp4-operations), [TrendForce](https://www.trendforce.com/news/2026/12/10/news-hygon-reportedly-readies-dcu-4g-gpu-supernodes-for-december-performance-said-to-match-global-flagships/)
