---
title: "Fleet 5 brings plain-English configuration profiles and an MCP server to open-source device management"
description: "Open-source device manager Fleet 5 generates Apple and Windows profiles from plain English, adds an MCP server and shows AI tools in software inventory."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Office worker at a desk in a quiet office"
coverCredit: "Photo: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-news, open-source, ai, device-management]
date: 2026-12-13 07:06
image: /articles/fleet-5-ai-device-management/share.jpg
---

Fleet, the open-source device management platform, has released Fleet 5, a major version built around AI assistants. The company announced it on Tuesday, 8 December, and says it is generally available now. Administrators can describe the settings they want in plain English and have Fleet generate validated configuration profiles for Apple and Windows devices. 9to5Mac covered the release on Saturday, describing it as AI arriving in Apple device management the same way it arrived everywhere else.

## Describe the setting, get a profile

Configuration profiles are how IT teams push settings such as Wi-Fi, passcode rules, restrictions or security baselines to managed Macs, iPhones and Windows PCs. Writing them by hand usually means clicking through long settings pages or editing XML.

In Fleet 5, the new profile builder takes a description in plain language and produces a profile inside Fleet. On the Windows side it supports configuration service providers (CSPs) and ADMX templates. "In Fleet 5, you type in what you want to happen, and it generates configurations for you in less than 10 seconds," said Mike McNeil, Fleet's CEO and co-founder, in the company's announcement.

## Working with Claude, Copilot and other assistants

Fleet 5 ships a built-in MCP server. MCP, the Model Context Protocol, lets supported AI assistants query Fleet for device information, so an administrator can ask an assistant about the fleet instead of building a report.

There is also a Fleet AI skill that works with assistants such as Claude, Cursor, Codex and ChatGPT, and GitHub and Microsoft 365 Copilot to generate profiles, policies and reports. The skill is included in new GitOps repositories created with the `fleetctl new` command. According to 9to5Mac, administrators can also message a Fleet bot in Microsoft Teams or Slack.

## Tracking AI on employee computers

The release also turns the lens around. Fleet 5 lists AI tools and skills in the software inventory and shows AI agent sessions on individual computers, giving IT teams a view of which AI tools employees actually run.

Fleet also cleaned up its platform. Version 5 simplifies the APIs and GitOps setup and removes deprecated functionality, with a documented upgrade path from Fleet 4. The company will provide security fixes for Fleet 4.96 until 30 June 2027. Fleet says the new features are available in its free version and that it is used by more than 1,300 organizations.

## A word of caution

Fleet cites its own "Road to AI in IT" research, which found that 86% of IT organizations already allow AI-generated output, such as configuration profiles, scripts and troubleshooting recommendations, into production. 9to5Mac notes that review and recovery safeguards have not kept pace, and recommends that a person review every AI-generated configuration profile before it is deployed.

## Why it matters for your business

For small IT teams managing a mix of Macs and Windows PCs, generating profiles from a description can save time, and the free open-source version lowers the cost of trying it. Treat the output like code from a junior colleague: review each generated profile, test it on a small pilot group, and keep profiles in version control through GitOps so you can roll back quickly. Before connecting an MCP server to an AI assistant, decide which device data the assistant may read and check where that data goes. The new AI inventory is worth switching on regardless, since it shows which AI tools are already running on company machines. If you run Fleet 4, plan the move to version 5 before security fixes for 4.96 end in mid-2027.

Source: [9to5Mac](https://9to5mac.com/2026/12/12/ai-is-coming-to-apple-device-management-the-same-way-it-came-to-everything-else/), [Fleet](https://fleetdm.com/announcements/fleet-5-brings-ai-native-device-management-to-the-enterprise)
