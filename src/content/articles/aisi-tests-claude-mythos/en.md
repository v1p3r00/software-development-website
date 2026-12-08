---
title: "UK AI Security Institute tests Claude Mythos Preview's attack skills"
description: "It beats earlier models but cannot reliably breach hardened networks alone."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, ai, research]
date: 2026-04-14 18:15
---

The UK's AI Security Institute (AISI) has tested Anthropic's Claude Mythos Preview and found that its cyber attack capabilities go beyond those of any previously available model. The institute also found clear limits: the model cannot yet reliably attack well-defended networks on its own. Help Net Security reported the results on 14 April 2026.

## What AISI tested

The institute ran the model through capture-the-flag (CTF) challenges and multi-step attack scenarios. On expert-level CTF tasks, AISI said that "Mythos Preview succeeds 73% of the time." According to AISI, no model could complete such tasks before April 2025.

The hardest test was "The Last Ones" (TLO), a simulated attack on a corporate network with 32 steps, from initial reconnaissance to full takeover. AISI estimates that a human expert would need about 20 hours for it. Mythos Preview was the first model to complete it from start to finish, succeeding in 3 of 10 attempts.

## The limits

AISI pointed out that the test environment was easier than most real networks. There were no active defenders, no defensive tools and no consequences for setting off alerts. "This means we cannot say for sure whether Mythos Preview would be able to attack well-defended systems," the institute said.

What the tests do show is that the model can autonomously attack a small, poorly defended system once an attacker has gained initial access. AISI's advice to organisations focuses on basics: install security updates, control access, configure systems securely and keep logs.

## Anthropic's restricted release

Anthropic introduced Claude Mythos Preview in early April 2026. The company says the model is very good at finding overlooked bugs and vulnerabilities in operating systems, software, web applications and cryptography libraries. Because criminals could use it to find zero-day vulnerabilities and build exploits, Anthropic is not releasing it publicly.

Instead, it launched Project Glasswing, a selective programme that gives early access to major technology, cybersecurity and financial companies, the Linux Foundation and 40 organisations that build or maintain critical software infrastructure. The aim is to let defenders find and fix flaws before attackers gain similar tools.

Anthropic also warned that patching has to get faster. "Software users and administrators will need to drive down the time-to-deploy for security updates," the company wrote.

## Why it matters

The AISI results give an independent measure of a frontier model's offensive cyber skills. They show strong performance on structured tasks, and they also show how much the test conditions matter: networks with active defenders were not part of the evaluation.

Also reported by: [Anthropic red team blog](https://red.anthropic.com/2026/mythos-preview/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/04/14/claude-mythos-test-attack-capabilities-limits/), 14 April 2026
