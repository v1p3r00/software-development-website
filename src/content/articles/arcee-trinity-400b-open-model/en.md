---
title: "Arcee AI releases Trinity, a 400B open source model"
description: "The 30-person startup trained it from scratch."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, ai, open-source]
date: 2026-01-28 20:15
---

Arcee AI, a startup with about 30 employees, has released Trinity Large, an open-weight language model with 400 billion parameters that it trained from scratch. TechCrunch reported on 28 January 2026 that Arcee says the model is comparable to Meta's Llama 4 Maverick 400B and Z.ai's GLM-4.5. Trinity is released under the Apache licence, which allows commercial use.

## Built on a small budget

Arcee trained three models in six months for a total of 20 million dollars: Trinity Nano with 6 billion parameters, Trinity Mini with 26 billion, and Trinity Large. The training ran on 2,048 Nvidia Blackwell B300 GPUs. The company has raised about 50 million dollars in total. Arcee is led by chief executive Mark McQuade and chief technology officer Lucas Atkins.

That budget is small compared with the large AI labs, which spend billions of dollars a year on computing. Arcee's pitch is that a focused team can still build a frontier-scale open model that companies can run and modify themselves.

## Three versions

Trinity Large comes in three variants. Trinity Large Preview is an instruct model with light post-training, ready for chatting and following instructions. Trinity Large Base is the base model. TrueBase is a version without any instruction or post-training data, aimed at researchers who want a clean starting point for their own training.

Arcee's comparisons with Llama 4 Maverick and GLM-4.5 used base models with very little post-training, so they compare the models before the fine-tuning that shapes their final behaviour.

## What is missing

Trinity handles only text for now. A vision model is in development, and speech-to-text is on the roadmap. A hosted API for Trinity Large is up to six weeks away. Trinity Mini is already available through an API at 0.045 dollars per million input tokens and 0.15 dollars per million output tokens, with a free tier that is rate-limited.

## Why it matters

Most leading open-weight models now come from China, from labs such as DeepSeek, Alibaba's Qwen team and Z.ai, while Meta has signalled a move away from releasing its largest models openly. Arcee presents Trinity as a US-built alternative under a permissive licence, for companies that want to run a large model on their own infrastructure.

Source: [TechCrunch](https://techcrunch.com/2026/01/28/tiny-startup-arcee-ai-built-a-400b-open-source-llm-from-scratch-to-best-metas-llama/), 28 January 2026
