---
title: "Cursor launches Automations for coding agents"
description: "Agents start on a code change, a Slack message or a timer."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, developer-tools]
date: 2026-03-05 19:45
---

Cursor, the AI code editor, launched Automations on 5 March 2026, a system that starts coding agents automatically when something happens, without a person writing a prompt. TechCrunch reported the launch as an exclusive. "We're introducing Cursor Automations to build always-on agents," the company wrote in its announcement.

## How it works

Automations can run on a schedule or react to events: a Slack message, a new Linear issue, a merged GitHub pull request or a PagerDuty incident. Custom events can be connected through webhooks. According to Cursor's blog post, each run starts a cloud sandbox, follows the user's instructions with the configured MCP servers and models, and checks its own output. A memory tool lets agents learn from earlier runs.

Cursor presents the feature as a way to review and maintain the growing amount of code written by AI agents without a developer having to watch dozens of agents at once. The aim is to move engineers away from a "prompt-and-monitor" routine and call them in only when needed.

"It's that they aren't always initiating. They're called in at the right points in this conveyor belt," Jonas Nelle, who leads engineering for asynchronous agents at Cursor, told TechCrunch. "In the abstract, anything that an automation kicks off, a human could have also kicked off."

## How Cursor uses it

Cursor gave examples from its own work: a security review on every push to the main branch, agents that approve low-risk pull requests, incident response that reads server logs through the Datadog MCP, a weekly summary of code changes posted to Slack, daily pull requests that add test coverage and triage of bug reports into Linear issues. Cursor estimates it runs hundreds of automations per hour.

The idea grew out of Bugbot, an existing Cursor feature that checks each code change for bugs. With Automations, Cursor extended it to deeper security audits and more thorough reviews. "This idea of thinking harder, spending more tokens to find harder issues, has been really valuable," engineering lead Josh Ma said.

The payroll and HR software company Rippling, an early user, runs an agent every two hours that builds a dashboard from notes, pull requests, Jira and Slack.

## Competition

The launch comes as rivals push their own agentic coding tools. OpenAI released a new Codex version in February, and Anthropic added a voice mode to Claude Code in early March. Cursor's position is strong for now: Ramp data shows its market share steady since May 2025, with about a quarter of companies that pay for generative AI subscribing to Cursor in some form, and Bloomberg reported that week that Cursor's annual revenue had passed $2 billion, doubling in three months.

## Availability

Users can create automations at cursor.com/automations or start from a template. Cursor did not publish separate pricing for the feature.
Also reported by: [Cursor blog](https://cursor.com/blog/automations)

Source: [TechCrunch](https://techcrunch.com/2026/03/05/cursor-is-rolling-out-a-new-system-for-agentic-coding/), 5 March 2026
