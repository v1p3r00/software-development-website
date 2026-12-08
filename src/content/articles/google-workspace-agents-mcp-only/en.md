---
title: "Google Workspace will let AI agents in only through MCP or the CLI"
description: "From 1 February 2027 agents must reach Workspace data through MCP servers or the CLI. The REST APIs will be closed to them."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-24 04:00
---

Google is changing how outside software and AI agents can reach data in Google Workspace. The Workspace MCP servers and the Workspace command line tool are now generally available, and Google says AI agents will have to use them instead of calling the Workspace REST APIs directly. Technical enforcement of that rule begins on 1 February 2027.

At the same time, the Workspace APIs are getting two usage tiers, starting with Gmail, Drive and Calendar. The Standard tier is free and has published rate limits. Google says more than 99 percent of active developers are on it. The Scaled tier is for projects that need higher limits. From 1 April 2027 it will charge only for use above a daily free allowance. Projects that currently have higher limits and do nothing before that date will fall back to Standard limits at no extra cost.

Projects marked as internal, meaning they are only used inside one Workspace organisation, keep their higher limits as part of the subscription. A new Workspace AI Tools Addendum forbids storing some API data for long periods and using AI agents to scrape Workspace APIs.

Admins can manage agent access under Security, API Controls in the Admin console. There they can require a human to confirm certain actions and view audit logs of what agents did. The change reaches all domains within two weeks.

Source: [Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html), 24 November 2026
