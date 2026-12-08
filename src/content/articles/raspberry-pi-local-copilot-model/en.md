---
title: "A coding assistant runs fully offline on a Raspberry Pi 5"
description: "Martin Woodward's guide runs qwen2.5-coder 1.5B on an AI HAT+ 2 with an OpenAI-compatible API through LiteLLM."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 single-board computer"
coverCredit: "Photo: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-news, maker, electronics, ai]
date: 2026-11-29 05:15
---

GitHub's Martin Woodward has shown how to run the GitHub Copilot command line tool against a small coding model that runs entirely on a Raspberry Pi 5, with no cloud connection. Donald Papp wrote about the setup for Hackaday on 28 November 2026, based on Woodward's tutorial from October.

## The hardware

The setup uses a Raspberry Pi 5 with 8 GB of RAM and the official Raspberry Pi AI HAT+ 2. The HAT carries a Hailo-10H accelerator rated at 40 TOPS for INT4 workloads, with 8 GB of its own memory. Woodward also lists the official 27 W USB-C power supply, an active cooler and a fast microSD card. According to the tutorial, the whole setup "tops out at 25.5W of output."

## The software

The model is qwen2.5-coder in its 1.5 billion parameter version. Hailo's runtime runs the model through hailo-ollama, which offers an Ollama-compatible interface. LiteLLM then translates that into an OpenAI-compatible API, and the GitHub Copilot CLI is pointed at it through environment variables. Both servers can run as systemd services so they start at boot. There is no editor integration: the user connects to the headless Pi over SSH and runs `copilot`.

Hackaday sums up the privacy benefit: the setup makes no remote API calls, and everything runs locally and completely offline.

## How well it works

Neither Hackaday nor the tutorial gives tokens-per-second figures. Hackaday describes the model as running "at a reasonable pace." Woodward is open about the limits. It is "not going to have the same throughput" as cloud models, but in Woodward's view it works surprisingly well for such a small box. For trickier prompts, "you need to be a lot more explicit than you would with a frontier model." The configuration caps prompts at 3,072 tokens and output at 1,024 tokens.

Woodward uses it for quick tasks such as summaries and first drafts, and switches to cloud models for harder work. Other small models also run on the accelerator, including deepseek_r1:1.5b, llama3.2:1b and qwen2.5:1.5b.

## Why it is interesting

A local coding assistant keeps source code on the user's own hardware, which matters for sensitive projects and for working without a connection. The Pi will not replace large cloud models, but it shows how far small models and cheap accelerators have come.

Also reported by [Martin Woodward's tutorial](https://woodwardweb.com/post/2026/10/raspberry-pi-ai-hat-local-models-for-copilot/).

Source: [Hackaday](https://hackaday.com/2026/11/28/copilot-runs-on-raspberry-pi-and-this-time-its-local/), 29 November 2026
