---
title: "TU Eindhoven's AI agents re-check a whole neuromorphic chip design in under three hours on its own supercomputer"
description: "Researchers used AI agents running open-weight models on the Spike-1 cluster to design and verify a brain-inspired RISC-V chip. Tape-out is planned for early 2027."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Silicon wafer with rainbow reflections"
coverCredit: "Photo: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-news, hardware, ai]
date: 2026-12-11 07:15
image: /articles/tu-eindhoven-ai-chip-verification/share.jpg
---

Researchers at Eindhoven University of Technology (TU/e) in the Netherlands have designed a complete brain-inspired chip with AI agents helping at every step, from the logic description to the final manufacturability checks. After each design change, the agents can re-verify the entire chip in under three hours, a job that the university says typically takes a specialist months. TU/e announced the work on Thursday, 10 December, and Wccftech reported on it the same day.

The agents ran on Spike-1, TU/e's own AI supercomputer, using open-weight models rather than commercial cloud services. That way, sensitive design data never left the university's environment. The project is led by Federico Corradi, associate professor of neuromorphic computing at TU/e, together with the Eindhoven AI Systems Institute (EAISI). According to the university, the work will be recognized at an international chip conference next week.

## A chip that is hard to check

The chip is a RISC-V system-on-chip that combines a small RV32I processor core with an on-chip asynchronous spiking neural network accelerator, a 64 by 64 by 64 spiking tile. It is built on IHP's 130-nanometre SG13S process and is meant for fast, low-power AI close to where data is collected, such as audio processing, event-based sensors and biomedical signal monitoring.

Neuromorphic chips imitate the brain by sending short electrical pulses, or spikes, only when there is new data to process. That makes them more energy-efficient than chips that run on a fixed clock, but it also makes them hard to design and especially hard to verify, because there is no steady clock to structure the timing.

The design has passed design-rule checks (DRC) and layout-versus-schematic (LVS) checks, as well as a gate-level timing simulation across three manufacturing corners, which tests speed and reliability under different production conditions. The chip has not been fabricated yet. Tape-out, the moment the final design goes to the foundry, is planned for early 2027, followed by lab testing.

## What the agents do and do not do

TU/e is careful about the agents' role. They take on tedious, high-volume work, such as searching very long simulation logs for the point where a circuit fails and testing many possible fixes at the same time. Human experts make every critical decision, and Wccftech notes that key architectural choices remain with people. The agents do not yet design better chips than human experts. Whether they will is, in Corradi's words, "an open question, or just a matter of time." The team plans a controlled study to measure how much time the AI-assisted process really saves.

"Designing advanced chips increasingly depends on access to powerful computing resources," Corradi said. EAISI scientific director Wim Nuijten added: "This demonstrates why we invested in advanced computing infrastructure."

## The Spike-1 cluster

Spike-1 consists of four NVIDIA DGX B200 systems with 32 Blackwell GPUs in total. It sits in a data centre in Finland, has been in use since 2025 and is run by the TU/e Supercomputing Center and EAISI. The university says it is among the first to run frontier-quality open-weight models on its own cluster.

The project fits a wider trend. Wccftech points to Google's AlphaChip, which lays out circuit floorplans in hours instead of months, to Nvidia's use of AI tools to improve core GPU circuits, and to reports that OpenAI used its own models with Broadcom to shorten the design of an inference chip to nine months.

## Why it matters for your business

The most transferable part of the project is not the chip but the setup: a modest GPU cluster running open-weight models so that confidential designs never reach an outside AI provider. Companies in engineering, manufacturing or other fields with sensitive intellectual property can use the same approach to apply AI agents to repetitive verification and log analysis work. TU/e's own caution is also worth noting: the time savings are real enough to report, but the university still plans to measure them properly before claiming more.

Source: [TU Eindhoven](https://www.tue.nl/en/news-and-events/news-overview/10-12-2026-tue-designs-a-complete-brain-inspired-chip-with-ai-agents-on-its-own-supercomputer), [Wccftech](https://wccftech.com/ai-agents-on-eindhoven-universitys-supercomputer-now-verify-a-notoriously-hard-chip-design-in-under-3-hours-smashing-a-job-that-takes-human-specialists-months/)
