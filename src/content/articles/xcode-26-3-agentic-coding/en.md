---
title: "Xcode 26.3 adds agentic coding with Claude and Codex"
description: "Apple deepens its OpenAI and Anthropic integrations."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, developer-tools, apple]
date: 2026-02-03 20:15
---

Apple has released Xcode 26.3 as a release candidate, adding agentic coding tools from Anthropic and OpenAI directly to its development environment. TechCrunch reported on 3 February 2026 that developers can now use Anthropic's Claude Agent and OpenAI's Codex inside Xcode. The release candidate is available to all Apple developers, and a full release through the App Store will follow.

## What the agents can do

Xcode 26, released last year, already offered ChatGPT and Claude as chat assistants. With 26.3 the agents can act on a project themselves. At launch they can explore a project's structure and metadata, build it, run tests and fix errors. They also have access to Apple's current developer documentation, so they can use up-to-date APIs rather than outdated ones from their training data.

The agents break a task into steps and show their code changes visually. A transcript panel shows what is happening at each stage. Xcode creates a milestone every time an agent changes the code, so developers can roll back to an earlier state if they do not like the result.

## Open to other agents

Xcode 26.3 supports the Model Context Protocol (MCP), the open standard for connecting AI tools to applications. That means any MCP-compatible agent can work with Xcode, not only Claude and Codex. Through MCP, agents can discover projects, change files, generate previews and snippets, and look up documentation.

Developers add agents in Xcode's settings and then sign in with their account or enter an API key. A drop-down menu lets them choose which model version to use. According to TechCrunch, Apple said it worked closely with Anthropic and OpenAI on the integration and optimised token usage and tool calling.

## Learning the tools

Apple scheduled a "code-along" workshop on its developer site for Thursday after the announcement, where developers could follow along as the new features were used live.

Source: [TechCrunch](https://techcrunch.com/2026/02/03/xcode-moves-into-agentic-coding-with-deeper-openai-and-anthropic-integrations/), 3 February 2026
