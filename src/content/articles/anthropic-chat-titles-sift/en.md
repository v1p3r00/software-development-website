---
title: "Anthropic says it wrongly sent Claude chat titles to a fraud-detection vendor for two and a half years"
description: "Sift received the titles of chats, projects and artifacts from June 2024 to December 2026. Anthropic says full conversations were not shared."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, ai, privacy]
date: 2027-01-02 07:47
image: /articles/anthropic-chat-titles-sift/share.jpg
---

Anthropic has disclosed that it mistakenly shared the titles of Claude chats, projects and artifacts with Sift, an outside company it uses to detect fake accounts and fraud. On the web and in Claude Desktop, the sharing ran from June 2024 to December 2026 and covered all plans. The Hacker News reported on the disclosure on January 1, 2027.

[Anthropic's post on X](https://x.com/anthropicai/status/2138823724597948788)

"Sift doesn't need all this data, and we shouldn't have sent it," the company says. According to Anthropic, full conversations were not shared, and Sift has said that it does not use the titles to train its models.

## What was sent

Claude creates most chat titles automatically as a short summary. They can still be revealing, because a title may repeat words from the prompt, and users can also write their own.

Anthropic's support page names two more kinds of data:

- **Page addresses.** If someone opened Claude from a link with a pre-filled prompt, the address may have included that prompt. On Claude Console, addresses may have contained search text, usage filters or the start of a prompt from a shared Playground link.
- **Location.** In limited cases Sift may have collected the location of a phone. This concerns app versions released between September 2025 and July 2026, and only users who had given the app access to location.

## Which products are affected

The support page lists these periods for titles:

- Claude on the web and Claude Desktop: June 2024 to December 2026
- Claude Code on the web: January to May 2026
- Claude Code in Claude Desktop: January to December 2026
- Claude Duet on the web and in Claude Desktop: September to December 2026

Titles were not shared from the Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, Claude Code in the terminal, Claude Desktop in third-party mode or Claude for Government.

## How it came to light

According to The Hacker News, AI researcher David Bellamy found a third-party fraud tracker in Claude. It was sending Sift the account ID, hardware information, chat addresses and readable conversation titles.

The disclosure came days after another privacy dispute. Anthropic had removed [a device check from Claude Desktop](/articles/claude-desktop-device-check/) that outside developers had discovered. CTO Rahul Patil apologized for both cases on LinkedIn and said the company plans to publish privacy principles and audit what it collects.

## What is still open

Anthropic says it is fixing the problem for all users and that Sift is working with it to delete the data promptly. The company is also auditing what it shares with all its other vendors. The investigation continues, and the support page will be updated if more sharing is found.

The sources we read do not say how many users were affected or when the deletion will be finished.

## Why it matters for your business

A title such as a client's name or the subject of a contract can be confidential even without the conversation behind it. If your team uses Claude on the web or in the desktop app, these steps are sensible:

- Update the iOS or Android app to version 1.260709 or later.
- Refresh open Claude tabs in the browser and restart Claude Desktop.
- Look through old chat and project titles for names of clients or people. If you find personal data, ask whoever handles data protection at your company whether the case has to be documented.
- Keep confidential names out of titles in any online tool.

If you connect to Claude only through the API or one of the listed cloud providers, Anthropic says your titles were not part of this.

Source: [Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider), [The Hacker News](https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html)
