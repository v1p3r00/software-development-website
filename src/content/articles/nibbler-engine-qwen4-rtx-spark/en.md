---
title: "Independent 8 MB engine Nibbler runs Qwen4-35B at up to 1,249 tokens per second on RTX Spark laptops"
description: "Nibbler 0.4.2 averages 411 tokens/s on coding tasks with Qwen4-35B-A3B on Windows on Arm laptops with NVIDIA's RTX Spark, several times llama.cpp's speed."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, ai, llm, nvidia]
date: 2026-12-19 07:04
image: /articles/nibbler-engine-qwen4-rtx-spark/share.jpg
---

An independent developer has built a small inference engine that runs Alibaba's Qwen4-35B language model locally on Windows on Arm laptops at speeds well above the popular llama.cpp. Nibbler 0.4.2, an 8 MB engine written in C++ and CUDA by Helge Keck, averaged 411 tokens per second across 15 coding tests and peaked at 1,249 tokens per second when rewriting a file, Wccftech reported on December 18, 2026. The engine targets laptops with NVIDIA's RTX Spark (N1X) processor and is published as open source under the MIT licence.

## The model and the hardware

Nibbler runs Qwen4-35B-A3B, a hybrid Mixture-of-Experts model. According to Wccftech, it has 57 billion parameters in total, with a 35 billion parameter text backbone, but only 3 billion parameters are active for each token. The model also includes a roughly 20 billion parameter n-gram embedding table, a 2 billion parameter Multi-Token Prediction (MTP) module and a context window of one million tokens.

The engine uses NVIDIA's own 4-bit NVFP4 release of the model, nvidia/Qwen4-35B-A3B-NVFP4, without re-quantising the weights or adding a dequantisation step. The benchmarks were run on a Surface Laptop Ultra with 128 GB of unified memory, at least 32 GB of it assigned to the GPU. Nibbler requires Windows 11 on Arm, an RTX Spark chip and NVIDIA driver 616.41 or newer. It does not run on x86 PCs or on discrete GeForce RTX graphics cards. The model download is about 45 GB.

## The numbers

The project's GitHub page compares Nibbler with another engine, Basalt 0.8.0, and with llama.cpp build b13358, using C++, C# and JavaScript tasks measured on December 17. Selected results in tokens per second:

- Writing new code: Nibbler 224 to 257, Basalt 149 to 166, llama.cpp 57 to 58
- Rewriting a whole file: Nibbler 563 to 1,249, Basalt 291 to 358, llama.cpp 74 to 81
- Editing a file: Nibbler 543 to 575, Basalt 284 to 314, llama.cpp 77 to 81
- Prose: Nibbler 128 to 160, Basalt 77 to 91, llama.cpp 40 to 48
- Prefill of a 32K prompt: Nibbler 7,867, Basalt 7,198, llama.cpp 2,547
- Prefill of a 1M-token prompt: Nibbler 5,093, Basalt 4,051, llama.cpp out of GPU memory
- Eight requests at once: Nibbler 572, Basalt 481, llama.cpp 134

The "up to 15x" claim in Wccftech's headline matches the best case, file rewriting, where 1,249 tokens per second compares with llama.cpp's 74 to 81. In everyday tasks such as writing new code or prose, the gap is about three to four times.

## Where the speed comes from, and the caveats

Much of the throughput depends on the MTP module, which drafts several tokens ahead for the main model to accept or reject. Wccftech reports acceptance rates of 73 to 76% for rewriting and refactoring, but only 34 to 45% for original prose. That is why rewriting a file is so much faster than writing something new. Readers "shouldn't expect a throughput of 1,249 tokens per second on every prompt," the site warns.

The developer also published accuracy figures. Measured against Qwen's original BF16 model, Nibbler 0.4.2 has a mean KL divergence of 0.064 on prose and 0.027 on code, and picks the same top token 89.8% and 95.7% of the time. llama.cpp with the same NVIDIA weights scores 0.076 and 0.030, with 88.8% and 95.7%. In other words, the speed gain does not come at a visible cost in output quality, at least on these measures.

## How it is used

A companion desktop app, Nibbler App 0.3.0, installs the server, loads and unloads the model and shows live speed. The server exposes the model locally under the name qwen4-35b-a3b-nibbler, so coding tools can connect to it. The app has no cloud service and no account, and it goes online only to download the server and model and to check for updates.

## Why it matters for your business

Running a capable coding model locally removes per-token API costs and keeps source code on the developer's machine, which matters for companies with strict data rules. Nibbler shows that the new Arm-based RTX Spark laptops can serve such a model at speeds that feel interactive. The catch is narrow hardware support and the fact that this is a one-person project, so teams should test it before relying on it in production work.

Source: [Wccftech](https://wccftech.com/custom-c-cuda-engine-nibbler-pushes-qwen4-35b-to-1249-tokens-per-second-on-nvidias-rtx-spark-windows-on-arm-laptops-up-to-15x-faster-than-llama-cpp/), [GitHub: Nibbler App](https://github.com/HelgeMagnusKeck/Nibbler-App)
