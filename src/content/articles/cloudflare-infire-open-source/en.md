---
title: "Cloudflare opens the code of Infire, its Rust engine for running AI models"
description: "Infire beat SGLang in Cloudflare's own test with Kimi K2.7 Code, yet the company does not plan to use it for new models. The code is free under Apache 2.0."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, programming, ai]
date: 2026-12-28 07:10
image: /articles/cloudflare-infire-open-source/share.jpg
---

Cloudflare has published the source code of Infire, the engine it built in the Rust programming language to run large language models. The announcement by Sven Sauleau appeared on the company's blog on December 11, 2026, and InfoQ covered it on December 26. The unusual part is the message that comes with it. Cloudflare does not currently plan to use Infire for new models.

## What an inference engine does

An inference engine is the software between an AI model and the graphics cards. It loads the model, groups incoming requests and produces the answer piece by piece. How well it does this decides how many users one expensive GPU can serve.

Cloudflare wrote Infire for Workers AI, its service for running models in its own data centres. The aim was to use the graphics cards better and cut the cost of each answer. Infire started with Llama 3.1 8B, and support for Llama 4, Kimi K2.5 and Kimi K2.7 Code followed.

## Fast in a test, behind on features

In a test with Kimi K2.7 Code, Cloudflare measured up to about 44% faster prefill and about 14% faster decode than SGLang 0.5.18, a popular open-source engine. Prefill is the phase in which the model reads the prompt. Decode is the phase in which it writes the answer. The test used machines with eight Nvidia H200 cards each, in an isolated environment. These are the company's own results, and we found no independent confirmation.

Speed did not settle the matter. Infire is a generation behind other engines in its support for newer models and features. Each new model needs work, and keeping up is costly. Cloudflare therefore calls it "a research project" that "should be considered a reference implementation rather than production-ready."

## Reading and writing on separate machines

The most useful part for other developers is probably the split design. Infire can run as three parts: a router, a server for prefill and a server for decode. The two phases load a graphics card in different ways, so each gets its own machines and settings. The intermediate data moves between them over a fast direct connection called RDMA, with the help of the open-source Mooncake project.

Cloudflare says that after Workers AI moved to this kind of split serving, the time per output token fell to roughly a third, measured at the 90th percentile. That is the value nine out of ten measurements stay below.

## What you need to try it

- The code is on GitHub under the Apache 2.0 licence, which also allows commercial use.
- You need the Rust tools, an Nvidia driver and the CUDA toolkit 13.0 or newer.
- There is an HTTP interface compatible with OpenAI's, and a Python interface.
- Infire has no built-in login or access control for its servers. Cloudflare says they should stay on a private network.

## Why it matters for your business

If you want to run a language model on your own servers, Infire is something to learn from and not something to build a service on. Its authors say so themselves. For production, look first at engines that quickly gain support for new models, such as SGLang and vLLM, both of which Cloudflare names as projects it builds on.

There is a wider lesson about in-house software. A company with Cloudflare's resources wrote a faster engine for one model and still found it hard to keep pace with open-source projects. Before you order a custom replacement for a common component, count the yearly maintenance as well as the first version. Custom development pays off where your needs really differ from everyone else's.

Sources: [Cloudflare](https://blog.cloudflare.com/open-sourcing-infire), [InfoQ](https://www.infoq.com/news/2026/12/cloudflare-infire-rust-inference/)
