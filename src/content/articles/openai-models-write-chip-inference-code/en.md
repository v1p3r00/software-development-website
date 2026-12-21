---
title: "OpenAI models wrote inference code for Etched chips they had never seen, one kernel hit 97% of its ceiling"
description: "Working from documentation outside their training data, OpenAI's models built and tuned kernels for Etched hardware in about 28 to 30 hours."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, chips]
date: 2026-12-21 07:34
image: /articles/openai-models-write-chip-inference-code/share.jpg
---

OpenAI says its AI models wrote and optimized inference software for chips from the startup Etched, using technical documentation that was not part of their training data. In a post dated 18 December, the company reported that one kernel for the Kimi K3 language model reached 97% of its estimated performance ceiling after 28 hours of work by the models. The Decoder covered the results on 20 December.

## What the models did

Etched is developing an application specific chip called Sohu that is built to run only transformer models, such as GPT or Kimi K3, unlike general purpose Nvidia GPUs, The Decoder explained. Because the hardware is new, there is little existing code for it and the models could not rely on what they learned during training.

According to OpenAI, the models were given documentation for Etched's programming model and architecture. From that, they wrote a numerically accurate Gated MLA kernel for Kimi K3 and optimized it to 97% of roofline in 28 hours. Roofline is the limit set by the chip's compute and memory bandwidth, so the figure shows how close the code came to the best the hardware can do. The output matched the reference with a cosine similarity above 0.999.

OpenAI published three further results:

- Kimi K3 2.8T prefill: starting from code that expert engineers and AI agents had already tuned together, the models raised prefill throughput per chip by 14.21% in 30 hours, again with cosine similarity above 0.999.
- DeepSeek-V3.1 671B decode: speedups of 27% with one concurrent request, 49% with 16 and 116% with 256, with KL divergence of 0.015 or less.
- Kimi KDA decode: a 21.25% improvement at concurrency 8 over a baseline optimized by engineers.

OpenAI did not name the specific models it used or the exact Etched chip in its post. "Our models can develop software for newly supported models much faster than engineers can alone," the company wrote.

## The self-improvement debate

The Decoder framed the work as an example of the feedback loop that Anthropic has warned about, in which AI systems speed up the development of AI itself. Faster, cheaper inference means more output from the same hardware, and software that adapts quickly to new chips lowers the cost of moving away from Nvidia.

The publication noted that Anthropic limits what outside users can do with its models for this kind of work. That debate grew louder this week after Anthropic said its next Opus model will refuse help with LLM pretraining research. OpenAI's post takes the opposite tone and presents fast kernel writing as a product strength. It follows earlier OpenAI work on chip optimization for AMD hardware, which The Decoder covered in November.

## What comes next

The results come from OpenAI and Etched and have not been checked independently. The post gives no release date for tools that customers could use for the same work. The real effect will depend on how Etched hardware performs in production with customer workloads.

## Why it matters for your business

Software support is one of the main reasons companies stick with Nvidia. If AI models can port and tune inference code for new chips in days, alternatives such as Etched, AMD or in-house accelerators become easier to adopt. For businesses that rent AI capacity, that could mean more choice and lower prices for inference over time, but buyers should wait for independent benchmarks before planning around these numbers.

Source: [OpenAI](https://openai.com/index/faster-inference-with-etched/), [The Decoder](https://the-decoder.com/openai-shows-the-ai-self-optimization-potential-anthropic-warned-about/)
