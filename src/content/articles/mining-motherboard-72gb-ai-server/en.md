---
title: "Old crypto mining motherboard and six Intel Arc B580 cards make a 72GB local AI server for $1,600"
description: "A developer says the open-air build processed 600,000 emails at more than 1,600 tokens per second. The figures have not been checked independently."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, hardware, local-ai, intel-arc]
date: 2026-12-27 07:42
image: /articles/mining-motherboard-72gb-ai-server/share.jpg
---

A developer has turned an old cryptocurrency mining motherboard into a home AI server with 72 GB of graphics memory for about $1,600. The machine was used to process 600,000 emails without sending them to a cloud service, Wccftech reported on December 26, 2026. The information comes from a post on X by an account called Crazy ML.

## What is inside

The parts are ordinary and partly several years old:

- an ASRock H510 Pro BTC+ motherboard with six long PCIe slots
- six Intel Arc B580 graphics cards with 12 GB of memory each
- an Intel Core i5-11400T processor
- 16 GB of DDR4 memory
- a Leadex III power supply

There is no case. The motherboard is screwed to a wooden plank and the cards sit on open brackets.

The board explains why this works. It was made for mining, so its slots are far enough apart for six full-size cards. Most ordinary motherboards have room for one or two.

## What it can do

According to the developer, the server produces more than 1,600 tokens per second. A token is a piece of text, usually a word or part of one. This is the total for many requests running at the same time, so a single conversation would be much slower.

That suits jobs that run in the background. The emails were a typical example, because a model can sort, summarize or index thousands of messages overnight and nobody is waiting for an answer.

Wccftech puts the cost at roughly $1 for each token per second. By our calculation the price per gigabyte of graphics memory is about $22.

## What to be careful about

All the results come from the developer. Wccftech did not run tests of its own, and the article does not include an independent measurement.

The 72 GB is also spread over six cards. A large model has to be divided between them, and the software must be able to do that. The article does not give power consumption, noise or temperature, and six graphics cards running around the clock will show on the electricity bill.

Similar projects have appeared before. Wccftech has also described a machine with nine GTX 1060 cards and 54 GB of graphics memory for $35, and tests with a Quadro RTX 4000 in slots with very little bandwidth. The common idea is that mining equipment nobody needs any more can still run AI models.

## Why it matters for your business

The example is useful for companies that hold a lot of text they do not want to upload anywhere, such as customer emails, contracts or support tickets. Sorting or summarizing them is possible on hardware that costs less than a good workstation.

Do not copy the wooden plank into an office, though. Exposed parts, no warranty for the whole machine and dependence on the one person who built it are real costs. A sensible first step is a test with one graphics card and a few hundred of your own documents. If the quality of the answers is good enough, you can calculate how much hardware the full job needs and compare it with the price of a cloud service.

Source: [Wccftech](https://wccftech.com/asrock-bitcoin-mining-motherboard-72gb-vram-local-ai-server-1600/)
