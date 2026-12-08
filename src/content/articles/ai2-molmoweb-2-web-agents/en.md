---
title: "Ai2 releases MolmoWeb 2 open web agents"
description: "The agents come in sizes from 4 to 27 billion parameters, with weights and training data."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-18 16:00
---

The Allen Institute for AI (Ai2) has released MolmoWeb 2, a family of open visual web agents that can carry out long browsing tasks with many steps. The models, released on 2 December, look at screenshots of web pages and decide where to click and what to type, much as a person would.

## Three sizes, trained on live websites

MolmoWeb 2 comes in three sizes, from a compact 4 billion parameter model to a 27 billion parameter model, which is the most capable. All are built on Qwen3.5, a model that understands both images and text. Training happens in two stages of supervised fine-tuning, followed by reinforcement learning on real, live websites. During reinforcement learning, a judge model decides whether the agent completed each task. It looks at the whole browsing attempt in one call instead of checking every screenshot, which keeps costs down. Ai2 says its asynchronous setup makes each training step about three times faster.

The training data, MolmoWebMix 2, contains about 34,000 browsing recordings. Compared with the first version it adds more websites, harder tasks, tasks that span several sites and examples of when the agent should refuse.

## Results

On the Online-Mind2Web benchmark, the 27 billion parameter model's success rate rose from 64.8 percent after fine-tuning to 75.3 percent after reinforcement learning. On Odysseys, its share of fully completed tasks rose from 37.8 to 46.0 percent, ahead of the 44.5 percent reported for Claude Opus 4.6. On WebVoyager it scored 94.2 percent, close to GLM-5.3-Flash at 95.4 percent. The small 4 billion parameter model reaches 60.3 percent on Online-Mind2Web.

Adding about 4,000 short refusal examples raised the large model's refusal rate on harmful requests in the WebTailBench-Refusals test from 61.9 to 95.5 percent, and the rate held after reinforcement learning.

Ai2 has published the model weights, training data, a technical report, and on GitHub the data pipeline, training code and evaluation tools. A public demo runs at molmoweb.allen.ai.

Source: [Hugging Face](https://huggingface.co/blog/allenai/molmoweb2), 2 December 2026
