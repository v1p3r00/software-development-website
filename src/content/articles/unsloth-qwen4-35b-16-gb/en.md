---
title: "Unsloth shrinks Alibaba's Qwen4-35B AI model so it can run on a computer with 16 GB of RAM"
description: "By Unsloth's own measurements the 15.7 GB version keeps about 95 percent of the original's test results. The files are free to download."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, open-source]
date: 2026-12-30 07:04
image: /articles/unsloth-qwen4-35b-16-gb/share.jpg
---

Unsloth has released compressed versions of Qwen4-35B-A3B, an AI model by the Chinese company Alibaba. The smaller ones are meant to run on computers with 16 GB of memory. Unsloth announced the files on December 28, 2026, and Wccftech reported on them a day later. All performance figures below come from Unsloth and have not been independently confirmed.

## How the model gets smaller

An AI model consists of billions of numbers. In the official version, called FP8, each of them takes up 8 bits. Quantization stores the numbers less precisely, so the file shrinks and needs less memory. The price is usually some loss of quality.

Unsloth does not shorten every part equally. It measures which parts matter most for the results and keeps those more precise. For this release it repeated the measurement with programming tasks, reasoning, conversations in several languages and structured data. The files use GGUF, a common format for running AI models on your own computer.

## The numbers

Unsloth compared its versions with the official one on five tests of programming and of working with tools. These are the results it reports:

- **12.5 GB:** 93.35 percent of the original's performance
- **15.7 GB:** 95.06 percent
- **17.9 GB:** 96.08 percent
- **24.5 GB:** 97.08 percent
- **39.9 GB:** 98.45 percent

On one test, DeepSWE v1.1, the 15.7 GB version solved 64.60 percent of the tasks and the original 65.49 percent. Unsloth also says that its versions need 10 to 20 percent fewer reasoning tokens than competing ones, so they reach an answer with less intermediate text.

With a GeForce RTX 5090 graphics card, the company claims a speed of up to 450 tokens per second for the 24.5 GB version. A token is a short piece of text, often part of a word.

## The small print about 16 GB

The sizes do not include a part of the model called Engram, a large lookup table. It can stay on an SSD, so it does not have to fit into memory, but it needs space on the drive.

A 15.7 GB file also leaves almost nothing free on a machine with 16 GB, where the operating system and other programs need memory too. Longer conversations and documents take up more on top of that. On such a computer the 12.5 GB version is the more realistic starting point, while 24 or 32 GB gives more room.

The files are free on Hugging Face, a site for sharing AI models. They run in the Unsloth Desktop program or in compatible versions of llama.cpp, a popular open-source tool.

## Why it matters for your business

A model on your own computer can work without sending documents to an outside service. That is useful for contracts, customer letters or source code that must not leave the company. There is also no fee per question, although you pay for hardware and electricity.

Test it before you rely on it. Take 20 real tasks from your work, run them on the small version and on the service you use now, and compare the answers. Try your own language as well, because the published tests focus on programming. Check the licence of the model before commercial use, and let a person review anything that goes to a customer.

Source: [Wccftech](https://wccftech.com/unsloth-squeezes-alibabas-qwen4-35b-ai-into-just-16-gb-of-ram-delivering-near-fp8-performance-with-its-new-ggufs/)
