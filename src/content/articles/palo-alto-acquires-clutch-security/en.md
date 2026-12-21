---
title: "Palo Alto Networks to buy Israeli AI agent security startup Clutch Security"
description: "Palo Alto Networks will acquire Clutch Security, which tracks the credentials AI agents use. Earlier reports put the price at about $500 million."
cover: "/images/library/lib-business-meeting/cover.webp"
coverAlt: "Meeting pod in a business park"
coverCredit: "Photo: Sludge G / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Meeting_Pod_Chiswick_Business_Park_-_2024-07-21.jpg"
tags: [it-news, business, security, ai]
date: 2026-12-21 07:39
image: /articles/palo-alto-acquires-clutch-security/share.jpg
---

Palo Alto Networks announced on Thursday, December 17, that it plans to acquire Clutch Security, an Israeli startup that finds AI agents inside companies and secures the credentials they use. Neither company disclosed the terms. In November, while the talks were still under way, Israeli business outlet Calcalist reported a price of roughly $500 million. The deal is expected to close in Palo Alto's fiscal third quarter of 2027, subject to the usual closing conditions.

## What Clutch does

Clutch focuses on what the security industry calls non-human identities. These are the API keys, service accounts, tokens, passwords and permissions that let software, and now AI agents, log in to corporate systems and act there. As companies hand more tasks to agents, the number of such credentials grows quickly, and many of them are created outside the view of security teams.

According to Palo Alto Networks, the Clutch platform discovers AI agents on endpoints, in SaaS applications and in cloud environments. It then maps how each agent connects to human, agentic and non-human identities. Its central component, the Identity Lineage Graph, links each agent to its origin, the people associated with it, the places where its credentials are stored and the resources it can reach. Palo Alto says the product can stop identity threats in real time and govern these identities from start to finish.

Ofir Har-Chen, Clutch's co-founder and CEO, explained the idea this way: "AI agents act through the non-human identities that give them access, and that is where their agency comes from." He added: "We founded Clutch to give organizations complete visibility and control over that agency."

Lee Klarich, Palo Alto's chief product and technology officer, said that "most enterprises lack visibility into where all their AI agents are running."

## Where the technology will go

Palo Alto plans to build Clutch natively into Prisma AIRS, its platform for securing AI systems. There it is meant to add continuous agent discovery, remediation, and risk and posture assessment focused on identities. The technology will also be connected to Idira, Palo Alto's identity security offering, to protect approved agents and to find so-called shadow AI, meaning agents that run without the organization's knowledge.

## A young company with a quick exit

Clutch was founded in late 2023 and came out of stealth in July 2024. It was started by Ofir Har-Chen, CTO Sagi Haas and Tal Kimhi, its VP of research and development. The company works from Israel and the United States.

It raised about $28.5 million in total. A seed round of $8.5 million in July 2024 was led by Lightspeed Venture Partners and Merlin Ventures, with private investors including Shlomo Kramer, Exabeam co-founder Nir Polak and HashiCorp co-founder Armon Dadgar. A $20 million Series A followed in January 2025, led by SignalFire, with Lightspeed and Merlin Ventures joining again.

The deal continues a run of Israeli purchases by Palo Alto. According to Calcalist, the company completed three smaller acquisitions in Israel the week before: Beacon, cloud security company Tamnoon and boutique research and development firm Botanica. Consolidation in the sector is busy overall. SecurityWeek notes that F5 agreed to buy AI agent security company Zenity for $700 million, and it counted 31 security deals in its November roundup.

## Why it matters for your business

Any company that lets AI agents read email, open tickets, query databases or call internal APIs is creating new credentials, often without a central record. Those keys and tokens are a target for attackers, because a stolen agent credential can open the same doors as a stolen employee password. The large security vendors are now buying tools to inventory and control them, which suggests this will become a standard part of security platforms.

For IT and security teams, a practical first step does not need a new product. Make a list of the agents and automations already running, check which service accounts and API keys they use, remove access they do not need, and rotate long-lived secrets. Companies already using Prisma AIRS or other Palo Alto products should expect Clutch features to appear there after the deal closes in 2027.

Source: [Calcalist](https://www.calcalistech.com/ctechnews/article/46krmv61s), [SecurityWeek](https://securityweek.com/palo-alto-networks-confirms-clutch-security-deal-following-reported-500m-talks)
