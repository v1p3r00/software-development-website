---
title: "Google launches Gemini Helium, replacing the five-week-old Hydrogen model at the same price"
description: "Gemini Helium targets high-volume workloads and subagents, costs $1.50/$7.50 per million tokens and matches Hydrogen's top score with 40% fewer output tokens."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Google headquarters in Mountain View, California"
coverCredit: "Photo: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-news, ai, gemini]
date: 2026-12-19 07:42
image: /articles/gemini-helium-replaces-hydrogen/share.jpg
---

Google on December 18, 2026 announced Gemini Helium, a faster and more efficient model meant for "high-volume workloads, parallel subagents, and complex everyday tasks." It replaces Gemini 4 Hydrogen, which Google released only on November 12. With the new model Google also drops the version number from the name as part of a simpler naming scheme, 9to5Google reports.

## Same price, more output per token

Helium costs $1.50 per million input tokens and $7.50 per million output tokens, the same list price as Hydrogen. It has a context window of 1 million tokens. Google's main claim is efficiency: Helium matches Hydrogen's highest intelligence score at its default thinking level while using more than 40% fewer output tokens. Since output tokens are the expensive part of the bill, that can cut the real cost of a task even though the list price has not changed.

Google also adds a new "minimal" thinking level for the fastest responses. It joins the existing low, medium, high and xhigh settings, with high remaining the default.

## Benchmarks

According to figures published with the launch, which mostly come from Google's own or partner tests, Helium beats Hydrogen across the board:

- Artificial Analysis Intelligence Index v5.1: 55, compared with 50 for Hydrogen at xhigh
- Arena Code WebDev: 1,755 against 1,699
- HLE-Diamond: 64.7% against 58.8%
- Agents' Last Exam: 74.3% against 67.3%
- GraphWalks, a long-context test from 256,000 to 1 million tokens: 86.8% against 58.5%
- Zapier AutomationBench v1.5: 52% against 44%

The biggest jump is in long-context reasoning, which matters for agents that work through large codebases or document sets.

## Where it is available

In the Gemini app, Helium is rolling out globally to Google AI Pro and AI Ultra subscribers. Free users get it through automatic model selection. Paying subscribers can also use it in AI Mode in Search and in Google Workspace apps. Developers can access it through the Gemini API, Google AI Studio on free and paid tiers, and the Google Antigravity coding environment. Google has not published a retirement date for Hydrogen in the material covered here.

## A fast release cycle

Hydrogen itself was positioned as the successor to Gemini 3.8 Flash. When it launched in November, VentureBeat noted that Google aimed it at developers building software that writes code, processes documents or runs AI agents through multi-step tasks. It was also priced at double Flash's introductory rate. Replacing it after roughly five weeks shows how quickly Google now ships models in its mid-priced tier, where it competes with OpenAI and Anthropic for agent workloads.

## Why it matters for your business

For teams already on Hydrogen, the switch looks low-risk on cost, since the per-token price is unchanged and the model should use fewer tokens per answer. The benchmark gains, especially on long context and automation tasks, are worth testing on real workloads before production use, because most of the numbers come from Google and its partners. The short gap between releases is also a reminder to keep model names configurable in code and to run regression tests on every model switch, since prompts tuned for one model do not always behave the same on its successor.

Source: [9to5Google](https://9to5google.com/2026/12/18/gemini-helium/), [VentureBeat](https://venturebeat.com/technology/google-launches-gemini-4-hydrogen-a-faster-smarter-pricier-flash-successor)
