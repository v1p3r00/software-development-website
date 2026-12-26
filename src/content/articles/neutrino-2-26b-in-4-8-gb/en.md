---
title: "Fermion squeezes a 26-billion-parameter reasoning model into 4.8 GB"
description: "Neutrino-2 runs on a 16 GB MacBook Air without a fan and, according to its maker, keeps 98.8 percent of the original's accuracy. Nobody has verified that yet."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Laptop opened up for servicing"
coverCredit: "Photo: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-news, ai, open-models]
date: 2026-12-26 07:36
image: /articles/neutrino-2-26b-in-4-8-gb/share.jpg
---

Fermion Research has released Neutrino-2, a reasoning model with 26.4 billion parameters that takes up only 4.8 GB. The company says it runs at up to 102 tokens per second on a 16 GB MacBook Air with an M5 chip, a laptop that has no fan. Notebookcheck reported on the release on December 24 and pointed out that Fermion ran all the benchmarks itself and that no third party has verified them yet.

## A compressed version of another model

Neutrino-2 was not trained from scratch. It is a compressed version of Inkling-2-Mini from Thinking Machines Lab. The original takes 52.14 GB at full 16-bit precision, and the smaller official release is 19.53 GB. Neutrino-2 is about four times smaller than the latter.

The weights of a model are the numbers it learned during training. If each of them is stored with fewer bits, the file shrinks, but some accuracy is usually lost. According to Fermion, the common low-bit formats did not suit the looped design of Inkling-2-Mini, so the company wrote its own code to run it.

## What the company's own tests show

Fermion compared the compressed model with the official release on nine benchmarks. The average was 86.97 percent against 88.01 percent. That is where the claim of 98.8 percent retained accuracy comes from.

- **MATH-500 (mathematics):** 98.40 percent for both
- **HumanEval+ (programming):** 93.29 against 92.68 percent
- **MMLU-Pro (general knowledge):** 82.20 against 84.05 percent
- **IFEval (following instructions):** 89.65 against 92.98 percent
- **GPQA-Diamond (hard science questions):** 78.79 against 85.61 percent

The average hides uneven results. Mathematics and code survived the compression almost intact, while difficult science questions lost nearly seven percentage points.

## Speed depends on a helper model

The 102 tokens per second figure needs a second, 131 MB model that guesses the next words in advance. The large model then checks every guess, so Fermion says accuracy does not change. Without the helper, the same MacBook Air manages 44.4 tokens per second. With the graphics unit switched off, it reaches 17.3.

Memory use also stays low. With Fermion's compression of the working memory, a full context of 131,072 tokens fits into about 6.3 GB of RAM. That compression tool currently ships as a compiled program, and the source code is promised for later.

Older Macs with M1 and M2 chips can run the model too, but the company says they suffer the biggest loss of speed.

## Licence and availability

The weights can be downloaded from Hugging Face. The software installs on Macs with Apple silicon, and on Linux or Windows computers with an Nvidia card of the Turing generation or newer and at least 8 GB of memory.

This is not a classic open-source licence. Research, education and personal use are free. Companies with less than 1 million dollars in annual revenue and less than 1 million dollars in funding can also use it free of charge after registering once. Larger companies need a commercial licence.

## Why it matters for your business

A model that runs on an ordinary laptop can work with internal documents without sending them to a cloud service. It also works offline, and there is no charge per request. That can suit summaries, sorting text or help with code.

Do not choose it on the basis of the published table. Collect 30 to 50 of your own typical tasks, run them on the model, and compare the results with the service you use now. Test your own language separately, because the published benchmarks do not tell you how well it writes Hungarian or Slovak. Check the licence limits before you build the model into a product, because a growing company can cross the 1 million dollar threshold.

Sources: [Fermion Research](https://www.fermionresearch.com/research/neutrino-2/), [Notebookcheck](https://www.notebookcheck.net/26B-reasoning-model-squeezed-into-4-8-GB-runs-on-a-fanless-MacBook-Air.1487762.0.html)
