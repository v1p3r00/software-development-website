---
title: "DeepSeek says its most powerful future models may stay closed"
description: "A new risk framework lets DeepSeek hold back open weights for models close to the frontier."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rows of supercomputer racks at a NASA facility"
coverCredit: "Photo: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [ai-news, ai-models]
date: 2026-12-13 14:00
---

DeepSeek, the Chinese AI company known for releasing powerful models with open weights, says it may keep its most capable future models closed. A new policy published on 3 December, the "AI Systemic Risk Management Policy Summary", sets rules for when the company will hold back the downloadable weights of a model because of safety risks.

## Three risk levels

The policy sorts each model into one of three levels, separately for each risk area:

- L1: the model is weaker than the strongest open-weight model available. It can be served and its weights released.
- L2: the model matches or beats the best open-weight models but stays below the leading closed models. This requires a "red-line" analysis, mitigations, a staged release where it makes sense and explicit approval before the weights go out.
- L3: the model reaches the frontier, the level of the best closed models, in a risk area. Its weights cannot be released unless the analysis ends with a documented safety margin.

The risk areas are cyber-offence, chemical and biological risks, harmful manipulation and loss of control, meaning the ability to reliably steer, change or shut down a model. Radiological and nuclear risks are monitored but not assessed separately.

## How it works

Each candidate for open release is tested again with service safeguards such as content filters switched off, because those filters do not travel with downloaded weights. Releases at L2 or above need approval from an AI Technology Ethics Committee of at least seven members, and the evaluation team must be separate from the team that ships the model. The red lines draw on a framework published in July by Concordia AI and Shanghai Artificial Intelligence Laboratory.

According to the policy, as quoted by Reuters, "the question is rarely whether to release, but through which channel and on what terms."

## Still committed to open weights

DeepSeek says it remains committed to open weights, which allow faster research, outside inspection and local control of data. Its current models are released under the MIT licence. Critics note that the summary gives no concrete thresholds or test methods for each level.

## Context

Reuters reported that Alibaba, Tencent and Moonshot AI have also recently described their own measures against misuse. Western labs such as OpenAI, Anthropic and Google have similar frameworks. DeepSeek's move matters because its open models are among the most widely used in the world, and a closed top model would change what developers can download.

Also reported by [Unite.AI](https://www.unite.ai/deepseek-requires-safety-margin-for-frontier-open-weight-releases/) and [CASRAI](https://casrai.org/news/deepseek-systemic-risk-policy-open-weight-release-limits-2026).

Source: [SCMP](https://www.scmp.com/tech/tech-trends/article/3376814/deepseek-may-keep-its-most-powerful-ai-models-closed-source-safety), 4 December 2026
