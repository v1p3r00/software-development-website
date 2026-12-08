---
title: "Microsoft releases mitigations for an exploited Exchange Server zero-day"
description: "The critical flaw is used in cross-site scripting attacks against Outlook Web Access users."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-12-07 13:45
---

Microsoft has confirmed that attackers are exploiting a new zero-day flaw in on-premises Exchange Server, and has switched on a temporary mitigation while it works on a fix. The bug, CVE-2026-145693, is a cross-site scripting flaw in Outlook Web Access (OWA) with a CVSS score of 9.3. Microsoft disclosed it on Sunday, 7 December.

## How the attack works

An attacker sends a crafted email. When the victim opens it in OWA and certain other conditions are met, malicious JavaScript runs in the victim's webmail session. The script runs in the browser, not on the server, but it can read or send mail as the victim. The attacker needs no account on the server. Microsoft has not said what interaction beyond opening the message is required.

The flaw affects Exchange Server Subscription Edition at every update level. Exchange Online is not affected. Microsoft's advisory says only that "Exploitation has been detected." It has not named victims or sectors or linked the attacks to a group. The bug was reported by Gregory Lesnewich of Proofpoint.

## The mitigation, and a catch

There is no patch yet, and Microsoft has not given a date for one. In the meantime it has re-enabled a protection first used in May for an earlier OWA zero-day, CVE-2026-42897. On servers with the June 2026 update or later, the Exchange Emergency Mitigation (EM) Service applies it automatically. The service is on by default and checks for new mitigations about once an hour.

The catch is that Microsoft's July update told administrators to remove that protection and explained how to block it from coming back. A blocked mitigation does not return on its own, so servers that followed the July advice stay unprotected until an administrator reverses the block. Admins can check with the PowerShell command `Get-ExchangeServer | Format-List Name,MitigationsApplied,MitigationsBlocked` or with the Exchange Health Checker. Servers that cannot use the EM Service, such as disconnected systems, can apply the mitigation by hand with Microsoft's EOMT script, using the May CVE number.

The mitigation has side effects. Printing calendars from OWA stops working, inline images may not show, published calendars may return HTTP 500 errors and a calendar health check may report a problem. It also gives no protection in Internet Explorer or Edge in IE mode.

## Older versions left out

Exchange 2016 and 2019 will not get a fix. Their paid extended security programme ended in October, and Microsoft advises treating them as "permanently vulnerable." Organisations still running them should plan a move to Subscription Edition or Exchange Online.

Read the [Microsoft Exchange team's post](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588). Also reported by [The Hacker News](https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html).

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/), 7 December 2026
