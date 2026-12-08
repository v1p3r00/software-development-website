---
title: "Anthropic releases Claude Sonnet 4.6"
description: "The midsized model follows its roughly four-month update cycle."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai]
date: 2026-02-17 20:45
---

Anthropic has released Claude Sonnet 4.6, a new version of its midsize model, with improvements in coding, following instructions and computer use. The company announced the model on 17 February 2026, and TechCrunch reported the launch the same day. It arrived two weeks after Opus 4.6 and keeps the roughly four-month update cycle for the Sonnet line.

## Availability and price

Sonnet 4.6 is available on all Claude plans, in Claude Cowork and Claude Code, through the API under the model ID claude-sonnet-4-6 and on the major cloud platforms. It becomes the default model for users on the Free and Pro plans in claude.ai. The price stays the same as for Sonnet 4.5, at 3 dollars per million input tokens and 15 dollars per million output tokens.

The model offers a context window of one million tokens in beta, twice the largest previously available for Sonnet. Anthropic says that is "enough to hold entire codebases, lengthy contracts, or dozens of research papers in a single request."

## Benchmarks

According to TechCrunch, the launch brought record scores for Anthropic on OSWorld, which tests computer use, and on SWE-bench, which tests software engineering. Anthropic reports 80.2 percent on SWE-bench Verified with a prompt modification. On ARC-AGI-2, a test of abstract reasoning, Sonnet 4.6 scored 60.4 percent at high effort. TechCrunch notes that this is above most comparable models but behind Opus 4.6, Gemini 3 Deep Think and one refined version of GPT-5.2.

Anthropic also cites user tests. In Claude Code, users preferred Sonnet 4.6 over Sonnet 4.5 about 70 percent of the time, and over the larger Opus 4.5 in 59 percent of cases. Customers including Box and Pace reported gains on their own internal tests.

## Safety

Anthropic says Sonnet 4.6 is "as safe as, or safer than" its other recent models. Its researchers found "very strong safety behaviors, and no signs of major concerns around high-stakes forms of misalignment." Resistance to prompt injection, where hidden instructions in web pages or documents try to take over the model, is much better than in Sonnet 4.5 and similar to Opus 4.6, according to the company. Details are in the system card.

## What comes next

TechCrunch expects an updated Haiku model in the coming weeks. For developers the main change is a stronger default model at an unchanged price, with a much larger context window for long code and document tasks.
Also reported by: [Anthropic](https://www.anthropic.com/news/claude-sonnet-4-6)

Source: [TechCrunch](https://techcrunch.com/2026/02/17/anthropic-releases-sonnet-4-6/), 17 February 2026
