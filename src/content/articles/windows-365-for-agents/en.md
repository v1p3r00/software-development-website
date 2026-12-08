---
title: "Windows 365 for Agents gives AI agents managed cloud PCs"
description: "Builders do not have to run the infrastructure."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, windows, ai]
date: 2026-02-24 14:15
---

Microsoft is offering Windows 365 for Agents, a service that gives AI agents their own managed cloud PCs to work in, so companies can run copilots, agents and automated workflows in Windows without looking after the machines themselves. Help Net Security described the service on 24 February 2026, based on a Microsoft blog post and comments from the product team.

## Cloud PCs for software, not people

Windows 365 has so far delivered cloud PCs to human users. The agent version runs on Azure virtual machines, is managed with Microsoft Intune and is secured with Microsoft Entra ID. Agents draw machines from shared pools that can be grouped by team or workload. Capacity can be set up in advance or scheduled to follow demand.

Microsoft uses a check-in and check-out model. An agent takes a cloud PC for a task and hands it back when it is done, and billing is based on usage. Computer-using agents read the screen with AI vision, plan their steps and adjust when an interface changes, which lets them work with applications that have no API.

## Control and audit

Human-in-the-loop controls let a person take over a session, for example to make a decision or type in credentials, and then hand control back to the agent. Each agent gets its own Microsoft Entra Agent ID with cryptographic credentials, and audit logs keep agent activity apart from human activity. Connections are outbound only and use STUN and TURN, so no inbound ports need to be opened.

"Windows 365 is designed to support a broad spectrum of agent solutions, operating systems, and data access controls," said Elaine You, product manager for agentic AI at Microsoft.

## Background

Microsoft first showed Windows 365 for Agents at its Ignite conference in November 2025 as a public preview. In that announcement it named outside agent makers such as Manus AI, Fellou, Genspark, Simular and TinyFish, and its own tools including Copilot Studio computer use and Researcher with Computer Use in Microsoft 365 Copilot. According to the November post, the platform supports Windows, Linux and browser-based environments, and Copilot Studio customers get 50 free hours of cloud PC pool usage.

For IT teams the main point is that agents running on company systems can be handled with the same tools as employee devices, with policies, identities and logs in one place.
Also reported by: [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-365-for-agents-unlocks-secured-scalable-ai-automation/4468107)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/02/24/microsoft-windows-365-for-agents/), 24 February 2026
