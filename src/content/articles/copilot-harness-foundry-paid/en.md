---
title: "Copilot harness in Foundry Agent Service becomes paid"
description: "Microsoft now charges for compute per vCPU-hour and GiB-hour, on top of model and tool usage."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-22 10:00
---

Microsoft has started charging for the Copilot harness in Foundry Agent Service. The harness has been in public preview since 28 October 2026, and its runtime was free until the end of November. From 1 December, billing is based on use. Sandbox compute and memory are charged per vCPU-hour and per GiB-hour, and model calls and separately priced tools are still billed on their own.

The Copilot harness is a managed way to build AI agents that reason, use tools and carry out long tasks. Microsoft runs the agent loop and the sandbox where the agent works. It has four building blocks: reusable skills, tools connected through Foundry or the Model Context Protocol (MCP), delegation to built-in subagents and agent definitions kept in source control. Agents can work with files and code, and tool connections use authentication and approvals that are set up explicitly. Developers pick a supported Foundry model without rewriting the orchestration.

Foundry offers three ways to build: prompt agents without the harness, prompt agents with it, and hosted agents for teams that bring their own framework. During the preview, the harness has to be selected when an agent is created, and existing agents cannot be switched to it later. Agents can be created in the Foundry portal or with the Azure Developer CLI. Microsoft's example is a research agent that uses web search and Code Interpreter, with its skills described in a SKILL.md file.

Source: [Microsoft](https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/), 1 December 2026
