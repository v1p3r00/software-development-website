---
title: "Operation Endgame hits StealC and Amadey malware networks"
description: "Microsoft and Proofpoint were among the private partners."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-06-24 18:15
---

An international law enforcement operation has disrupted the StealC and Amadey malware networks. Help Net Security reported on 24 June 2026 that the action, part of the long-running Operation Endgame, took down hundreds of servers and froze more than 41 million euros in crypto assets, with Microsoft and Proofpoint among the private-sector partners.

## What was hit

According to Europol, 326 servers and 142 domains were actioned, "severely crippling the malware's distribution network." Over 41 million euros, about 47 million US dollars, in related crypto assets were identified and frozen. Europol also said investigators tracked nearly 27 million stolen login credentials.

Amadey and StealC were built by separate criminal groups but are used together. Steven Masada of Microsoft's Digital Crimes Unit said Amadey "helps attackers gain access to devices," while StealC steals passwords and other sensitive data. The two families were linked to more than 140,000 infected computers worldwide in the first two weeks of May 2026 alone.

## Microsoft's legal action

Microsoft's Digital Crimes Unit filed a lawsuit against several alleged enablers, including malware-as-a-service operators and their affiliates, and took down related infrastructure. It used the US RICO law to treat them as a single conspiracy. Microsoft identified more than 18,000 victim computers, cut the criminals' control over them and is working with telecom companies to protect customers. Its [threat analysis](https://www.microsoft.com/en-us/security/blog/2026/06/24/stealc-and-amadey-breaking-down-infostealers-and-the-cybercrime-services-that-deliver-them/) includes indicators of compromise.

## Inside the malware

Proofpoint and IBM X-Force supported the operation with research. They exploited a vulnerability in the StealC command-and-control panel, extracted configurations and built an emulator that behaves like a StealC bot. In one case they observed, StealC delivered XTinyLoader, which then downloaded LockBit Black ransomware. That chain shows how an infostealer infection can be the first step toward a ransomware attack.

## Part of a larger campaign

The action followed a phase on 18 June 2026, when agencies from the Netherlands, Canada, the US and Germany, supported by Europol and Eurojust, disrupted the SocGholish framework. That phase took down 106 servers and domains and cleaned up nearly 15,000 compromised websites. Credentials from the SocGholish case were added to Have I Been Pwned. It is not yet clear whether the 27 million credentials from this phase will be.

Europol's [announcement](https://www.europol.europa.eu/media-press/newsroom/news/global-cyber-strike-disrupts-socgholish-amadey-and-stealc-malware-networks) covers both phases.

Also reported by [Proofpoint](https://www.proofpoint.com/us/blog/threat-insight/stealc-you-later-proofpoint-and-ibm-x-force-support-operation-endgame).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/06/24/operation-endgame-stealc-amadey-malware-disrupted/), 24 June 2026
