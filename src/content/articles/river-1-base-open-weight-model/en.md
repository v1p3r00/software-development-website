---
title: "River AI releases River-1-Base, an open-weight model with 2.66 trillion parameters"
description: "A team of four says it built the model in about 60 days. Commercial use is allowed, but it is a raw base model and not a chatbot."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, open-source]
date: 2027-01-01 07:32
image: /articles/river-1-base-open-weight-model/share.jpg
---

River AI released River-1-Base on December 31, 2026. The language model has 2.66 trillion parameters, the adjustable values that store what a model has learned, and anyone can download its weights from Hugging Face. The company says a team of four built it in about 60 days.

All performance figures below come from River AI's own report. We found no independent tests yet.

## Large, but only a small part works at a time

River-1-Base is a mixture of experts. The model is divided into many specialized parts, and only a few of them are used for each piece of text. Of the 2.66 trillion parameters, 52.8 billion are active per token, or about one in fifty. This keeps the computing cost of each answer far below what the total size suggests.

It can handle up to 1 million tokens of input at once, which is enough for several long books or a large code project.

## What the training took

River AI gives these figures:

- 2,304 NVIDIA GB300 GPUs
- 15.42 trillion tokens of training text
- about 1.38 million GPU hours
- an estimated cost of $6 million to $7.5 million, depending on the hourly rate

The estimate covers computing time. It should not be read as the full cost of developing the model, because salaries, earlier experiments and data are separate matters.

The report also describes practical problems. The team's checks caught two hardware errors in which a single bit had flipped, over 544,577 training steps.

## Results and weak points

River AI compares its model with DeepSeek-V4-Pro-Base, which was trained on 33 trillion tokens, more than twice as many. According to the company:

- on a SWE-bench Verified programming test, River reached 59.91% and DeepSeek 44.40%
- on the MATH test, 82.18% against 71.24%
- on GPQA Diamond, a set of difficult science questions, 57.07% against 51.52%

The authors also built a private test from code and research papers published in December 2026, so that no model could have seen the material during training. River had the lowest error on most parts of it. Kimi K3.1 Pro did better on some, including a set of small programming languages.

The report names weaknesses too. River-1-Base trails DeepSeek on the trivia tests SimpleQA and TriviaQA, and it is weaker at recalling web content in several languages. About a quarter of the units in the first twenty layers remain inactive.

## What the license allows

The River Open Model License permits commercial use, research, further training and redistribution. There is one visible condition: models derived from it must carry "River" in their name. Open weight means that the finished model is available. It does not automatically mean that the training data is public as well.

## What comes next

This is a base model. It continues text, but it has not been trained to follow instructions or hold a conversation. River AI sells that next step through its API, where customers can adapt the model on its cloud or on their own cluster.

## Why it matters for your business

- **This is not a ready-made assistant.** If you need a chatbot or an email helper, choose a model already trained for instructions.
- **Count the hardware.** A model of this size does not fit on an office computer or a single server with one graphics card. For most small companies a hosted service is the realistic route.
- **Check the name rule.** If you build a product on it, the "River" requirement affects your branding. Read the license before you start.
- **Check your language.** The authors themselves admit weaker multilingual recall, so test it with your own Hungarian, Slovak or other texts before deciding.

Source: [River AI](https://river.ai/river-1-base)
