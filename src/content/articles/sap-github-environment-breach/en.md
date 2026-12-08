---
title: "SAP gives few details on a breach of its GitHub environment"
description: "SAP says it found no sign of access to customer business data."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach]
date: 2026-11-30 15:15
---

SAP has confirmed a security incident involving its GitHub environment but has shared almost no details. German media report that attackers stole employees' authentication tokens and used them to access, copy and modify source code. Zeljka Zorz reported on SAP's response for Help Net Security on 30 November 2026.

## What SAP says

In a statement to Help Net Security, SAP said it "has identified suspicious activity and promptly implemented the necessary measures to protect its customers." It added: "Based on our investigation to date, we have found no evidence of unauthorized access to customer business data." On the GitHub compromise itself, SAP said: "Our customers trust us to protect their data, and that remains our highest priority." The statement repeats the response SAP had given other media in the days before.

## What has been reported

Der Spiegel broke the story on 26 November. It had seen an internal memo telling employees not to discuss the intrusion outside the company. According to sources cited by Der Spiegel, the attackers targeted SAP's GitHub environment, possibly with the help of AI agents. They reportedly stole authentication tokens belonging to SAP employees and used them to access, copy and change source code that SAP hosts on GitHub. SAP has not confirmed these details, and no attacker has been named.

According to Handelsblatt, SAP temporarily restricted access to its GitHub environment, stopped automated processes in software development and rotated its code-signing keys. Developers were told to check their own program archives for suspicious patterns.

## Open questions

Help Net Security lists the questions SAP has not answered. It is not clear whether the incident is fully contained, whether altered source code made its way into any released builds, or whether the breach is linked to an earlier attack.

## Why it matters

SAP's software runs core business processes such as finance, logistics and human resources at many of the world's largest companies. If attackers were able to change source code, the main risk is a supply chain attack, where malicious code reaches customers through normal updates. Rotating code-signing keys suggests SAP takes that risk seriously, since stolen keys could be used to make tampered software look genuine.

Customers will be waiting for a fuller account. Handelsblatt reports that customers are already demanding a complete explanation.

Also reported by [Der Spiegel](https://www.spiegel.de/netzwelt/sap-wird-opfer-von-hackerangriff-a-6648b5ce-5d74-48dc-86ea-9469705bb91d).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/sap-breach-github/), 30 November 2026
