---
title: "GitHub says Copilot Fusion tops a coding agent ranking at a third of the cost"
description: "On Artificial Analysis' index, Fusion Max scored 60 at 4.13 dollars per task, against 12.61 dollars for Claude Code with Opus 5.5, by GitHub's figures."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, ai, developer-tools, github]
date: 2026-12-09 07:38
---

GitHub says its Copilot Fusion system is now the top-ranked coding agent on an independent benchmark while costing about a third as much per task as Anthropic's Claude Code running Opus 5.5. The company published the results on its blog on 7 December 2026, about six weeks after Fusion became generally available at GitHub Universe in late October.

## What Copilot Fusion does

Copilot Fusion does not rely on a single AI model. It picks and combines models for each step of a coding task. The system grew out of Project HydraFusion, a research preview GitHub ran in September, and it merges that orchestration work with Copilot's automatic model selection. In GitHub's words, "Fusion assigns routine work to efficient models and escalates complex, high-impact turns to stronger ones."

Fusion uses three kinds of workflow. In the single mode, one model handles a step. In the cascade mode, a quality check either accepts a cheaper model's answer or escalates it to a stronger one. In the critique mode, one model reviews another's work. Developers choose an effort level, Standard, High or Max. Administrators can limit which models Fusion may use, set rules per model and decide whether it is the default for their organisation, The New Stack reported at launch.

## The numbers

GitHub's post cites version 2.1 of the Artificial Analysis Coding Agent Index, which tested 17 agents. Copilot Fusion Max scored 60 points, at an average cost of 4.13 dollars per task, 7.7 million tokens per task and 30 minutes per task. Next came Google's Antigravity CLI with Gemini 4 Neon on 59 points at 6.86 dollars. Claude Code with Fable 5.2 scored 58 at 15.47 dollars per task, and Claude Code with Opus 5.5 also scored 58 at 12.61 dollars, using 15.9 million tokens and 66 minutes. Devin Fusion, which mixes Opus 5.5 and GPT-6 Luna, scored 58 at 8.75 dollars.

Against Claude Code with Opus 5.5, GitHub says Fusion Max costs about 67 percent less per task, uses about half the tokens and finishes in less than half the time. On the Terminal-Bench 4.1 leaderboard, Fusion Max reached 71.2 percent, 5.4 points ahead of Claude Code with Opus 5.5 Max or Fable 5.2 Max.

GitHub also shared some internal figures. Switches of the main model fell from 52 to 37 percent of turns in an online experiment. Fusion Max hit a 95 percent prompt cache rate on the index. Using the full conversation history for routing cut user churn by 10.5 percent, at a 7 percent higher cost.

These are GitHub's own reported results, based on a third-party index. The differences in score between the top five agents are only one or two points, while the cost gaps are much larger.

## Availability and pricing

Fusion is available on all Copilot plans. Users update their Copilot client, pick Copilot Fusion in the model picker and choose an effort level. Each underlying model is billed at its standard rate, and paid plans get a 30 percent discount on model costs until the end of 2026.

## Why it matters for your business

For teams that pay for AI coding by usage, the main point is cost. If GitHub's figures hold up in real projects, routing most work to cheaper models could cut agent bills by half or more with little loss in quality. It also shows a shift in the market: the advantage is moving from owning the single best model to deciding which model to use for each step. Companies should test Fusion on their own code before switching, and keep an eye on where the 30 percent discount ends.

Source: [GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/), [AlphaSignal](https://alphasignal.ai/news/github-s-copilot-fusion-tops-coding-agent-rankings-at-one-third-the-cost), [The New Stack](https://thenewstack.io/github-copilot-fusion/)
