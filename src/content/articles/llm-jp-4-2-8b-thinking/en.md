---
title: "Japan releases LLM-jp-4.2 8B Thinking, an open AI model that fits into a 5.5 GB download"
description: "The new 8.6 billion parameter model scored 67.14 in its maker's own tests, ahead of the previous 33B version. The licence is Apache 2.0."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Laptop opened up for servicing"
coverCredit: "Photo: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-news, ai, japan]
date: 2026-12-28 07:23
image: /articles/llm-jp-4-2-8b-thinking/share.jpg
---

Japan's National Institute of Informatics (NII) released an open AI model on December 25 that is small enough for a home computer. LLM-jp-4.2 8B Thinking has about 8.6 billion parameters, and its smallest published version is a 5.5 GB download. In the institute's own tests, it scores higher than the previous model with 33 billion parameters.

The model focuses on Japanese and also supports English. Notebookcheck lists the licence as Apache 2.0, which allows commercial use, changes and redistribution.

## The numbers

NII publishes one overall score. It is the average of five categories with equal weight: knowledge, reasoning, coding, following instructions, and agent tasks, where the model uses tools to complete several steps.

- LLM-jp-4.2 8B Thinking: 67.14
- Qwen3.5-9B, a Chinese model of similar size: 67.02
- LLM-jp-4.1 33B, the previous large model: 65.16
- LLM-jp-4.1 8B, the direct predecessor from September: 55.45

The lead over Qwen3.5-9B is 0.12 points, which is practically a tie. Notebookcheck adds that the Japanese model is weaker than Qwen in reasoning. All of these figures come from the developer, and independent tests are still missing.

## What changed since September

The new model continues the training of LLM-jp-4.1 8B. NII increased the training material and added more practice with problems that have a checkable answer.

- The instruction training used about 35 billion tokens, roughly three times as much as before.
- The set of preference pairs, which teach the model which of two answers is better, grew to about 530,000. That is around 1.7 times the earlier number.
- Reinforcement learning used maths and programming problems. About 20,000 new programming tasks were built from the Aizu Online Judge collection, provided by Aizu University.

The model also practised in an environment where it had to find a software bug, fix it and test the result. NII says this improved its ability to work as an agent. Part of the training data is public on Hugging Face, where the licences allow it.

## What you need to run it

Several versions are available. The full-precision file in GGUF format, used by popular local AI programs, takes 17.2 GB. The version compressed to 4 bits takes 5.5 GB. Compression saves memory and usually costs some accuracy, and the published scores do not tell you how much.

The context window is 65,536 tokens. This is the amount of text the model can handle at once, and it is enough for long documents. A long context needs extra memory on top of the file size.

## What comes next

NII plans two larger models in the 4.2 series, called 32B-A3B and 33B. Notebookcheck expects them next year. The institute itself only says that they will be released when they are ready.

## Why it matters for your business

A model of this size can run on your own computer, so documents do not have to leave the company. That is useful for contracts, customer data and internal notes.

For Hungarian or Slovak text, this is not the obvious choice, because the model was built for Japanese and English. It is more interesting for companies that work with Japanese partners or translate Japanese documents.

Notebookcheck describes it as a research release and not a finished product. Test it with your own examples before you use it for real work, and have a person check the answers.

Sources: [NII LLMC](https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/), [Notebookcheck](https://www.notebookcheck.net/Japan-s-new-8B-AI-model-fits-into-a-5-5-GB-download.1488763.0.html), [Hugging Face](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking)
