---
title: "Alibaba's open Qwen4-35B-A3B tops Hugging Face's trending list"
description: "The Apache 2.0 model has about 35 billion parameters, with 3.8 billion active per token."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-news, ai-models]
date: 2026-12-16 08:00
---

Alibaba's Qwen team released Qwen4-35B-A3B on 4 December, and the open model quickly climbed to the top of Hugging Face's trending list. It is published under the Apache 2.0 licence, which allows commercial use, and it is the next generation after the Qwen3.8-Flash-Next preview.

## Small active size, long context

The model has about 35 billion main parameters, but only about 3.8 billion are active for each token. It is a mixture-of-experts design with 256 experts, of which 8 plus one shared expert work on each token. On top of that it has about 20.5 billion parameters in a new per-layer n-gram embedding table, for roughly 56 billion in total.

The text decoder mixes two kinds of layers. Three Gated DeltaNet layers, a cheaper form of attention, are followed by one layer of Qwen Sparse Attention, and this pattern repeats ten times. That helps the model handle a native context of one million tokens. It accepts text, images and video as input and writes text. Users can choose between reasoning levels from "off" to "xhigh."

## Fast on one GPU

According to Hugging Face, the model runs at about 330 tokens per second for a single request on one Nvidia H200 GPU with vLLM, and about 2,660 tokens per second across 64 parallel requests. Quantised GGUF versions work in llama.cpp, where a built-in draft model gave about 22 percent faster generation on an Apple M5 chip. The model had support from day one in transformers, llama.cpp, vLLM, SGLang and MLX, and is offered on AWS, Google Cloud and Dell's on-premises hub.

## How good it is

The Qwen team says it is comparable to the much larger Qwen3.8-Flash-Next and better on some tasks. The benchmark scores were published only as a chart. The blog also shows a small reinforcement learning experiment on security alert triage, where a fine-tuned adapter raised the pass rate on 12 held-out tasks from 4 to 6.

## Popularity

Within days the main model page showed about 103,000 downloads and nearly 6,000 likes, and the GGUF repository passed 1.1 million downloads. Small mixture-of-experts models like this are popular with developers because they can run on a single GPU or a powerful laptop while matching much larger models on many tasks.

Source: [Hugging Face](https://huggingface.co/blog/qwen4), 3 December 2026
