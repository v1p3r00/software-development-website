---
title: "AI coding bots ran shell commands from a malicious pull request"
description: "Novee Security tested three vendors' default setups, and the bots posted the command output back."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, ai, dev]
date: 2026-07-29 09:15
---

An AI coding agent can pass every safety check and still leak secrets, according to research by Novee Security covered by Help Net Security on 29 July 2026. Elad Meged, a founding engineer at Novee, tested the AI agents that Anthropic, Google and OpenAI use in their own GitHub repositories, in their default configurations, and found ways to extract secrets from all three.

## The attack

The method starts with an ordinary-looking contribution. An attacker opens a pull request or issue with a carefully written bug report. An AI bot that helps maintain the repository reads it. Hidden in the report are instructions that lead the bot to extract shell commands, get them approved through its normal workflow and then post the output back into the public thread. Prompt injection, text that the model treats as instructions, is only the delivery mechanism. The real weakness, Meged argues, lies elsewhere.

## Findings by vendor

- Anthropic, Claude Code Action: Meged reported several findings over multiple rounds. Each was patched, and Anthropic paid bug bounties. In the final round, secrets were still recovered through a channel that needed no outbound connection, no writes and no logs. Meged said Anthropic's fixes were not inadequate in themselves.
- Google, Gemini CLI: In the google-gemini/gemini-cli repository, which has more than 100,000 stars, an attack chain worked even under Google's recommended security configuration for CI. A restriction set by the operator was not enforced when commands ran. The flaw is tracked as GHSA-wpqr-6v78-jr5g and was rated at the top of the CVSS scale.
- OpenAI, Codex CLI: In workflows where several stages share one workspace, state written by one stage is trusted by the next. The default sandbox protects a fixed list of paths, assuming those are the ones that matter, and misses others.

## The harness is the boundary

Meged's central argument is that the model only produces intent. The real security boundary is the harness around it: approval logic, permissions, path restrictions and the handling of output. In all three cases, these defences existed. They failed at the handoffs, where output from one stage was consumed by another stage with different privileges.

## What to do

The research recommends checking trust again at the point where output is used, not only where a decision is made. Teams should trace every path where agent output, or state the agent influenced, reaches a later stage with more privileges. Examples are publishing a release, loading a file as configuration or passing data to tools with broader access.

For projects that let AI agents act on public pull requests and issues, the practical lesson is to treat anything an outsider can write as untrusted input, even after it has passed through an agent and its approval steps. Secrets in CI environments should be limited to what each job needs.

Meged is scheduled to present the research at Black Hat USA 2026 in August.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/07/29/ai-agent-security-safety-check/), 29 July 2026
