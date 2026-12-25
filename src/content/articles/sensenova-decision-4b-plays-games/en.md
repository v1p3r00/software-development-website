---
title: "SenseTime's 4B open model picks game moves without writing a word of text"
description: "SenseNova-Decision-4B scores possible actions in a single pass. A compressed version should need just over 6 GB of video memory. Independent tests are missing."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "Racing esports players at simulator rigs during a live event"
coverCredit: "Photo: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-news, ai, gaming]
date: 2026-12-25 07:16
image: /articles/sensenova-decision-4b-plays-games/share.jpg
---

The Chinese AI company SenseTime has released SenseNova-Decision-4B, an open-weight model that chooses between possible actions without generating text. It came out on December 23, and one of its demos shows it driving in the open-source kart racer SuperTuxKart, where it climbs from fourth place to first.

The model has about four billion parameters and accepts text, images and video. It is built on Alibaba's Qwen3.5-4B. The weights and the code for running it are available on Hugging Face under the Apache 2.0 license.

## How it decides

A typical language model writes its answer piece by piece, and each piece takes time. SenseNova-Decision-4B skips that stage. It looks at the input once and returns probabilities for the available options through specialized prediction heads. It can also mark the position of an object in an image or the start and end of an event in a video.

SenseTime says this suits tasks where delay matters, such as games, robotics and computer automation. In SuperTuxKart the model controls steering, throttle, drifting and nitro. A second demo shows it identifying and tracking moving targets in a first-person shooter. Wccftech notes that the published gameplay footage is sped up.

## The company's own numbers

SenseTime tested the model on the Decision Index, a set of 48 benchmarks.

- **Image tasks:** 79.02 points across 11 benchmarks, which SenseTime calls the best result among models of this size
- **Text tasks:** 75.80 points across 37 benchmarks, ahead of Perplexity's 27B Decider according to the company
- **Tools and automation:** 90.15 points, its strongest text category
- **Knowledge and reasoning:** 65.30 points, its weakest

All of these results come from SenseTime.

## What hardware it needs

The full weights take up 9.09 GB. An 8-bit version was planned for December 24 and should need just over 6 GB of video memory, so a card such as the GeForce RTX 3060 with 8 GB would be enough. A smaller 4-bit version is also announced.

## Limits and open questions

The model cannot hold a conversation or explain its choice in words. Its documentation warns that it can miss small objects, blurred details and very short events, and that a high probability does not guarantee a correct answer. The developers recommend adding an "unknown" option and passing uncertain cases to a human or another reviewer.

Wccftech lists what is still missing: independent measurements of its speed, tests in games it has not seen before, and data on how much it slows down a demanding game on the same graphics card. The outlet sees possible uses in computer-controlled characters and automated game testing.

## Why it matters for your business

Many office tasks are decisions rather than writing: which department gets an email, whether an invoice is complete, which button comes next in a process. A small model that only selects from a list can run on a company's own computer, and its answers are easier to check than free text.

Start with a trial on your own data before relying on it. Compare its choices with decisions your staff have already made, set a confidence threshold, and send everything below it to a person.

Sources: [Wccftech](https://wccftech.com/chinas-new-qwen-based-4b-ai-model-can-play-games-without-generating-text-will-run-on-8-gb-gaming-gpus/), [Hugging Face](https://huggingface.co/sensenova/SenseNova-Decision-4B)
