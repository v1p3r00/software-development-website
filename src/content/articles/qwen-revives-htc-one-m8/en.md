---
title: "Local Qwen4 AI agent revives a bootlooping HTC One M8 after a decade, Reddit user reports"
description: "A Reddit user says a locally run Qwen4-35B-A3B model with an agent framework repaired a soft-bricked HTC One M8 and restored its Wi-Fi."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Five smartphones side by side"
coverCredit: "Photo: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-news, ai, android, local-llm]
date: 2026-12-13 07:15
image: /articles/qwen-revives-htc-one-m8/share.jpg
---

A Reddit user says a locally run AI model brought a 12-year-old HTC One M8 smartphone back to life after it had been stuck in a bootloop for years. According to a post in the r/LocalLLM community, reported by Wccftech on Saturday, an uncensored version of the Qwen4-35B-A3B model, working as an agent, handled most of the repair while the owner mainly pressed button combinations.

The story is an individual account shared on Reddit. It has not been independently verified, and the report does not list the exact commands or flashing tools used.

## A phone stuck since 2015

According to Wccftech, the HTC One M8 had been caught in an Android 5 bootloop since 2015. The Reddit user, known as u/motsanity, explained that a newer ROM had been flashed over outdated firmware. The result was a soft-bricked phone with constant bootloops and disabled Wi-Fi.

Reviving such a device normally means hunting for old flashing utilities, matching firmware files and following forum guides that may no longer be online. Instead of doing that by hand, the user handed the whole problem to an AI agent.

## Which models and hardware were used

The first attempt used DeepSeek Flash. According to the post, that model refused to download external utilities or paid software tools.

The user then switched to an uncensored Qwen4-35B-A3B Mixture-of-Experts model, quantized to Q4, running on Polystrata and paired with Hermes Agent. The machine had two RTX 5060 graphics cards and 64GB of system memory. Wccftech reports a speed of 75 to 105 tokens per second with a 500K context window, using roughly 45GB of RAM.

The user gave the model the full context of the hardware problem and told it to build custom tools if none existed. A rule in the system prompt instructed the model to check unknown facts online instead of making up steps.

## The result

The firmware was upgraded from Android 4.4.4 to the highest release supported for the M8, and Wi-Fi works again. The owner's role was mostly to put the phone into recovery mode at the right moment. "95% of the time he is doing the work while me sometimes entering recovery mode, sometimes qwen4 does it too," the user wrote, referring to the AI agent.

Wccftech adds that local models of this type can also run on older cards. It mentions that an RTX 3060 can reach about 77 tokens per second with some tweaking, and suggests that local LLMs could help keep decade-old hardware usable as backup devices.

## Why it matters for your business

The case is anecdotal, but it shows how far local models running on consumer graphics cards have come. They can now plan and carry out multi-step technical tasks with tools, without sending data to a cloud service.

- Local models can be useful for repair, diagnostics and legacy system work where data must stay in-house. Test them on non-critical tasks first.
- An agent that can download tools and run commands on a connected device has real power. Run it in an isolated environment, with no access to production systems or sensitive credentials.
- Note the safety rule the user added. Instructing the model to verify facts instead of guessing is a cheap way to reduce made-up steps, but a human should still review commands that write to devices.
- Removing a model's safeguards, as the uncensored version here does, also removes protection against harmful actions. Weigh that before using such models at work.

Source: [Wccftech](https://wccftech.com/htc-one-m8-android-5-bootloop-revived-qwen4-35b-a3b/)
