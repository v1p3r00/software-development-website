---
title: "Anthropic shares its pretraining loss curve in reply to OpenAI"
description: "Jared Kaplan argues loss is a useful but limited way to pace frontier AI."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Supercomputer cabinets in a computing centre"
coverCredit: "Photo: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [ai-news, ai-safety]
date: 2026-12-13 22:00
---

Anthropic has published its pretraining loss curve, the measure of how well a model predicts text during its first and largest training stage. Jared Kaplan, Anthropic's co-founder and chief science officer, shared the chart in a research post on 4 December, in reply to a proposal from OpenAI. He argues that loss is useful, but too limited to serve as the only basis for limits on frontier AI.

## OpenAI's proposal

The post responds to Jakub Pachocki, OpenAI's chief scientist. He had published OpenAI's own pretraining loss trend going back to GPT-3.5 and proposed that AI labs agree on "common limits" based on loss, to pace how fast the frontier moves. Kaplan welcomes the openness and plots Anthropic's curve next to OpenAI's. Because each lab uses its own code and data, the two scales cannot be compared directly.

## Why loss is not enough

Kaplan agrees that loss is a much better measure than total training compute, because better algorithms have driven most of the recent progress. He notes that most Claude models of 2026 were trained with less than 10^26 operations. But he lists three problems with loss:

- It misses much of what makes a model capable, especially gains from reinforcement learning after pretraining.
- It can be gamed, for example with different training schedules or extra objectives.
- A cap on loss would push labs toward reinforcement learning, which may be the riskier path for alignment.

The examples are striking. GPT-4o and o1 have almost the same loss, about 0.904, yet on Anthropic's internal capability index o1 scores 142.5 and GPT-4o 127. GPT-4.5 has a lower loss, about 0.876, but scores only 137. Claude 3.5, 3.6 and 3.7 Sonnet share nearly the same loss but score 130, 133 and 140.

## What Anthropic suggests instead

Kaplan proposes looking at several measures together: overall capability indexes, tests of whether models can evade monitoring, and how much AI speeds up AI research itself. He also notes that the labs' best public models are within about 10 index points of each other, and that METR estimates OpenAI's loss has fallen roughly 4 to 10 times faster since early 2026.

## Why it matters

It is rare for frontier labs to share training data of this kind. The exchange shows that both companies are discussing how to set shared limits, but they do not yet agree on what to measure.

Source: [Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier), 4 December 2026
