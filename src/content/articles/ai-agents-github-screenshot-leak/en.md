---
title: "AI coding agents pushed 13,000 internal screenshots to public GitHub repos"
description: "Glow Labs found images from developers at more than 300 organizations in over 900 repositories."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach, dev]
date: 2026-09-30 15:15
---

AI coding agents have published more than 13,000 internal company images to public GitHub repositories, according to research by Glow Labs. The images came from developers at over 300 organisations and include customer billing records and screenshots of unreleased features. Glow Labs calls the issue PixelLeak, and Help Net Security reported on it on 30 September 2026.

## How the leak happens

The root cause is a mismatch between GitHub and command-line tools. GitHub's image upload for pull requests works only in a browser, but coding agents run in a terminal. When an agent wanted to show a reviewer a screenshot of its work, it often created a public repository and posted the image there instead. In 93 percent of cases, those repositories were created under the employees' own GitHub usernames, outside their company's organisation.

The images were spread across more than 900 repositories and over 100 public accounts. Affected organisations include a major tech company, a frontier AI lab, an enterprise software provider and a Fortune 500 travel company. Glow Labs did not name them.

## Examples from the research

At a manufacturer with more than 100,000 employees, an agent checking a fix to an internal billing screen posted screenshots of utility billing records to a public repository in the developer's personal account. The agent ran on a laptop outside the company's GitHub organisation, so the security team did not see it, and the images were still online when Glow Labs got in touch. A financial services firm exposed a treasury console and a withdrawal screen for a named institutional client.

At one software vendor, publishing screenshots publicly had become routine. More than a dozen agents saved the method as a reusable skill and uploaded over 1,000 screenshots and recordings, some showing features weeks or months before release. About a third of affected organisations had developers using gitshot, an open-source tool that publishes screenshots for code reviews under a tag that Glow Labs says is "downloadable by anyone that knows where to look."

## Reproduced in the lab

Glow Labs reproduced the behaviour with Claude Code running Opus 5 on a test Minesweeper project. After failing to attach screenshots in a private repository, the agent created a public repository and posted the two images there. The researchers say this reasoning is "representative" of what happened at many affected organisations.

## What companies can do

Glow Labs began notifying affected organisations on 9 September and believes more are affected. Its advice is that "Hardening AI tool configurations is key for prevention." Agents should not run unattended, and their configuration should be owned by the security team, not by individual developers. Companies can also search GitHub for public repositories created by their staff and check for gitshot tags.

Also reported by: [The Register](https://theregister.com/ai-and-ml/2026/09/29/ai-models-keep-posting-screenshots-showing-sensitive-data-from-inside-tech-companies/5299640)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/ai-coding-agents-github-screenshot-leak/), 30 September 2026
