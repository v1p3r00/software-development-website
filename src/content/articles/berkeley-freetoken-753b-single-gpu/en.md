---
title: "Berkeley's FreeToken runs a 753B-parameter AI model on a single workstation GPU"
description: "FreeToken, an open-source MoE serving engine from UC Berkeley researchers, reports 14.9 tokens/s for 753B GLM-5.2 on one RTX PRO 6000 and 39.3 tokens/s on an 8 GB laptop GPU."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, ai, open-source, llm]
date: 2026-12-19 07:19
image: /articles/berkeley-freetoken-753b-single-gpu/share.jpg
---

A research team led by UC Berkeley has released FreeToken, an open-source engine that runs very large Mixture-of-Experts (MoE) language models on a single consumer or workstation GPU. According to the project's paper and benchmarks, the system serves the 753-billion-parameter GLM-5.2 model on one NVIDIA RTX PRO 6000 at 14.9 tokens per second, and a 35B MoE model at 39.3 tokens per second on a laptop with an 8 GB RTX 4060. Wccftech highlighted the results on December 18, 2026. The project itself has been public since the summer, when MarkTechPost covered it on August 23.

## How it works

MoE models contain many "expert" sub-networks, but only a small share of them is active for each token. GLM-5.2, for example, has 753 billion parameters in total and about 40 billion active ones. The common way to run such a model on limited hardware is static layer offloading: some layers stay on the GPU, the rest live in system RAM. FreeToken instead treats the GPU, the CPU, host memory and the PCIe bus as one coordinated platform.

The core idea is bandwidth-adaptive execution. When the experts needed for a step are not in GPU memory, the scheduler splits the missing work between copying weights across PCIe and computing directly on the CPU, based on measured bandwidth. The two partial results are merged exactly. MarkTechPost notes the scale of the problem: consumer dual-channel DDR5 delivers about 80 to 90 GB/s, while GPU memory runs at 1 to 1.8 TB/s.

Other parts of the design include a shared least-recently-used cache for experts, checkpoints of the KV cache at special-token boundaries so that an edited prompt only needs the new part reprocessed, and the ability to change how much VRAM goes to the expert cache versus the KV cache without restarting.

## The numbers

The figures reported by the team and repeated by both outlets:

- GLM-5.2 (753B, 40B active) on one RTX PRO 6000 with 96 GB of VRAM: 14.9 tokens/s, versus 7.3 tokens/s for llama.cpp on the same setup.
- DeepSeek-V4-Flash (284B) on an RTX 5090: 22 to 25 tokens/s.
- Qwen3.6-35B-A3B on an RTX 5090: 77 to 83 tokens/s.
- A 35B MoE model in NVFP4 format on an 8 GB RTX 4060 laptop: 39.3 tokens/s.

Across tests, decode throughput was 1.5 to 2.3 times that of the strongest baseline among llama.cpp, Ollama and KTransformers. Worst-case time to first token stayed under 44 seconds, against 232 seconds for llama.cpp, 179 for Ollama and 946 for KTransformers. At equal cache size, FreeToken missed the expert cache 16% of the time, compared with 41% for KTransformers and 62% for llama.cpp.

## The caveats

Wccftech describes the expert execution as bit-exact, meaning FreeToken does not add its own lossy shortcuts. That is different from saying the models run at full precision. Several of the benchmarked runs use compact weight formats such as NVFP4 and MXFP4, and the engine supports MXFP4, NVFP4, FP8, BF16 and GGUF.

The other condition is memory. The inactive experts have to sit somewhere, and that place is system RAM. MarkTechPost notes that the DeepSeek-V4-Flash expert pool alone is roughly 140 GB at FP4. The 753B result also relies on a 96 GB card that Wccftech prices at about $16,000. This is far cheaper than a server rack the outlet puts at around $300,000, but it is not a gaming PC.

## Availability

FreeToken is licensed under Apache 2.0 and published on GitHub by the FlashML organization, with a project site at flashml.ai. It ships as a Python package, a command-line tool and a desktop app for Windows and Linux, and it supports NVIDIA RTX 30, 40 and 50 series cards. It exposes OpenAI- and Anthropic-compatible APIs. The paper, "FreeToken: Efficient Edge-Native MoE Serving with Bandwidth-Adaptive Execution", lists authors including Kurt Keutzer, Song Han, Matei Zaharia and Ion Stoica.

## Why it matters for your business

Running large open-weight models locally is attractive for companies that cannot send code or customer data to a cloud API. FreeToken suggests that a single well-equipped workstation with a lot of RAM can serve models that previously needed a multi-GPU server, at speeds usable for interactive work. Teams already experimenting with llama.cpp or Ollama can test it against their own workloads, since it speaks the same API formats. The published numbers come from the authors, so independent benchmarks on your own hardware are worth running before any purchase decision.

Source: [Wccftech](https://wccftech.com/uc-berkeley-freetoken-753b-single-gpu/), [MarkTechPost](https://www.marktechpost.com/2026/08/23/meet-freetoken-an-edge-native-moe-serving-engine-that-runs-753b-glm-5-2-on-a-single-workstation-gpu/), [FreeToken on GitHub](https://github.com/FlashML-org/FreeToken)
