---
title: "Microsoft details an AI-assisted attack that hit an ISP in minutes"
description: "Attackers linked to CyberStrikeAI reached subscriber records about seven minutes after their first command."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-17 20:00
---

Microsoft Threat Intelligence has described an intrusion at an internet service provider in which attackers used an AI-assisted hacking framework to move through the network in minutes. Subscriber records were queried about 7 minutes after the first recovered command, and web shells were planted on three more servers within 13 minutes. Microsoft published the analysis on 1 December. It did not name the ISP or its country.

## The tool

The attackers used CyberStrikeAI, an AI platform built for authorised penetration testing. The Chinese security firm ThreatBook acquired the open source project in late September 2026 and shut it down after it was abused by threat actors. Microsoft linked the intrusion to an attacker-controlled CyberStrikeAI console at the IP address 2.26.80.51 and the domain internet-money.xyz. The group later replaced it with a modified version of the ARTEX framework, renamed "Hounded."

## How the attack worked

The way in was a custom PHP application on a Linux server. The attackers recovered database credentials from the application's configuration files and used them to query subscriber data. They stole phone numbers, account IDs, names, addresses, connection locations and network identifiers. When direct outbound connections failed, they deployed native programs and built relays inside the network. Data theft, spreading to other servers and relay setup ran at the same time.

"The techniques were largely familiar, but the operation placed PHP shells on three peer servers within 13 minutes," Microsoft wrote, as quoted by The Hacker News.

## How much was AI

Microsoft says AI assisted specific parts of the operation, adapting accounts, parsers, ports, routes and tools after failures. It found no evidence the attack was fully autonomous and says it cannot show how the work was split between the human operator and the AI.

## A wider pattern

Microsoft saw seven other intrusions with similar AI-driven patterns that it could not tie to a known AI console. Targets included a government body, a retailer, a telecom company, a payment provider, a national rail operator, a business school, a university and a shared hosting provider. Microsoft stresses that the similarities show a common way of operating, not a single campaign or attacker.

The US cybersecurity agency CISA has warned that such frameworks "enable cyber threat actors to operate at a greater speed and scale" and advises layered defences. The full analysis is on the [Microsoft Security blog](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/).

Source: [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html), 2 December 2026
