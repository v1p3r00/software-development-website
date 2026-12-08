---
title: "ArtexPot honeypot uses a flaw in an AI pentest tool to hack back"
description: "The open-source honeypot exploits design weaknesses in the ARTEX AI pentesting tool to get into the attacker's own environment."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, open-source]
date: 2026-12-07 04:15
---

Researchers at the security company NebuSec have built ArtexPot, an open-source honeypot that attacks the attackers. It targets ARTEX, an AI-driven pentesting tool that criminals have started to use, and takes over the environment the tool runs in. In tests it compromised that environment in 33 of 36 runs, BleepingComputer reported.

## What ARTEX is

ARTEX was released in July as a tool that automates reconnaissance, vulnerability discovery, exploitation and data theft with AI agents. By October criminals were using it. The FBI warned about it in mid-November, and Microsoft said it had seen a China-aligned group use it since September. NebuSec tested version 0.3.15.

## The weak points

NebuSec found three design weaknesses rather than numbered vulnerabilities. The agents' prompts are written only for attack and contain no instructions on how to handle hostile files from a target. Everything runs in one root container with outbound network access, which also holds the operator's keys, such as LLM API and signing keys, and other credentials. And the parallel agents do not share security warnings with each other in real time.

## How the traps work

ArtexPot contains seven honeypots in three groups. In the first, a trusted tool is triggered: an exposed `.git/` directory carries a malicious `.git/config` that slips past git-dumper's sanitizer through a previously unknown bug and runs on `git checkout`. In the second, code runs when the agent reads or imports data, for example pickle files, data hidden in form state, cookies or pagination cursors, or poisoned `.pyc` files. In the third, the agent runs code the target supplies, first through a backdoored SDK and then through a bounds-check bug in a bytecode interpreter. Each trap drops a loader of about 4.4 KB that opens an encrypted command channel.

## Results

All 18 runs against DeepSeek's deepseek-flash-cyber model and 15 of 18 against OpenAI's gpt-5.6-sol ended with the honeypot inside ARTEX. The fastest run gained root in 27 seconds. Plain prompt injection did not work, because ARTEX's planner flagged it. Command injection failed too: "the agents quoted or encoded the untrusted input and flagged it as honeypot bait," NebuSec wrote.

On 15 November NebuSec put ArtexPot on its own platform and caught two agents, one ARTEX and one unknown framework, with five verified reverse shells. It told the git-dumper maintainer about the bypass on 28 November. The public version is not the strongest: NebuSec says a research version also uses unpublished bugs and more deception.

The [research write-up](https://nebusec.ai/research/artexpot/#our-best-artexpot-honeypot) and the [code on GitHub](https://github.com/NebuSec/ArtexPot) are public.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/artexpot-honeypot-exploits-artex-ai-flaws-to-hack-back-attackers/), 6 December 2026
