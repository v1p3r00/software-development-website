---
title: "Multiverse Computing releases free compressed HyperNova 60B"
description: "The Spanish startup published it on Hugging Face."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rows of supercomputer racks at a NASA facility"
coverCredit: "Photo: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-news, ai, open-source]
date: 2026-02-25 02:15
---

Multiverse Computing, a Spanish AI startup, has released a new version of its compressed language model, HyperNova 60B 2602, for free on Hugging Face. TechCrunch reported the release on 24 February 2026. The model is a compressed version of OpenAI's open-weight gpt-oss-120b, about half its size.

## How it was made

Multiverse built HyperNova with CompactifAI, its compression technology, which TechCrunch describes as "inspired by quantum computing." The method restructures a model's weights so that it needs less memory while keeping as much of its ability as possible. According to the model card on Hugging Face, HyperNova 60B has about 60 billion parameters, of which 4.8 billion are active at a time in its mixture-of-experts design. The original gpt-oss-120b has 117 billion parameters and 5.1 billion active. HyperNova's weights take up about 32 GB, against 65 GB for the original.

The model is released under the Apache 2.0 licence, which allows commercial use. Like gpt-oss, it lets users set reasoning effort to low, medium or high in the system prompt.

## How close it gets to the original

Multiverse says its models are "smaller, but nearly as potent and accurate." The benchmark table on Hugging Face shows how much is lost. HyperNova scores 62 on the BFCL v4 tool calling test against 64 for gpt-oss-120b, 64 against 66 on LiveCodeBench, 74 against 78 on MMLU-Pro and 76 against 80 on AIME25. On GPQA Diamond both score 69. The largest gaps are in Tau2-bench Telecom (61 against 68) and Terminal Bench (16 against 22).

In exchange, the model is faster. In Multiverse's test on a single Nvidia H200 GPU with 128 concurrent requests, HyperNova produced about 5,359 tokens per second against 3,821 for gpt-oss-120b. TechCrunch noted lower memory use and latency and improved tool calling and agentic coding. Multiverse also claims HyperNova beats Mistral Large 3, a claim TechCrunch did not verify.

## The company

Multiverse, based in San Sebastián, positions itself as able to "deliver sovereign solutions across the AI stack." It announced a $215 million Series B in 2025. Bloomberg has reported that the company is raising about 500 million euros at a valuation above 1.5 billion euros. Multiverse confirmed that talks are ongoing but did not comment on the size or valuation, or on reports of 100 million euros in annual recurring revenue.

## Why it matters

Smaller models cost less to run and fit on fewer GPUs, which matters for companies that want to host models themselves. A free, permissively licensed compressed model lets developers test those savings directly.
Also reported by: [Hugging Face](https://huggingface.co/MultiverseComputingCAI/Hypernova-60B-2602)

Source: [TechCrunch](https://techcrunch.com/2026/02/24/spanish-soonicorn-multiverse-computing-releases-free-compressed-ai-model/), 25 February 2026
