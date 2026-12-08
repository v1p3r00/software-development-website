---
title: "GL.iNet admits it opened reverse shells on customer routers"
description: "The company did it while responding to a November breach, from an IP address researchers had flagged as suspicious."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, networking]
date: 2026-12-05 17:15
---

GL.iNet has admitted that some of the reverse shells found on customer routers after last month's breach of its GoodCloud service were opened by the company itself, as part of its own investigation and clean-up. The statement came in a timeline the router maker published on 4 December 2026, and BleepingComputer reported on it on 5 December.

## What GL.iNet now says

According to the timeline, connections from customer routers to the address 170.39.226[.]219, including reverse shells, between 19:13 UTC on 20 November and 12:57 UTC on 21 November were part of GL.iNet's investigation and remediation. The company said it "apologizes for the confusion" and admitted it should have said so earlier. Port 5088 was used to repair devices, and GL.iNet said those connections may have set off security alerts.

The statement does not explain how the shells were opened, which commands were run, how many devices were reached or whether owners agreed to the access.

## How the breach unfolded

GL.iNet says attackers exploited a permissions error in GoodCloud's messaging service and used it to put malware on some routers and KVM devices. The first suspicious log entries date from 19 November, and the cloud flaw was closed on 20 November. Fixed firmware followed between 22 and 24 November, with ten more router models on 1 December. The company says it notified US law enforcement and is in contact with CISA.

Owners had spent days treating these connections as an attack. The Hacker News reported in November that RemoteToHome Consulting, an independent GL.iNet business partner, had verified a root-level reverse shell to the same address on a GL-AXT1800 router.

## Open questions

RemoteToHome says GL.iNet's shells used the same flaw as the attackers, with commands placed in a GoodCloud message and run as root. GL.iNet has not confirmed this. In a lab test, the firm found that the shell gave root access in cleartext to whoever answered, though it saw no sign that anyone hijacked it. It also says the confirmation does not cover four commands from 19 November, a second server, or shells still active after the stated window.

In a forum post on 27 November, co-founder and COO Alfie Zhao wrote: "The latest security breach was not handled as well as it should have been." He promised an outside forensic investigation and a security audit. Owners should install the fixed firmware and treat stored passwords and keys as exposed.

Also reported by [Pasquale Pillitteri](https://pasqualepillitteri.it/en/news/39724/glinet-confirms-reverse-shells-customer-routers) and [The Hacker News](https://thehackernews.com/2026/11/hackers-exploited-glinet-cloud-flaw-to.html).

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/glinet-admits-using-reverse-shells-on-routers-during-breach-response/), 5 December 2026
