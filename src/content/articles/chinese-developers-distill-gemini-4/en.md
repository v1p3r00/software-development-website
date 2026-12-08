---
title: "Chinese AI developers turn to Gemini 4 for distillation"
description: "They are reportedly trying to distill Gemini 4 after Anthropic and OpenAI locked their models down."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-news, ai-models]
date: 2026-12-10 14:00
---

Chinese AI developers are increasingly trying to copy the capabilities of Google's Gemini 4 models through a technique called distillation, after Anthropic and OpenAI tightened their defences, The Information reported. The Decoder summarised the report on 5 December. According to the report, the efforts have produced little so far.

## What distillation is

Distillation means training one model on the outputs of another. A developer sends large numbers of prompts to a strong model, collects its answers and, ideally, its step-by-step reasoning, and uses them to train its own model. Done at scale, it can be a shortcut to capabilities that cost the original developer billions to build. Most AI companies forbid it in their terms of use.

## The shift to Google

According to The Information, the targets are Gemini 4 Carbon and Gemini 4 Neon. Employees at Chinese AI companies said their attempts to distill Gemini have yielded little. Two people familiar with Google's internal discussions said Google DeepMind recently spotted unusual access patterns, is blocking suspicious accounts and is preparing more safeguards. A Google spokesperson said DeepMind actively watches for distillation attempts and will block even enterprise accounts when it finds evidence of such activity.

## Why Anthropic and OpenAI are harder targets

Anthropic has reportedly cut the extraction of Claude's internal reasoning by 90 to 99% and banned tens of thousands of accounts. OpenAI has tightened protections in its GPT-6.2 models. In internal automated tests, prompts that used to extract protected reasoning 54% of the time on an earlier GPT-6 model worked only 0.2% of the time on GPT-6.2. OpenAI says it bans thousands to tens of thousands of accounts tied to coordinated campaigns every week.

Google has seen such campaigns before. In September its Threat Intelligence Group said some coordinated campaigns against Gemini each involved more than 100 million prompts, using proxy networks, stolen credentials and fake accounts.

## Why it matters

Distillation is one way Chinese labs have kept up with US models despite limits on access to advanced chips. DeepSeek researchers have estimated that without distillation the gap to leading US models could grow to nine months, up from three to six. As US labs lock their models down and Washington tightens chip and data-centre controls, that gap may widen, which is why the contest over distillation is becoming a front in the wider US-China AI race.

Source: [The Decoder](https://the-decoder.com/chinese-ai-developers-target-googles-gemini-4-for-distillation-after-anthropic-and-openai-lock-down-their-models/), 5 December 2026
