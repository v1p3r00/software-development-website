---
title: "Raspberry Pi AI HAT+ 2 runs language models locally"
description: "The $130 board offers 40 TOPS and 8GB of RAM."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 single-board computer"
coverCredit: "Photo: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-news, hardware, raspberry-pi, ai]
date: 2026-01-15 20:45
---

Raspberry Pi has launched the AI HAT+ 2, an add-on board for the Raspberry Pi 5 that can run small generative AI models locally. The company announced it on 15 January 2026, and OMG! Ubuntu covered it the same day. It costs $130 (£125) and is sold through approved Raspberry Pi resellers.

## What is on the board

The AI HAT+ 2 uses the Hailo-10H accelerator, which delivers "40 TOPS (INT4) of inferencing performance". Unlike the original AI HAT+, it has 8 GB of its own RAM, so models do not have to share the Pi's memory. Raspberry Pi calls it its "first AI product designed to fill the generative AI gap".

For computer vision, such as YOLO object recognition, pose estimation and scene segmentation, performance is "broadly equivalent" to the 26 TOPS version of the first AI HAT+.

## Models at launch

The board supports these language models on a Raspberry Pi 5:

- DeepSeek-R1-Distill, 1.5 billion parameters
- Llama 3.2, 1 billion parameters
- Qwen2.5-Coder, 1.5 billion parameters
- Qwen2.5-Instruct, 1.5 billion parameters
- Qwen2, 1.5 billion parameters

Larger models are promised later. Raspberry Pi's examples use the hailo-ollama server from Hailo's Developer Zone with the Open WebUI front end, for local chat, coding help, translation and describing a camera stream with a vision-language model. The board also supports LoRA fine-tuning of language models, with adapters compiled through the Hailo Dataflow Compiler.

"Performing all AI processing locally and without a network connection, the AI HAT+ 2 operates reliably and with low latency," Raspberry Pi said.

## Price and performance questions

The board works only with the Raspberry Pi 5 and costs more than twice as much as a 4 GB Pi 5. The first-generation AI HAT+ stays on sale at about £68 for 13 TOPS and about £105 for 26 TOPS, but it is not designed for generative AI.

OMG! Ubuntu pointed to a benchmark by Jeff Geerling that found language models ran faster on the Pi 5's own CPU than on the Hailo-10H.
Also reported by: https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/raspberry-pi-ai-hat-2-runs-llms), 15 January 2026
