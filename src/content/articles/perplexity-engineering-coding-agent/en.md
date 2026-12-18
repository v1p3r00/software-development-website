---
title: "Perplexity launches a coding agent that can switch AI models in the middle of a task"
description: "Perplexity for Engineering arrives in the Mac app and CLI for Pro and Max users, with model switching, remote machines and agents that keep working."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, programming, ai-agents]
date: 2026-12-18 07:28
image: /articles/perplexity-engineering-coding-agent/share.jpg
---

Perplexity has released Perplexity for Engineering, an AI coding agent that runs in the company's Mac app and in the Perplexity command line tool. The launch on 17 December 2026 marks a clear move by the search company into software development tools. Its main pitch is flexibility: engineers can switch between AI models from different providers in the middle of a task without losing its history.

"Perplexity is now a coding agent," chief executive Aravind Srinivas wrote on X on the day of the launch.

## Built and tested in house

Perplexity says the tool is not new inside the company. Its engineers already use it heavily, and Srinivas said 80% of the company's pull requests in the first week of December came through it, according to 9to5Mac.

The company had earlier described how two engineers used hundreds of AI agents over two months to build the core of CobbleDB, the database that serves web content for Perplexity search. The agents flagged backup and restore problems, wrote tests and prepared fixes, while the engineers decided what shipped. At the time Perplexity called the tool "an internal system that operates a swarm of coding agents." It now says that system was Perplexity for Engineering. Per the company, CobbleDB cut its median page batch read time from 31.4 ms to 5.6 ms.

## Model switching and pairing

All models run inside the same harness, which Perplexity calls Code Mode. Engineers can use models from any frontier provider and switch between them from one message to the next. The task keeps its full history when the model changes. Two models can also work as a pair, with one writing code and the other reviewing it.

Perplexity cites results on the Artificial Analysis Coding Agent Index, where its CLI scored 60.2 with Gemini 4 Carbon writing code and Claude Opus 5.5 reviewing it. The company says those two models scored 55 and 58 in their providers' own tools. It also claims lower API costs than OpenAI's Codex and Anthropic's Claude Code in its own tests. These are the vendor's figures, not independent measurements.

## Agents on other machines

Agents do not have to run on the same computer. A feature called Connected Devices links a laptop, a workstation or remote Linux and GPU servers, and existing SSH configs can be imported. A developer can start a task on a MacBook, close the lid and leave an agent working elsewhere.

Perplexity also introduces Teammates, persistent agents that handle long assignments. They check in, report progress and ask for approval before consequential actions. Work can be handed off in Perplexity or Slack, and tasks started on the Mac or in the terminal can be tracked from the web, Slack, iOS or Android, including diff review.

## Availability

Perplexity for Engineering is included in all Pro and Max plans. The CLI runs on macOS and Linux. Windows support is not mentioned. Users can migrate chats, skills and remote MCP servers from Claude Code or Codex. An enterprise version adds identity, governance and resource controls and a shared model-agnostic budget.

## Why it matters for your business

- **Less vendor lock-in.** Switching models inside one tool lets teams compare providers on real work instead of committing to one.
- **Existing subscriptions may cover it.** Companies already paying for Perplexity Pro or Max can trial the agent without a new contract.
- **Governance needs attention.** Agents that keep working on remote servers after a laptop closes need clear rules on access, approvals and code review.
- **Treat benchmarks with care.** The headline numbers come from Perplexity, so a short internal pilot is the safer basis for a decision.

## What comes next

The coding agent market already includes Claude Code, Codex and Cursor. Perplexity's bet is that a model-neutral tool is attractive to teams that do not want to pick a single AI vendor. Independent tests and enterprise uptake will show whether that holds.

Source: [9to5Mac](https://9to5mac.com/2026/12/17/perplexity-for-engineering-mac-ai-coding-agent/), [Perplexity](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)
