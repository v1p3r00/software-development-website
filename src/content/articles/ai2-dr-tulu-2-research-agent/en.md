---
title: "Ai2 releases DR Tulu 2, a small open deep research agent"
description: "The 4-billion-parameter agent comes with DR-Anything, a way to train such agents without paid search APIs."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-21 14:00
---

The Allen Institute for AI (Ai2) has released DR Tulu 2, an open AI agent for deep research. It answers research questions by repeatedly searching the web, reading pages and pulling the results together into an answer. The model, DR-Tulu2-4B, has 4 billion parameters and is built on Qwen3.5-4B. Ai2 released it together with DR-Anything, a framework for training such agents.

Unlike many small models, DR Tulu 2 was not trained by copying a larger teacher model. Ai2 trained it directly with reinforcement learning, in three environments in this order: general web, science and finance. The agent has two tools. A search tool returns snippets from the top ten results, and a web terminal tool lets it read full pages with commands such as grep and head. It was trained with a context window of 128,000 tokens and up to 150 tool calls per attempt.

Ai2 reports the best results among open deep research agents on 9 of 10 benchmarks. Its average over the ten benchmarks is 49.3, up from 30.8 for the base model and 9.7 points above Tongyi DeepResearch. Search matters a lot: across nine benchmarks, the model scores 48.8 with search and 7.9 without it. Training in a simulated web cost 17.52 dollars in search fees, compared with 4,548 dollars on the live web.

The weights are on Hugging Face as allenai/DR-Tulu2-4B, with the data, code on GitHub and a technical report.

Source: [Hugging Face](https://huggingface.co/blog/allenai/dr-tulu2), 1 December 2026
