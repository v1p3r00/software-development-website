---
title: "Claude Ship reviews and approves pull requests"
description: "It combines Code Review with two beta agents that can approve changes based on a policy file."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-24 08:00
---

Anthropic has launched Claude Ship in beta. It lets Claude review pull requests, fix them and decide which ones are ready to merge, following rules that each team writes for itself. Claude Ship combines three parts.

Code Review, which is now generally available, checks a pull request against the whole codebase, verifies and sorts its findings and posts them on the pull request. Teams can pick a Quick, Standard or Deep review for each repository. PR Steward, in beta, tries to keep a pull request passing by dealing with failing CI checks, merge conflicts and review comments. It does not approve or merge anything. After each push it comments on what it changed and how to undo it, and developers can steer it with @claude or stop it with @claude stop. Claude Approvals, also in beta, applies an approval policy stored as a file in the repository. It can approve routine changes or require a human to sign off. Anthropic suggests running it in observe-only mode first.

Developers can also start the process with a /ship command in Claude Code. Claude Ship is available on Team and Enterprise plans, for GitHub repositories only, and is billed by token use with spend limits set by admins. It is not available to organisations that use Zero Data Retention or customer-managed encryption keys.

Source: [Anthropic](https://claude.com/resources/articles/introducing-claude-ship), 23 November 2026
