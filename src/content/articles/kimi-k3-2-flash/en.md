---
title: "Moonshot releases Kimi K3.2 Flash, a cheaper and faster model with a 1 million token context"
description: "The Chinese company prices the model at $0.30 per million input tokens. It is already in the Kimi app, while the API and the open weights will follow."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, open-models]
date: 2026-12-24 07:23
image: /articles/kimi-k3-2-flash/share.jpg
---

Chinese AI company Moonshot has introduced Kimi K3.2 Flash, a smaller language model built for speed and low cost. It is rolling out in the Kimi app and on the web now. API access and the model weights, which developers could run themselves, are promised for the coming weeks.

Moonshot calls it its "first attempt to build a smaller model with a focus on speed and cost efficiency." The launch follows reports of a limited test. TechNode wrote on December 21, citing a tipster on X, that a small group of early users was already trying the model.

## What it can do

K3.2 Flash accepts up to 1 million tokens of context, which is enough for very long documents or a large set of files at once. It handles images and video as well as text.

The company recommends it for work that comes in large volumes or needs a quick answer:

- processing and sorting documents
- applications where response time matters
- automating tasks in a web browser
- smaller subtasks handed over by the larger K3.1 Pro model

Moonshot has not published the number of parameters or the license in the announcement.

## Prices

The API will cost $0.30 per million input tokens and $1.20 per million output tokens. Input that is already stored in the cache costs $0.006 per million, 50 times less than new input. Applications that send the same long instructions again and again benefit most from this.

## Benchmarks come from the company

The announcement contains a chart that compares the model with DeepSeek-V4.1-Flash-1214, MiniMax M4, GPT 6.2 Sol and Claude Opus 5.5. These are Moonshot's own measurements, and we found no independent test yet.

The company itself is cautious. It says K3.1 Pro "is still stronger on more demanding tasks" and that "a performance gap remains" compared with other frontier models.

It also lists weaknesses. The model tends to explain too much. At the highest reasoning setting it can overthink a problem, so Moonshot recommends the Low or High setting for everyday use. In work with files, it may look at ones that are not part of the task.

## Tuned for Chinese chips

The model is optimized for two Chinese accelerators, Huawei's Ascend 950DT and the Zhenwu M890 from T-Head. TechNode notes that Moonshot had already worked with Huawei to adapt K3.1 Pro to Ascend hardware.

## What comes next

Two things are still missing: the API and the weights. The announcement gives no exact date for either, and describes the timing of the API in one place as "coming weeks" and in another as "soon." In the Kimi app, the rollout may take up to 12 hours to reach all users. The model is also available in Kimi Work and in the programming tool Kimi Code, where the `/model` command selects it.

## Why it matters for your business

A cheap model is useful where you process many simple items, such as sorting incoming email, extracting data from invoices or tagging products. At the listed price, 10 million input tokens and 1 million output tokens would cost $4.20.

Before you plan around it, consider three points:

- Test it on your own documents, including those in your own language. The announcement's chart cannot tell you how it handles them.
- Check where your data is processed. For personal or confidential data, clarify the contract and the GDPR questions first. Running the open weights on your own hardware may be an alternative once they are out and the license is known.
- Because the model may open files outside its task, give it access only to the folder it needs.

Sources: [Moonshot AI](https://www.kimi.ai/blog/kimi-k3-2-flash), [TechNode](https://technode.com/2026/12/21/moonshot-ai-reportedly-begins-testing-kimi-k3-2-flash-with-1-million-token-context-window/)
