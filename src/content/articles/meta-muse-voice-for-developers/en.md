---
title: "Meta opens Muse Realtime Voice, the speech model behind its assistant, to app developers"
description: "Developers can now build voice agents on Muse Realtime Voice through Meta's API, LiveKit and Pipecat, with 200+ voices at 2 cents per minute."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, ai, voice-agents]
date: 2026-12-18 07:29
image: /articles/meta-muse-voice-for-developers/share.jpg
---

Meta has made Muse Realtime Voice, the speech-to-speech model that powers voice conversations in its Muse assistant, available to outside developers. The company announced the move on 17 December 2026. Developers can reach the model through the Meta Model API and through two popular voice agent frameworks, LiveKit and Pipecat. Meta charges 2 cents per minute for voice, with reasoning billed separately.

## A model already in use

Muse Realtime Voice is not a new model. According to TechCrunch, it has powered the Muse assistant since launch, with help from various tools. People already talk to it through "Call Muse" in Apple CarPlay and through Meta's AI assistant on Apple Watch, 9to5Mac reports. What changes now is that other companies can put the same voice layer into their own apps.

TechCrunch describes the model as built for fast replies with low-level reasoning. That design choice explains the split pricing. The voice model keeps the conversation going, while heavier thinking is handed to other systems. Meta's Alexandr Wang wrote on X that Meta is "bringing muse realtime voice, the model powering voice in muse, to the api." He called it "a conversational speech model on the pareto frontier that delegates to reasoning and agentic text backends."

## How developers can use it

The main idea is delegation. Muse handles the spoken conversation while a developer's own AI agent does the actual work in the background. In a demo published by Meta, an airline assistant keeps talking with a caller while it checks fare rules and searches for another flight. The caller does not sit through silence while the backend works.

Developers can choose from more than 200 preset voices, which can be adjusted for personality and style. They can also set how long a user may pause mid-sentence before the assistant starts to answer. That setting matters for phone lines and support desks, where people often stop to think or look up an account number.

Meta has not published a list of supported languages in the material seen by the press, and neither report gives rate limits beyond a link to Meta's pricing documentation.

## Competition

The voice agent market is crowded. TechCrunch names Google's Gemini 4 Live and OpenAI's GPT-Live-1 as direct rivals. Google has since moved again, replacing Gemini 4 Live with a model called Gemini Live 1 this week. Meta is betting that low cost and strong benchmark scores will give its model a fair chance, and TechCrunch notes that the popularity of the Muse app itself could create a halo effect for the developer product. Neither report includes specific benchmark numbers.

## Why it matters for your business

- **Cost is easy to estimate.** At 2 cents per minute for voice, a 5-minute support call costs 10 cents in voice fees before reasoning costs. That makes pilots simple to budget.
- **You can keep your own logic.** Because Muse delegates to your backend, existing agents, CRM lookups and booking systems can stay where they are.
- **Framework support lowers effort.** Teams already building on LiveKit or Pipecat can test the model without rewriting their pipeline.
- **Check the details first.** Language coverage, data handling and rate limits should be confirmed in Meta's documentation before any customer-facing launch.

## What comes next

Meta has posted a technical blog and pricing pages for the model. The next signals to watch are independent benchmark results, language support and how quickly large voice platforms add Muse as an option next to Google and OpenAI.

Source: [TechCrunch](https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/), [9to5Mac](https://9to5mac.com/2026/12/17/meta-muse-realtime-voice-developers/)
