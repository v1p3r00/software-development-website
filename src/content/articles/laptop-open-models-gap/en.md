---
title: "Epoch AI: laptop-sized open models trail the frontier by about 11 months"
description: "Open-weight models that fit on a 48 GB MacBook Pro catch up with the leaders within a year on average, but on factual recall they are about 28 months behind."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, open-models]
date: 2026-12-25 07:19
image: /articles/laptop-open-models-gap/share.jpg
---

Open AI models small enough to run on a laptop reach the level of the best models in the world about 11 months later, the research group Epoch AI has calculated. The analysis by Avery Yen, published on December 22, covers models released since January 2024. It also finds a clear weak spot. Small models remember far fewer facts than large ones.

## How the gap was measured

Epoch looked at open-weight models with fewer than 40 billion parameters, which fit on a MacBook Pro with 48 GB of memory. It compared them on its own Epoch Capabilities Index (ECI), which combines results from many tests into one score.

The average delay was 11.2 months, with a 90 percent confidence interval of 9.8 to 12.2 months. The small models gain about 13.5 points a year, while the frontier gains 17.2. The distance in points is therefore growing, even though the small models keep improving.

The current record holder in the small class is Meta's Muse Glimmer 1.5, released on December 18, with a score of 156.3. That is close to Claude Opus 4.6 and Gemini 3.1 Pro, both from February 2026. We wrote about the model in [our article on Muse Glimmer 1.5](/articles/meta-muse-glimmer-1-5-open-model/). Thinking Machines' Inkling 2 Mini follows with 151.0 and Alibaba's Qwen 3.8 27B with 150.7.

## Good at code, weak on facts

The average hides large differences between tasks:

- In agentic coding and scientific reasoning, small open models are roughly five to seven months behind. Several leading models have no published score on some of these tests, so the real gap may be larger.
- In recalling facts without internet access, they are about 28 months behind.

On the SimpleQA Verified fact test, the best small open model, Qwen4 35B-A3B, scored 12.9 percent. GPT-4o reached 26.0 percent in August 2024. According to Epoch, the result on this test depends mostly on the number of parameters and hardly at all on the release date. A newer small model will not necessarily know more.

## An hour of coding on a laptop

The group also tried a coding agent task of about an hour on a MacBook Pro with an M5 Pro chip and 48 GB of memory. Muse Glimmer 1.5, Inkling 2 Mini and Qwen4 35B-A3B all finished the coding part in time, and each could work with at least 256,000 tokens of context.

Muse Glimmer 1.5 generated 38.3 tokens per second and Inkling 2 Mini 71.9. These speeds come from a single task and may differ elsewhere.

## What comes next

If the trend holds, a laptop-sized open model could match Claude Fable 5 around the middle of 2027. Epoch's 90 percent interval runs from May to November 2027. This is a projection based on past results, and a change in how models are built could move the date.

## Why it matters for your business

A model that runs on your own machine keeps source code and documents in the company, and it works without a cloud provider. The study suggests where that is realistic today.

- Use local models for coding help, summaries and work with text that you provide.
- Do not rely on them for facts from memory. Connect them to your own documents or a search tool, and check the answers.
- When you buy laptops for this work, look at memory first. The study used 48 GB.
- Test two or three models on your own tasks before you decide, because an index score does not show how a model handles your language or your data.

Source: [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
