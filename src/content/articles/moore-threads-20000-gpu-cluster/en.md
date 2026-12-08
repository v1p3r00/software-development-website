---
title: "Moore Threads delivers 20,000 GPUs to a single Chinese AI cluster, its largest cluster delivery yet"
description: "The Chinese GPU maker says all 20,000 MTT S5000 accelerators are racked and powered on. The customer, price and location remain undisclosed."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, hardware, ai, china]
date: 2026-12-08 07:27
---

Chinese graphics chip maker Moore Threads has delivered 20,000 of its MTT S5000 GPUs for a single AI computing cluster, the company said in a filing with the Shanghai Stock Exchange over the weekend. Bloomberg first reported the disclosure on 6 December. Moore Threads called it its largest single-cluster batch delivery to date, and said all the cards are installed and powered on.

The cluster is meant mainly for training large language models, with inference also supported, according to the filing as reported by VLSI Korea and Startup Fortune.

## What the filing says, and what it leaves out

The disclosure, numbered 2026-047 and listed on the STAR Market where Moore Threads trades under the code 688795, confirms delivery and power-on. It does not name the customer, the location or the value of the order.

The end customer bought the accelerators through equipment manufacturers and distributors rather than directly from Moore Threads, and the 20,000 cards cover cumulative orders placed through those channels, Startup Fortune reported. Moore Threads supplied the GPUs while the customer led the construction of the cluster.

The company described installation and power-on as an interim milestone in the customer's project. It also warned that it is uncertain whether further orders will follow. Nothing in the filing says that a training job has actually run on the cluster yet.

## The hardware

The MTT S5000 is built on Moore Threads' fourth-generation MUSA architecture. According to Digital Citizen, each accelerator offers 1,000 TFLOPS of FP8 compute and 80 GB of memory with 1.6 TB/s of bandwidth, and the cards are linked with the company's MTLink interconnect. That adds up to about 1.6 PB of GPU memory across the whole cluster.

VLSI Korea noted that the S5000 comes as an OAM module in air-cooled and liquid-cooled versions and is sold in an eight-card platform. At eight cards per server, 20,000 GPUs would fill about 2,500 servers, by the site's calculation. Moore Threads says its software stack natively supports PyTorch, Megatron-LM, vLLM and SGLang, which could make it easier to move workloads off Nvidia hardware.

On its product page, the company claims model FLOPS utilisation above 60 percent when training Llama 3 70B and 95 percent scaling efficiency from 1,000 to 10,000 cards. None of these figures has been verified independently, and Moore Threads has not published training benchmarks, as VLSI Korea and Startup Fortune both pointed out.

## Context: China's push for big domestic clusters

US export controls block Chinese buyers from Nvidia's most advanced GPUs, and competition among Chinese chip designers has shifted toward showing that their hardware can run very large clusters. Moore Threads previously built 10,000-card class clusters in Beijing, Hangzhou and Wuxi, so the new project roughly doubles its largest single deployment. In July 2024 the company was still pitching its KUAE clusters at up to 10,000 GPUs, and it is reportedly working with JD Cloud on a planned 100,000-GPU cluster.

The company is growing fast. Startup Fortune reported first half 2026 revenue of 1.736 billion yuan, already more than its entire 2025 revenue. According to VLSI Korea, which cited the South China Morning Post, Moore Threads shares rose as much as 9.3 percent on the morning of 7 December.

## Reactions and caveats

Coverage of the filing was cautious about reading too much into a single order. Startup Fortune noted that Nvidia's strengths lie in NVLink, networking and the CUDA software ecosystem, and that large domestic clusters often lose efficiency to interconnect bottlenecks and immature drivers. It also argued that one unnamed customer, no price and no benchmark make a thin basis for conclusions about US export policy.

## Why it matters for your business

For companies outside China, the cluster does not change what hardware they can buy. It does show that a Chinese supplier can ship accelerators at a scale that until recently only Nvidia could, and that frameworks such as PyTorch and vLLM are being ported to non-Nvidia chips. Over time, more competition in AI accelerators could put pressure on prices, but that depends on independent proof of real training performance, which is still missing.

## What comes next

VLSI Korea listed three things to watch: quarterly results showing revenue from this delivery, any naming of the customer or a follow-on order, and training results or independent benchmarks that would back up the company's performance claims.

Source: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-06/china-s-moore-threads-delivers-20-000-gpus-for-ai-cluster), [Startup Fortune](https://startupfortune.com/moore-threads-says-it-delivered-20000-gpus-for-one-chinese-ai-cluster/), [VLSI Korea](https://www.vlsi.kr/en/moore-threads-s5000-20000-flash-en/), [Digital Citizen](https://www.digitalcitizen.life/chinas-moore-threads-deploys-20000-mtt-s5000-gpus-in-its-largest-ai-computing-cluster-to-date/)
