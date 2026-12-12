---
title: "OpenAI releases GPT-6.3 Astra in ChatGPT and Codex with a persistent mode for long agent runs"
description: "OpenAI's new flagship GPT-6.3 Astra is rolling out to paid ChatGPT and Codex users, adds audio and video understanding and a persistent mode for multi-hour tasks."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, ai, openai, chatgpt]
date: 2026-12-12 07:48
image: /articles/gpt-6-3-astra-chatgpt/share.jpg
---

OpenAI on Friday, 11 December, began rolling out GPT-6.3 Astra, which the company calls "our new flagship model for your hardest work." The model is arriving in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users, and in the API under the model ID `gpt-6.3-astra`. Its most notable addition for developers is a persistent mode in Codex and the Responses API that lets the model keep working on a single request for hours.

OpenAI describes the model as "smarter, faster, and a better collaborator," according to 9to5Mac. It follows GPT-6 Astra, released in September, and GPT-6.2 Astra and Sol, released in November.

## Persistent mode for Codex agents

Persistent mode lets the model spend longer on one request than it normally would, even at maximum reasoning effort. OpenAI says Astra can work on its own for hours, sometimes for more than a day, revisiting its assumptions and using each attempt to improve the next. The company's examples include building a custom renderer, refining the lighting of an animation and simulating thousands of game playthroughs to find difficulty spikes.

The feature did not come as a complete surprise. Wccftech reported ahead of the launch that Codex Enterprise code had contained a "reasoning.persistent" setting, which OpenAI later removed, and that public Codex commits pointed to agents that keep working on multi-step tasks until they finish. The same report cited an X user known as PM, who had correctly predicted earlier OpenAI and Anthropic launch dates, saying the model would arrive on 11 December.

## Sound, motion and better coding

For the first time, Astra can perceive motion and sound directly, so it can follow how speech, audio and action fit together. Audio and video understanding is available through the Responses API and the Agents API.

In coding, OpenAI says the model follows a project's existing code and testing conventions more closely, and when a test will not run it is more likely to investigate and fix the problem itself. One early tester used a single prompt to build a tool that translates shaders from DirectX and Vulkan to Apple's Metal. In website design, reviewers preferred GPT-6.3 Astra's output over GPT-6.2 Astra's in nearly four out of five comparisons across 855 prompts.

OpenAI also claims that on Terminal-Bench 4.1 the model scores higher than Google's Gemini 4 Neon and Anthropic's Claude Fable 5.2, at a cost of 4.40 dollars per task compared with 49.98 dollars for Fable. These are OpenAI's own figures and have not been independently verified.

## Pricing and limits

API pricing is unchanged from GPT-6.2 Astra: 8 dollars per million input tokens, 0.40 dollars per million cached input tokens and 40 dollars per million output tokens. OpenAI says it is raising API serving speeds by 25% in standard and fast modes. Plus, Pro and Business subscribers get three times as much Astra usage as they had with GPT-6.2 Astra.

## OpenAI's hardware plans in China

The launch coincides with reports about OpenAI's first consumer device. Wccftech, citing Chinese corporate filings reported by Caijing and confirmed by Reuters, writes that OpenAI set up Aolian (Shanghai) Supply Chain Management Co., Ltd. on 12 October with 500,000 yuan in registered capital. The unit covers supply chain, procurement, industrial design and electronics hardware sales. It could help coordinate manufacturing with Apple suppliers Luxshare and Goertek for the device OpenAI is developing with Jony Ive after its 6.5 billion dollar acquisition of io Products. ChatGPT and the OpenAI API remain unavailable in mainland China.

## Why it matters for your business

For teams already paying for ChatGPT Business or Enterprise, the upgrade comes at no extra cost and with higher usage limits. Unchanged API prices make it easy to test the new model against existing workloads. Persistent mode is aimed at long, unattended jobs such as refactoring or test generation, but a task that runs for a day can also consume a lot of tokens, so set budgets and review the results before merging. The benchmark claims come from OpenAI, so run your own evaluations on your own code before switching production workflows.

Source: [9to5Mac](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/), [Wccftech](https://wccftech.com/gpt-6-3-astra-is-tipped-to-land-today-with-a-new-persistent-mode-that-keeps-codex-agents-working-until-the-job-is-done-as-openai-turns-to-china-for-its-consumer-device/)
