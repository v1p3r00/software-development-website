---
title: "Foreign hackers reportedly breached two US Cyber Command networks as Pentagon pulls software factories offline"
description: "NBC News reports a foreign adversary got into two internal US Cyber Command networks. The Pentagon has not confirmed an intrusion and cites planned upgrades."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, pentagon, us-cyber-command]
date: 2026-12-12 07:45
image: /articles/us-cyber-command-breach-report/share.jpg
---

A foreign adversary recently broke into two internal networks of US Cyber Command, the military unit that defends Pentagon networks and runs offensive cyber operations, NBC News reported on Thursday, 10 December, citing two people familiar with the matter. The report did not name the adversary, say when the intrusion happened or describe what was taken. Cyber Command declined to comment, and the Pentagon has not confirmed any breach.

The report comes amid a run of incidents affecting US defense and federal systems, including a breach of the Air Force's Cloud One platform and an order on 4 December to take several Defense Department software factories offline. BleepingComputer and The Next Web both picked up the story. The Next Web notes that it has not independently verified the report.

## Suspected attackers and tools

According to The Next Web, Nextgov/FCW reported that one source linked the suspects to the Chinese government. Both sources said the attackers may have used a version of Artex, an AI hacking tool tied to other recent federal breaches. None of this has been officially confirmed.

## Software factories cut off

On Friday, 4 December, the Defense Department ordered several of its software factories offline. NBC tied the order to a cyber campaign targeting the department's software supply chains. Nicolas Chaillan, the Air Force's former chief software officer, named Rogue Blue, which is run by Lockheed Martin and supports US Strategic Command, and Unified Platform, Cyber Command's own cyber weapons factory, among those cut off.

Chaillan told ISMG that a security scan had found passwords and access keys left in factory code, calling it a "rookie error." On Thursday, a major commercial software supplier reportedly warned that someone may have tampered with its source code. The Platform One, Cloud One and Big Bang platforms were reportedly affected.

Separately, Reuters reported on 10 December that the Air Force had restricted access to Platform One after Chinese-made code was found in its programs. In a blog post on 27 November, the AI company American Intelligence said 22 container images in the Iron Bank repository relied on code from Alibaba, Tencent, Huawei and Baidu, and at least one used code from Russia's Yandex. Reuters could not confirm that this code caused the lockdown.

## Pentagon denies, critics push back

The Pentagon has not confirmed any intrusion. A spokesperson described "planned, highly coordinated upgrades" to several unclassified networks and said critical missions are not affected. Chaillan rejected that explanation, telling Reuters: "Everybody knows it wasn't."

Reuters reported on 27 November that hackers had breached Cloud One, the Air Force cloud that hosts Platform One, and that Cyber Command was called in to assess the damage. NBC says the Cyber Command breach is a separate incident, and it is not clear whether the two are linked.

NBC also listed other recent federal breaches: an unclassified system used by the CIA and two other intelligence agencies, the FBI's crime database and recruitment portal, and the Department of Agriculture were reportedly hacked. The State Department shut down its embassy payment system after a breach.

## Why it matters for your business

If the report is accurate, attackers reached the networks of the unit whose job is to defend the Pentagon. Several details point to the software supply chain: credentials left in code, possible tampering with a supplier's source code and third-party components in a shared container repository. The same weaknesses exist in many private companies. Scan your repositories for hard-coded secrets, keep an inventory of the open source and third-party components in your containers, and make sure suppliers will tell you quickly if their code is compromised. Companies that sell software or services to government agencies should expect tighter security reviews after this series of incidents.

Source: [The Next Web](https://thenextweb.com/news/cyber-command-hacked-pentagon-software-factories-offline), [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-reportedly-breach-us-cyber-command-target-pentagon/)
