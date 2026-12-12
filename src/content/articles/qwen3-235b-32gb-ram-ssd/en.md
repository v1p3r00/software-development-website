---
title: "Researcher runs Alibaba's 235B-parameter Qwen3 model on a 32 GB RAM PC with no GPU by streaming experts from an NVMe SSD"
description: "An arXiv paper shows Qwen3-235B-A22B running CPU-only on a 32 GB Windows PC at up to 0.38 tokens per second by streaming mixture-of-experts weights from a consumer SSD."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe solid-state drive"
coverCredit: "Photo: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-news, ai, qwen, alibaba]
date: 2026-12-12 07:22
image: /articles/qwen3-235b-32gb-ram-ssd/share.jpg
---

An independent researcher has shown that Alibaba's Qwen3-235B-A22B, a 235-billion-parameter large language model, can run on an ordinary desktop PC with 32 GB of RAM and no GPU acceleration, by streaming most of the model from an NVMe SSD. Shriniwas Ramesh Suram describes the setup in a paper on arXiv titled "Capacity-Law Serving of a 235B Mixture-of-Experts Model on 32 GB Host Memory: Routing Traces and Union Demand on a Consumer SSD." Wccftech reported on the work on Friday, 11 December.

The result is a proof of concept rather than a practical way to chat with a frontier-sized model. At its best, the setup produced 0.38 tokens per second.

## The hardware and the problem

According to Wccftech, the test machine was a Windows 11 PC with an Intel Core i9-12900 processor, 32 GB of system memory and an NVMe SSD. It also had an Nvidia GeForce RTX 3070 graphics card with 8 GB of memory, but that card stayed idle. The paper says inference ran CPU-only with llama.cpp under WSL2.

Qwen3-235B-A22B is a mixture-of-experts (MoE) model. It has 235 billion parameters in total but activates only about 22 billion of them for each token, by routing each token to a small set of specialized "expert" sub-networks. Even compressed to 4-bit precision in the GGUF format, the checkpoint is about 133 GB, roughly four times the PC's memory.

The naive approach fails. As the paper puts it: "Full CPU mmap dies allocating a 105 GB CPU_REPACK buffer."

## Streaming experts from the SSD

Suram's approach keeps frequently needed data in RAM and pulls expert weights from the SSD on demand, using a fixed number of expert cache slots. With an 8-slot cache the model generated 0.29 tokens per second, and with 12 slots it reached 0.38 tokens per second. Peak memory use of the process was 16.70 GiB, within the 21 GiB of RAM available to WSL.

The SSD sustained random direct reads of about 2.34 to 2.37 GB per second. The bottleneck is that the experts a model needs keep changing as it generates text. The paper measured that over a four-token window the model touched an average of 18.98 unique experts, more than a 16-slot cache could hold. That makes it hard to predict which weights to preload, and SSD bandwidth is far below that of RAM or VRAM.

Wccftech estimated that at this speed a 500-word answer would take roughly half an hour, before counting the time to process the prompt. For comparison, the outlet noted that Microsoft has shown the same Qwen3 model running at about 18.5 tokens per second across several interconnected Windows PCs. The code is published on GitHub alongside the paper.

## Why it matters for your business

Few teams will want to wait 30 minutes for an answer, and the paper itself is mostly a measurement study of how MoE routing behaves when memory is scarce. Its value is in the numbers. It shows that memory capacity, not raw compute, is what stops large MoE models from running on cheap hardware, and that SSD streaming can make them run at all.

For companies weighing local AI for privacy or cost reasons, the practical takeaway is to pick model size to match hardware. Smaller MoE models with a few billion active parameters run at usable speeds on workstations, while models in the 200-billion-parameter class still need large amounts of RAM, GPU memory or several machines. Work like this also feeds into inference engines such as llama.cpp, so smarter expert caching on consumer hardware may improve over time.

Source: [arXiv](https://arxiv.org/abs/2612.15529), [Wccftech](https://wccftech.com/researcher-runs-alibabas-massive-235b-ai-model-on-a-pc-with-just-32-gb-of-ram-and-no-gpu-acceleration-using-an-ordinary-ssd/)
