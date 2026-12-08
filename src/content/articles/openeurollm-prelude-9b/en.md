---
title: "Europe's OpenEuroLLM releases Prelude 9B, its first open model"
description: "The text-only base model was trained on about 10 trillion tokens in 35 languages."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rows of supercomputer racks at a NASA facility"
coverCredit: "Photo: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [ai-news, ai-models]
date: 2026-12-17 18:00
---

OpenEuroLLM, the EU-funded project to build open European language models, has released Prelude 9B, its first official model. It is a text-only base model with about 9 billion parameters, trained on roughly 10 trillion tokens in 35 languages, and it is published under the Apache 2.0 licence.

## How it was built

Prelude 9B was trained on the Leonardo supercomputer at CINECA in Italy, using 1,024 GPUs. Its design closely follows Alibaba's Qwen 3: a dense decoder-only model with 36 layers. The team trained its own tokenizer for European languages, with a vocabulary of 256,000 tokens, and also offers a 128,000-token variant. Training ran with a context of 4,000 tokens, which was later extended to 256,000.

The training data came from public collections including DCLM, Nemotron-CC, FinePDFs, HPLT 3.0, Starcoder, MegaMath and FineMath. About 80 percent of the mix is English, maths and code, and 20 percent is other languages. The knowledge cutoff is the end of 2025.

## Fully open

The licence covers more than the weights. OpenEuroLLM released the base model, checkpoints from before and after the final training phase, intermediate checkpoints, training configuration and code, training logs and evaluation results. Data from the earlier phase is available now. Data from the final phase is still being packed and is promised soon. The model works with common tools such as Hugging Face transformers, vLLM and SGLang.

## How good it is

The announcement gives no headline scores. It says multilingual results on tests such as Belebele, Global MMLU and xHellaSwag are "consistently among the strongest of the open models evaluated," and that English results are broadly competitive with other fully open models of similar size. Detailed evaluations were done for German, Norwegian and Finnish.

## Limits

Prelude 9B is a base model, not a chat assistant. It has no safety tuning, does not refuse harmful requests, cannot hold a conversation and has no tool use. It works best in languages with a lot of training data. The team calls it a research foundation for fine-tuning and promises an instruction-tuned version in the next few weeks.

OpenEuroLLM is co-funded by the EU's Digital Europe Programme. The project aims to cover the official EU languages, including Hungarian and Slovak.

Source: [OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement), 3 December 2026
