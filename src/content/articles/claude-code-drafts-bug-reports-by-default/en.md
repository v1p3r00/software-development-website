---
title: "Claude Code drafts bug reports for Anthropic by default"
description: "The feature uses a few hundred tokens per report and can be turned off in /config."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-08 10:00
---

Anthropic's coding assistant Claude Code writes bug reports about itself by default, and uses the user's own tokens to do it. Notebookcheck reported on 7 December that the feature, which Anthropic calls "Claude-drafted feedback," has been switched on since version 2.1.238 in late August.

## How it works

When a tool keeps failing, when Claude cannot help with a request or when a mistake comes up, Claude Code writes a short report on its own and queues it. A card then appears above the prompt offering to send it. Drafts are saved locally in the folder ~/.claude/feedback/drafts/. According to Anthropic's documentation, nothing reaches the company until the user chooses to send it.

The feature drew attention after a developer posting as @game00dev wrote on X that the tool "burns your OWN tokens preparing feedback drafts to Anthropic." Notebookcheck checked the claim and found that it holds up, but that the cost is small. A draft takes a few hundred tokens, which is less than one cent at Anthropic's published Opus 5.5 prices.

## Privacy details

Reports that users send are kept for five years, the same as reports sent with the /feedback command. If a user opens a draft to review it, the full session transcript is attached by default. Sending straight from the card leaves the transcript out.

A GitHub issue opened in September (#92649) argued that a single number key could send a draft, the same keys people use to answer Claude's numbered prompts. That raised the risk of sending a report by accident. The documentation now says users must press 2 twice to send. Notebookcheck noted that Anthropic had not replied on the issue itself. The company has, however, made drafts appear less often for minor mistakes.

## How to turn it off

Drafting can be set to quiet or turned off in Claude Code's /config menu. The feature is already disabled for organisations that use Zero Data Retention or HIPAA settings.

For individual developers the cost is small, but the default matters. Feedback tools that run on by default, use paid tokens and can attach whole session transcripts are worth checking, especially for people who work with private code. Teams that manage Claude Code centrally may want to set the option for everyone.

See the [GitHub issue](https://github.com/anthropics/claude-code/issues/92649) and the [Claude Code changelog](https://code.claude.com/docs/en/changelog).

Source: [Notebookcheck](https://www.notebookcheck.net/Claude-Code-is-spending-your-tokens-writing-bug-reports-about-itself-and-it-s-on-by-default.1470412.0.html), 7 December 2026
