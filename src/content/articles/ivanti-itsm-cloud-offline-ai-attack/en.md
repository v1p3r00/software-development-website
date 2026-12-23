---
title: "Ivanti takes its ITSM help desk cloud offline after an AI-assisted attack and stolen credentials"
description: "Credentials harvested in the attack were used against some customers. Microsoft tracks the campaign as Storm-3429 and advises checking Entra ID sign-ins."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, cloud]
date: 2026-12-23 07:43
image: /articles/ivanti-itsm-cloud-offline-ai-attack/share.jpg
---

Ivanti has taken the cloud version of its IT service management product, ITSM, offline after an attack in which customer credentials were stolen. Companies use the software to run help desks and handle IT requests. Microsoft said on Monday, December 21, that the attackers had been using application credentials linked to Ivanti to reach customer environments since December 19.

## What happened

Ivanti noticed suspicious logins from Hong Kong, China and Singapore, The Hacker News reports. A login location does not prove where an attacker is based. To contain the incident, the company stopped the cloud service along with several supporting services, including its VPN.

"We are only aware of a handful of customers whose data may have been impacted," Ivanti said. It also confirmed that credentials collected in the attack "have been used on a limited number of customers' environments". The company says there is no evidence of a zero-day vulnerability in its product.

## How Microsoft 365 is involved

A help desk system is usually connected to many others, such as email, user directories and chat. It stores keys for those connections. Microsoft says the attackers used application credentials to access Microsoft Graph, the interface through which programs reach data in Microsoft 365.

They targeted service principals, which are accounts for applications in Entra ID, Microsoft's identity service. This kind of access needs no person to sign in, so it can go unnoticed if a company only watches user logins.

Microsoft tracks the activity as Storm-3429.

## The role of AI

Microsoft and Ivanti both describe the attack as automated. Ivanti confirmed the use of ARTEX, a tool that lets AI agents carry out parts of an attack. According to Microsoft, the case shows how attackers can combine stolen application credentials with AI tools to speed up reconnaissance and access.

ARTEX has appeared before. In November, Microsoft connected it to the compromise of ConnectWise customers, which it attributed to a different, Chinese state-linked group. The security company ReliaQuest wrote last month that most ARTEX users are opportunistic data extortion groups.

A person still directs the tool, The Hacker News notes, while AI does most of the repetitive work.

## A long list of keys to change

Ivanti recommends changing credentials immediately and has published 29 categories that may be affected. They include:

- Microsoft Entra ID, Graph, Exchange and Teams secrets
- mailbox passwords and Gmail service account keys
- LDAP and Active Directory passwords
- GitHub, Azure DevOps, Jira, SAP and Salesforce keys
- API keys for AI and translation services
- Wi-Fi, FTP and phone system passwords

If the work has to be done in stages, Ivanti says to start with email, collaboration, identity and access management.

## What comes next

The outage was still continuing in the latest coverage we saw, and we found no confirmed date for the return of the service. The number of affected customers may also change as companies check their logs.

## Why it matters for your business

If you use Ivanti ITSM in the cloud, treat every password and key stored in it as exposed. Replace them, starting with email and identity, and remove the old ones so that they stop working. In Entra ID, review service principal sign-ins since December 19 and look for credentials that nobody on your team added.

If you use a different help desk or automation tool, make a list of what it can access. Many of these connections were set up years ago with broader rights than they need. Reduce them, and decide now how your staff would report IT problems if the system were down for a week.

Sources: [The Hacker News](https://thehackernews.com/2026/12/microsoft-links-ivanti-credential-abuse.html), [CyberScoop](https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/), [TechTarget](https://www.techtarget.com/news/ivanti-cloud-itsm-outage-continues-following-security-incident/886593/), [Infosecurity Magazine](https://infosecurity-magazine.com/news/microsoft-chinese-ai-connectwise)
