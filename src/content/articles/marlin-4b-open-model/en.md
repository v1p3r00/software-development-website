---
title: "Marlin-4B: open model with a 2.6 GB download claims to beat rivals several times its size"
description: "Simeron Technologies released the model under Apache 2.0. The scores come from its own tests, and Gemma 4 12B stays ahead by its own account."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Supercomputer cabinets in a computing centre"
coverCredit: "Photo: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-news, ai]
date: 2026-12-31 07:21
image: /articles/marlin-4b-open-model/share.jpg
---

Simeron Technologies has released Marlin, a small family of open AI models, together with the code and a research paper. The main model, Marlin-4B, takes up 2.6 GB in compressed form and is meant to run on a laptop. The paper by Konstantinos Sarantinos and Gregory Sarantinos was submitted to arXiv on December 23, 2026.

All performance figures below come from the developers. We found no independent test of the models as of December 30.

## The three models

Simeron built the models on existing open ones and trained them further with its own method:

- **Marlin-4B** starts from Qwen3.5-4B, handles up to 256K tokens of context and has an Apache 2.0 license.
- **Marlin-9B** starts from Qwen3.5-9B, takes 5.3 GB in compressed form and has the same license.
- **Marlin-4B-Dory** starts from NVIDIA's Dory 2.0-4B, takes about 2.5 GB and has the OpenMDW-1.1 license.

Apache 2.0 allows commercial use and modification.

## What the developers claim

The project page gives Marlin-4B an average of 66.0 percent over six tests. Among them are 86.6 percent on HumanEval, a set of programming tasks, 71.8 percent on the math test MATH-500, and 54.0 percent on GPQA Diamond, which has graduate-level science questions. On LiveCodeBench v6, a harder programming test, the result is 27.4 percent.

According to the developers, this puts the 4B model ahead of Ministral 3 14B and Devstral Small 2 24B on average. Gemma 4 12B is still clearly better with 78.0 percent, as the same page shows.

On speed, they report 114.9 tokens per second on an Apple M4 Max and about 60 on a T4 graphics card in Google's free Colab service.

## How it works

The method targets "looped" language models. These run a token through the same layers several times instead of adding more layers, which saves memory. The paper says such models fail at questions that need two linked steps when they have to answer at once, without writing out their reasoning. An example of the type would be asking for the birthplace of the author of a given book.

Marlin saves the result of each pass in a small separate memory that the next pass can read. This adds no new parameters. After a short round of training, the authors report 95.5 to 99.6 percent accuracy on unseen two-step questions across four open looped models.

## What to be careful about

The project page has no section on limitations. The comparison was run in one specific setup, with the models answering directly and without a reasoning mode. Larger models may do better in other settings. A paper on arXiv has not necessarily been through peer review.

## Why it matters for your business

A model of this size can run on your own computer, so the text you give it does not have to leave the company. That suits simple jobs such as sorting emails, drafting short replies or pulling data out of documents.

- **Try it first.** The project page suggests LM Studio, a desktop program, and also offers a demo and a Colab notebook.
- **Test with your own tasks.** Take 20 real examples, including Hungarian or Slovak ones if you work in those languages. The published scores say nothing about them.
- **Check facts.** A small model knows less than a large one, so give it the source text and have a person review the result.

Source: [Simeron on GitHub](https://github.com/simeronAI/marlin), [arXiv](https://arxiv.org/abs/2612.39723)
