---
title: "Nvidia launches Model Risk Bench to check AI models for safety risks"
description: "The set of shared risk definitions and tests was built with Microsoft."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [ai-news, ai-safety]
date: 2026-12-18 02:00
---

Nvidia announced Model Risk Bench on 1 December, an open suite of tools that helps developers and companies check AI models for safety risks and test whether fixes actually work. The code is on GitHub under NVIDIA/model-risk-bench.

## What it checks

Model Risk Bench builds on a shared risk taxonomy and evaluation guidance that Nvidia wrote with Microsoft. That taxonomy covers five areas: cybersecurity, data protection, harmful content, human-AI interaction and bias. The suite is meant to cover the whole cycle, from finding a model's weak points to measuring how much a mitigation helps. Nvidia also published the enterprise risk guidance itself as a separate GitHub repository.

The independent benchmarking firm Artificial Analysis has used parts of the taxonomy to build a safety index that compares open-weight and proprietary models, starting with cybersecurity and content harms. It publishes public results for companies and private report cards for model makers. The index tests both harmful and legitimate requests, so a model that simply refuses everything does not score well.

## Who contributed

Nvidia lists a long group of partners. For evaluation, Scale AI added DistressBench and FORTRESS, Gray Swan added about a dozen benchmarks and a hazard tracker, Hugging Face added the INTIMA benchmark for emotional and companionship conversations, and Fleet AI added tests for malicious tool calls and sandbox escapes. ALICE contributed seven open adversarial datasets.

Other partners worked on fixing models. AfterQuery reduced sycophancy in Nemotron 3.5 Super VL, Inflection AI post-trained Nemotron 3 Super and released an open safety dataset, and Straiker built 50 agent environments with before-and-after tests. For detection, Cisco contributed tools for code security and personal data protection, and Goodfire contributed monitors that read a model's internal activations to spot harmful intent.

## Limits

The announcement gives no numeric results for the post-trained models. Inflection reports improved safety scores on public benchmarks without figures, and the blog post does not state licence terms. Post-trained models can be deployed as Nvidia NIM microservices.

## Why it matters

Companies that deploy open models carry the risk themselves and often have no shared way to measure it. A common taxonomy backed by Nvidia and Microsoft could become a reference point for those checks, and for regulators asking how a model was tested.

Source: [Nvidia](https://blogs.nvidia.com/blog/open-model-risk-management-framework/), 1 December 2026
