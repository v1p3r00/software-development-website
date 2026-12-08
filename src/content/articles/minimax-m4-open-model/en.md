---
title: "MiniMax releases M4, a 2.74-trillion-parameter open-weight model"
description: "The multimodal model has 66 billion active parameters and a context of one million tokens."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [ai-news, ai-models]
date: 2026-12-17 02:00
---

The Shanghai AI company MiniMax announced M4 on 3 December, a very large multimodal model with 2.74 trillion parameters, of which 66 billion are active for each token. It handles a context of one million tokens. MiniMax calls M4 an open-weight model, but at launch it was available only through the paid API and coding subscriptions. The company says it "will release the weights soon," without giving a date or a licence.

## Built for Chinese chips

M4 is a mixture-of-experts model, much larger than its predecessors M3 and M3.1-Flash, which had 428 billion parameters in total. According to VentureBeat, it uses a new sparse attention design, MiniMax Sparse Attention 2, that makes the memory cache four times smaller and can move older parts of a long conversation to SSD storage. MiniMax says this gives eight times faster decoding than its first sparse attention design.

The model is tuned for Huawei's Ascend 950DT accelerator, where MiniMax reports 1,589 tokens per second per chip, and for Alibaba's T-Head Zhenwu M890 systems. With US export controls limiting access to Nvidia's best chips, Chinese labs are increasingly designing models around domestic hardware.

## Benchmarks

MiniMax says M4 has the highest open-weight score on 27 of 30 evaluations in its 78-page technical report. Against top closed models it is close in some areas and behind in others. On the OSWorld computer use test it scored 80.0 against 81.8 for Claude Opus 5.5. On the SWE-Marathon coding test it scored 44.0 against 72.5 for Opus 5.5 and 58.3 for Gemini 4 Neon. On the Frontier Finance test it scored 64.1, ahead of Opus 5.5 at 57.2. These figures come from MiniMax and have not been independently checked.

## Price

The API costs 0.80 dollars per million input tokens and 3.10 dollars per million output tokens. VentureBeat calculates that Claude Opus 5.5 output costs 6.5 times more and GPT-6.2 Sol 3.2 times more. Subscriptions start at 220 dollars a year and work with Claude Code, Codex CLI, Cursor and OpenCode.

## Limits

MiniMax notes that its desktop agents can be slower than people at routine tasks. Until the weights and licence are published, developers cannot run M4 on their own hardware. Its earlier M3 licence required a separate commercial licence for companies with more than 20 million dollars in yearly revenue.

Source: [GitHub](https://github.com/MiniMax-AI/MiniMax-M4), 3 December 2026
