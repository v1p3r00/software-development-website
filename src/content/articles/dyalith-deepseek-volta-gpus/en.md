---
title: "Four Nvidia GPUs from 2017 run DeepSeek V4.1 Flash at up to 284 tokens a second, developer says"
description: "The Dyalith engine is written in Rust and works without CUDA libraries. The speeds are the project's own measurements, and the licence is not open source."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, programming]
date: 2027-01-02 07:24
image: /articles/dyalith-deepseek-volta-gpus/share.jpg
---

A new AI engine called Dyalith can run the DeepSeek V4.1 Flash language model on four Nvidia graphics cards from the 2017 Volta generation, according to its developer. The best result is 284.1 tokens per second. Wccftech reported on the project on January 1, 2027, and the code is available on GitHub.

All speeds come from the developer. We found no independent test that confirms them.

## The computer behind the result

The cards are old, but the rest of the machine is not small:

- four Volta cards with 32 GB of memory each, 128 GB in total
- two Intel Xeon Gold 6240R server processors
- 640 GB of system memory
- a PCIe 3.0 connection between the cards, without Nvidia's faster NVLink

The system memory is essential. The full version of the model takes up 476 GiB, almost four times what the cards can hold together. DeepSeek V4.1 Flash is a mixture-of-experts model, which means that only some of its parts are needed for each word. Dyalith keeps the busy parts on the cards and the others in the computer's memory.

## What the numbers say

The top figure needs context. The 284.1 tokens per second were reached with a strongly compressed version of the model, in a format called IQ2_XXS, on a programming task. Compression of this kind saves memory but usually lowers the quality of the answers.

With the larger MXFP4 version the peak was 142.3 tokens per second, according to Wccftech. The project's GitHub page lists 45 to 82.6 tokens per second for cold runs, when the needed data is not yet waiting on the cards.

Dyalith also claims support for a context of about 10.5 million tokens through compression of the model's working memory. Wccftech notes that the peak speeds were not measured with such a full context. At 829,000 tokens, the compressed model produced 102.2 tokens per second.

## What is unusual about it

Most AI software for Nvidia cards relies on CUDA, the company's programming platform. Dyalith avoids its libraries. It is written in Rust, communicates directly with Nvidia's Linux driver and uses its own low-level code for the chips. Nvidia's kernel driver is still required, so the system is not free of Nvidia software.

The program works on two chip families: Volta, which includes the V100 and the Titan V, and the current Blackwell, which includes the RTX 5080 and 5090. The generations between them are only on the roadmap. It offers a web interface and an interface compatible with OpenAI's, so existing programs can connect to it.

## The licence has an exception

The code can be read by anyone, but it is not open source in the usual sense. The project itself calls it "source-available". The terms resemble the MIT licence but exclude two companies, Anthropic and OpenAI. Open source definitions do not allow exclusions of this kind.

The project is also very young. When we checked the GitHub page, it had 13 commits and no stars.

## Why it matters for your business

Used server cards can look like a cheap route to private AI on your own hardware. This project shows that old cards may still be useful when the software fits them closely. Before you buy anything, consider the following:

- **Memory counts.** A machine with 640 GB of system memory is a server, and its memory can cost more than the old cards.
- **Running costs.** Four data centre cards need a lot of power and cooling.
- **Support.** A new project with one author is a risk for daily operation.
- **Your own test.** Measure the speed and the quality of answers with your documents, using the version of the model that you plan to run.

For a company, Dyalith is an interesting experiment for now. For production use, established tools with a larger community are the safer choice.

Source: [Wccftech](https://wccftech.com/four-nvidia-gpus-from-2017-run-deepseek-v4-1-flash-at-up-to-284-tokens-per-second-without-cuda-support-10-5-million-token-context/), [Dyalith on GitHub](https://github.com/dyalith/dyalith)
