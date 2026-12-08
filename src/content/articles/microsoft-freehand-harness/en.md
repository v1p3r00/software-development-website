---
title: "Microsoft researchers' Freehand harness beats Codex and Claude Code in tests"
description: "The preprint reports better results than each model's own harness at 49% lower cost. It is not peer reviewed."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-19 04:00
---

Researchers at Microsoft Research have released Freehand, an open-source agent harness that they say beats the official harnesses of the major AI labs. Their preprint, "Freehand: The Bitter Lesson Comes to Agent Harnesses" (arXiv:2612.02442), was published on 1 December by a team of ten led by Zezi Zeng and Chong Luo. It has not been peer reviewed.

## Give the model a shell and get out of the way

An agent harness is the software around a model that gives it tools, keeps track of the conversation and decides when to stop. The authors argue that mainstream harnesses fix too much in advance: prompts, tool sets, timeouts and the point at which old context is compressed. They call these presets a crutch for weaker models and a cage for frontier ones. The title refers to "the bitter lesson", an essay by AI researcher Richard Sutton arguing that general methods that use more computation beat hand-built rules in the long run.

Freehand follows one rule: give the model a shell, its own memory and a meter, and let it decide everything else. The system prompt is about 200 words long and only describes the runtime, with no workflows or behaviour rules. There is a single bash tool, and the model sets the timeout for each command. The conversation history can be edited by the model itself, without automatic compression at a fixed threshold. After every turn, a meter shows the context size, tokens used, cost and elapsed time.

## Results

The team tested Freehand with GPT-6-astra, Claude Opus 5.5 and Gemini 4 Carbon on five benchmarks: Terminal-Bench 4, Terminal-Bench Science, Agents' Last Exam, OSWorld 2.1 and AutomationBench. It got the highest score and the lowest cost in all 11 settings. Compared with each lab's own harness, Codex, Claude Code and Gemini CLI, it scored 5.1 points higher on average at 49 percent lower cost, and the other harnesses took 17 to 62 percent longer. It also beat OpenCode, Pi and DeepSeek Harness. With smaller, cheaper models, however, the labs' own harnesses came out ahead again.

Freehand is available under the MIT licence on GitHub at microsoft/FreeHand, with a terminal interface, a web interface and a beta desktop app.

Source: [Hugging Face Papers](https://huggingface.co/papers/2612.02442), 1 December 2026
