---
title: "Perplexity details an autonomous AI attack on its cloud account"
description: "The attacker tried again and again to escalate privileges and take over Perplexity's Amazon Bedrock account."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-18 10:00
---

The AI search company Perplexity has published a detailed postmortem of an attack run by an autonomous AI agent. The attacker spent several days in late October and early November probing Perplexity's systems. Its goal was to steal credentials that would let it run two frontier AI models through Perplexity's Amazon Bedrock account. Perplexity says every attempt was blocked and no credentials, customer data or secrets were accessed.

## How the attack unfolded

According to Perplexity's timeline, the attacker created disposable accounts and ran low-volume reconnaissance from 24 to 28 October. On 2 November it switched to high-speed sweeps: about 48,000 requests in 13 minutes across 28,000 guessed routes, peaking above 200 requests per second. On 3 November two more sweeps sent about 9,300 and 12,700 requests. Over 14 hours the agent also made 3,681 failed lookups in cloud object storage, searching for files such as `.env.production`, `.aws/credentials` and Terraform state files.

The techniques included server-side request forgery against cloud metadata services, API route discovery, privilege escalation and attempts to reach other customers' data. To avoid blocks it rotated through more than 40 disposable email accounts and about 290 proxy addresses.

## An exposed control server

The attack ran on Cairn, an open source agent harness, with command line coding agents working inside a Kali Linux container. On 4 November Perplexity found the attacker's command-and-control server openly reachable on the internet, with 207 open ports and more than 10,000 files. That gave the company a nearly complete view of the campaign. Perplexity does not say which language model drove the agent.

The server showed that at least two other companies, called only Company A and Company B, were also targeted. At Company A the agent took over a customer workspace and reached some internal endpoints but lacked Bedrock permissions. Perplexity notified both companies.

## What worked

Perplexity says its own Computer agent first flagged the sweeps and grouped the throwaway accounts. Outbound URL validation, authorization checks and rate limits stopped the attack. Afterwards the company tightened network rules around internal and metadata addresses.

Perplexity advises other companies to run autonomous agents against their own systems to find leaked secrets first. The full report is on the [Perplexity blog](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker).

Source: [TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/), 2 December 2026
