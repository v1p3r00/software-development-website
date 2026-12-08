---
title: "Pipedream takes its service offline after API keys are stolen"
description: "An attacker used a workspace invitation flaw to steal some static API keys. Perplexity disabled its Pipedream connectors."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-08 16:00
---

Pipedream, a platform that connects apps and AI agents to thousands of outside services through APIs, took its whole service offline after an attacker stole some customers' static API keys. The breach also hit Perplexity, which switched off the connectors it runs on Pipedream.

## How the attack unfolded

According to Pipedream's own timeline, the attacker first got into its development environment on 2 December and took a copy of some code. Pipedream detected this the same day and took steps to contain it.

On 3 December the attacker used a separate flaw in Pipedream's workspace invitation system to join a limited number of customer workspaces. From there they extracted some static API keys and made calls to third-party systems on behalf of some end users. Pipedream removed the access, rotated credentials and brought in outside forensic experts.

On 4 December Pipedream saw further attempts to get back in and took the service offline. Its status page listed major outages for its public APIs, backend services, workflows and integrations. It posted a further update on 5 December.

## Who is affected

Pipedream did not give a customer count. It said only a limited number of workspaces were affected and that its logs let it identify which customers were hit. It asked those customers to tell their own affected end users, and said it was asking vendors to revoke the affected end-user API keys.

The difference between key types matters here. Static API keys are long-lived secrets that work until someone revokes them. OAuth tokens, by contrast, are issued through a login flow and can be scoped and expire.

## Perplexity switches off connectors

Perplexity disabled the Pipedream-powered connectors in its Computer product as a precaution. It said it had detected malicious activity involving static API keys stored on Pipedream, but that there was no current sign that users' OAuth tokens were affected. User data and credentials held by Perplexity itself were not compromised, and its web and app services stayed online. The connectors were still disabled in its latest update.

Perplexity advised anyone who had connected static API keys through those connectors to rotate them immediately. The same advice applies to any Pipedream user who stored keys in the platform.

The incident shows a growing risk in AI tools. Agents that act on many services at once depend on integration platforms that hold large numbers of credentials, which makes those platforms attractive targets.

See the [Perplexity incident page](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE). Also reported by [AI Is Going Just Great](https://www.aiisgoingjustgreat.com/e/2026-12-06-pipedream-shuts-down-its-entire-integration-platform-after-breach-exposes-end-users-api-keys-includi).

Source: [AI.info](https://ai.info/news/pipedream-offline-api-key-breach), 7 December 2026
