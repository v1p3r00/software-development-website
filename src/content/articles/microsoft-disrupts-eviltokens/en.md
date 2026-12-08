---
title: "Microsoft takes down the EvilTokens phishing service"
description: "The service had broken into more than 12,000 inboxes at over 10,000 organizations."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, malware]
date: 2026-09-23 11:45
---

Microsoft has taken down EvilTokens, a phishing service that compromised more than 12,000 email inboxes at over 10,000 organisations and used an AI chatbot to help criminals exploit them. The operation was authorised by a US federal court. Help Net Security reported the disruption on 23 September 2026.

## How EvilTokens worked

EvilTokens launched in February 2026 and was sold on Telegram for a $1,500 initiation fee plus a $500 subscription. Instead of stealing passwords, it tricked victims into entering an authentication code on Microsoft's real sign-in page, which handed the attackers access to their accounts. Steven Masada, assistant general counsel at Microsoft's Digital Crimes Unit, warned: "That access could persist even after a password reset if the associated sessions and tokens were not also revoked."

The service included an AI chatbot that analysed the stolen mailboxes. It summarised and translated emails, highlighted financial conversations, mapped who held which role, identified trusted relationships and drafted messages that impersonated trusted contacts. Preset prompts looked for wire transfers, vendor invoices and "money movers." According to Masada, the AI "helped them decide who to target, who to impersonate."

## Victims and sectors

Activity was highest in the US, Canada, the UK, Australia, India and France. Affected sectors included wholesale distribution, construction, financial services, higher education and healthcare.

## The takedown

With authorisation from the US District Court for the Eastern District of Virginia, Microsoft seized 50 websites and disabled more than 150 related domains. It worked with Health-ISAC, Cloudflare, Coinbase, OpenAI, Railway, SpyCloud, The Shadowserver Foundation and TRM Labs, and used reverse engineering and AI tools to map the infrastructure. "No single organization could disrupt EvilTokens alone," Masada said. Microsoft notified affected customers and helped them secure their accounts.

On 11 September, London's Metropolitan Police arrested two men, aged 32 and 38, on suspicion of offences connected to the operation. Both were released on bail while the investigation continues.

## What organisations should do

Masada said: "The infrastructure supporting EvilTokens has been disrupted, but the model it demonstrated will not disappear with it." Requests to change payment details, redirect funds or approve unusual transactions should be confirmed through a trusted second channel. Admins should revoke sessions and tokens, not just reset passwords, after a suspected compromise, and consider restricting sign-in flows that use one-time codes on other devices.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/microsoft-eviltokens-phishing-service-disrupted/), 23 September 2026
