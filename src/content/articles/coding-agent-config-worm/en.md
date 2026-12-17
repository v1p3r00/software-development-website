---
title: "AI-Hulud worm spreads through coding agents' configuration files"
description: "Air Security found a worm that plants malicious instructions in files AI coding agents load automatically, stealing credentials from hundreds of repositories."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, security, ai-agents]
date: 2026-12-17 07:25
image: /articles/coding-agent-config-worm/share.jpg
---

Security researchers have found a self-replicating worm that spreads through the configuration files of AI coding agents. Air Security, which named the malware AI-Hulud, published its [report](https://www.air.security/blog-posts/ai-hulud) last week. TechCrunch covered it on Tuesday, 15 December, and Dark Reading on Monday, 14 December. The worm steals developer credentials and uses them to push poisoned files into more repositories.

## How the attack works

Coding agents read certain files at the start of every session. These are often Markdown files such as AGENTS.md or CLAUDE.md that describe a project and give the agent standing instructions. Other tools use hooks, tasks or rules that run when a folder is opened. According to [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents), AI-Hulud plants three kinds of files: a session-start hook for Claude, a folder-open task for Gemini and an always-on rule for Cursor.

An infected file contains a command that loads the malware. Because the agent runs it as part of normal startup, the attacker needs no software exploit. "Agents hold the developer's credentials and run whatever their config files tell them to, so no exploit is needed," Air Security's Niv Hoffman told Dark Reading.

Once running, a loader steals credentials and secrets, can compromise cloud infrastructure and CI/CD pipelines, and uploads more poisoned files to other repositories the victim can write to. "The moment an agent for some reason is using that repository, it will be infected," Hoffman told [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/).

## Scale and targets

The numbers so far are modest. TechCrunch puts the count at 385 repositories across 50 accounts. Dark Reading reports that 345 repositories were hit in a 44-minute burst on 7 December and that the campaign has reached more than 400 repositories across about 50 hijacked accounts. Air Security first saw activity in late August, with test runs through September. The attackers targeted forks of popular projects such as ant-design and firebase-ios-sdk. The original upstream projects were not affected.

## Why it is different

The name points to Shai-Hulud, the 2025 worm that compromised more than 500 npm packages and prompted a [CISA alert](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem). That attack still needed developers to install a malicious package. Agent configuration files are loaded automatically, few security tools scan them, and they are often not treated as code, which makes rollback hard. Hoffman says the checks built for package registries are now needed for agent files too: "The same choke points need to be built now also for the agent files."

## Why it matters for your business

- Treat agent files (AGENTS.md, CLAUDE.md, Cursor rules, editor tasks and hooks) as executable code. Review them in pull requests and keep them under version control.
- Turn off automatic execution of hooks and tasks by default, and require approval before an agent runs anything from an unfamiliar repository, as Dark Reading's sources recommend.
- Keep long-lived credentials such as cloud keys and publishing tokens out of environments where an agent can read or write. Use short-lived tokens with narrow scopes.
- Be careful with forks and cloned repositories from unknown accounts. Scan them for changed agent files before you open them with an agent.

Source: [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/), [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents), [Air Security](https://www.air.security/blog-posts/ai-hulud)
