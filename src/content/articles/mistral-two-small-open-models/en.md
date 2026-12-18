---
title: "Mistral releases Nano and Flash 5 open-weight models to take on Chinese rivals"
description: "Mistral Nano runs on a single Nvidia H100, while the 422-billion-parameter Flash 5 targets finance, agentic engineering and cyber defence."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rows of supercomputer racks at a NASA facility"
coverCredit: "Photo: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-news, ai, open-models]
date: 2026-12-18 07:43
image: /articles/mistral-two-small-open-models/share.jpg
---

French AI company Mistral has released two new open-weight models, Mistral Nano and Mistral Flash 5, in a direct challenge to the Chinese developers that currently lead in open models. TechCrunch reported the launch on 17 December 2026. The models were pre-trained from scratch together with Nvidia and are meant to be cheaper to run than the largest systems on the market.

## Two sizes for different jobs

Mistral Nano is the smaller of the two. According to TechCrunch, it is about a tenth the size of standard frontier models and runs on a single Nvidia H100 GPU. Mistral aims it at high-volume, token-heavy work such as document analysis, where cost per request matters more than peak capability.

Mistral Flash 5 has 422 billion parameters. It needs eight H100s, four H200s, or two B200 or B300 GPUs. Mistral positions it for finance, agentic software engineering and cyber defence. It sits alongside the company's flagship, Mistral Flash 4, which launched about four months ago.

Both models use what Mistral describes as a new architecture with particular attention to the attention mechanism, designed to handle long, multi-step agentic sequences.

## How they compare

The benchmark claims come from Mistral and outside rankings cited by TechCrunch, and have not been independently checked. Mistral says Nano is on par with Anthropic's Claude Haiku 5.5 and beats Thinking Machines' Inkling 2 Small "by a good margin with six times fewer parameters."

According to Artificial Analysis, Flash 5 scores above Amazon's Ergo on its intelligence index. It is roughly level with DeepSeek's V4.1 Flash but not yet as capable as Moonshot's Kimi K3.1, a model about seven times larger.

That comparison set shows the target. Chinese labs such as DeepSeek and Moonshot have set the pace for openly released models, and Mistral is trying to offer European companies and developers a competitive option of similar or smaller size.

## Safety claims

Pierre Stock, Mistral's VP of Science, told TechCrunch: "We found internally that our model refuses to do malicious actions way more than all the open-source competitors." Mistral has not published independent data for that claim in the report.

## Money and infrastructure

Earlier the same week, Mistral announced 229 million euros (about 250 million dollars) in debt financing to expand its data centres in France. TechCrunch's report does not give license terms, pricing or details on where the models can be downloaded or accessed through an API.

## Why it matters for your business

- A capable model that fits on one H100 makes self-hosting realistic for mid-sized companies that want to keep documents on their own hardware.
- Flash 5 needs a multi-GPU server, but it still sits below the hardware needs of the largest open models. Teams evaluating Chinese open models for agentic coding or analysis now have a European alternative to test.
- For EU companies with data sovereignty or supplier risk concerns, a French vendor with French data centres can simplify procurement and compliance.
- Check license terms and run your own benchmarks before switching, since the published comparisons come from the vendor and selected rankings.

Source: [TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)
