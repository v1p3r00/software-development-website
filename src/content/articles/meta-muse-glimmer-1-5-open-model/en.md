---
title: "Meta releases Muse Glimmer 1.5, a 30B open-weight model that fits on one gaming GPU"
description: "Meta's new Apache 2.0 model scores 31 on the Artificial Analysis Intelligence Index, ahead of Qwen 4 35B-A3B, and runs on 24 GB graphics cards."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, ai, open-models, meta]
date: 2026-12-20 07:44
image: /articles/meta-muse-glimmer-1-5-open-model/share.jpg
---

Meta Superintelligence Labs released Muse Glimmer 1.5 on December 18, 2026, an updated version of its open-weight model that is built to run on a single consumer graphics card. The 30-billion-parameter dense multimodal model is published under the Apache 2.0 license, and according to Wccftech it now scores 31 on the Artificial Analysis Intelligence Index v5.1. That puts it ahead of Alibaba's Qwen 4 35B-A3B, which scores 24, and makes it the highest rated open-weight model in its size class.

https://x.com/AIatMeta/status/2134035004175028414

## What Meta changed

Muse Glimmer 1.5 keeps the same architecture as Muse Glimmer 1.0. It is a dense model, not a mixture-of-experts design, and it accepts image and video input natively. Meta's research blog says the update focuses on stronger agentic and coding ability, fewer tool calls and reasoning tokens, and faster local inference. Reasoning effort can be set from low to xhigh, and compatibility with the scaffolds and harnesses built for 1.0 carries over.

The jump over the first version is large on agent and coding tests. On Meta's numbers, DeepSWE v1.1 rose from 4.4 to 74.1, Terminal-Bench 4.1 from 0.5 to 34.9 and OSWorld v2.1 from 1.9 to 32.1. The predecessor scored 6 on the Artificial Analysis index, Wccftech reports. Meta's own blog lists an index score of 34 for the new model at the highest reasoning setting.

## How it compares with Qwen 4

Meta published a head-to-head table against Qwen 4 35B-A3B and says its model wins on 16 of the 17 benchmarks shown. Examples include Agent's Last Exam (39.7% against 28.9%), DeepSWE v1.1 (74.1% against 63.0%), FrontierCode-AA 2.0 (26.2% against 16.1%), Terminal-Bench 4.1 (34.9% against 21.2%), OSWorld v2.1 (32.1% against 17.2%) and HLE Diamond (24.7% against 11.1%).

The model is also more economical with tokens. Wccftech cites about 66,200 output tokens per task, compared with 205,100 for Qwen 4, a cut of nearly 68%, measured on the previous index version. Artificial Analysis also reports that Muse Glimmer 1.5 beats much larger models such as Xiaomi MiMo-V2.6-Pro and Mistral Large 4 on overall intelligence. Factual knowledge remains a relative weak spot, and DeepSeek V4.1 Flash and Kimi K3.1 Pro still have higher aggregate scores.

## Running it locally

Meta ships full-precision weights on Hugging Face and dev.meta.ai, along with INT4 and NVFP4 quantized versions and DFlash-2 draft models for speculative decoding. The quantized variants fit on 24 GB cards such as the RTX 3090, 4090 and 5090 with a 512,000-token context, or one million tokens if the vision encoder is offloaded to the CPU. Meta puts the accuracy loss from quantization at about 2.0% for INT4 and 1.3% for NVFP4, averaged across 16 benchmarks.

On speed, Meta measured about 258.6 tokens per second on an RTX 5090 with NVFP4 at batch size 1, and about 55.6 tokens per second on an Apple M5 Max. Wccftech cites around 272 tokens per second for the INT4 version with speculative decoding. Meta also released muse-inference, an open-source local inference package, and lists support for llama.cpp, ExecuTorch, vLLM, SGLang and TorchTitan for fine-tuning.

Meta says the model was evaluated under its Superintelligence Scaling Framework and met the release thresholds.

## Why it matters for your business

A permissively licensed model that runs on one workstation GPU lets companies run coding assistants and agents on their own hardware, without sending source code or documents to a cloud API. Apache 2.0 allows commercial use and modification. The lower token use per task also cuts latency and running costs. Benchmarks are a starting point, though, and teams should test the model on their own workloads, especially where factual accuracy matters.

Source: [Wccftech](https://wccftech.com/metas-new-muse-glimmer-1-5-dethrones-alibabas-qwen-4-as-the-most-intelligent-open-weight-ai-model-in-its-class-runs-on-a-single-gaming-gpu/), [Meta AI Research](https://research.meta.ai/blog/muse-glimmer-1-5)
