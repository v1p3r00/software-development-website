---
title: "Microsoft's December Patch Tuesday fixes over 1,300 flaws but not the Exchange zero-day"
description: "The last Patch Tuesday of 2026 covers Windows, Office, SQL Server and more. The actively exploited Exchange flaw CVE-2026-145693 still has no fix."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, microsoft, windows]
date: 2026-12-09 07:45
---

Microsoft released its December 2026 security updates on Tuesday, 8 December, fixing more than 1,300 vulnerabilities across Windows, Office, SQL Server, Azure and developer tools. The one bug administrators most want fixed is not in the batch. The Exchange Server zero-day that attackers are already exploiting, CVE-2026-145693, remains unpatched, and Microsoft says its temporary mitigation should stay in place until a proper update arrives.

## The numbers

SecurityWeek counted 1,329 CVEs in Microsoft products. Windows accounts for 811 of them, Office for 220, SQL Server for more than 100 and developer tools for 78. Patches also cover SharePoint Server, Exchange Server, Azure, Defender, .NET, Microsoft 365 Apps for Enterprise, Visual Studio and PowerShell.

Other trackers came up with different totals depending on what they include. Tenable put the figure at 1,323 CVEs, and BleepingComputer counted 1,541 flaws. Either way, it continues a run of very large monthly releases. November's update fixed more than 1,000 flaws, including an Outlook zero-day that was being exploited.

According to SecurityWeek, none of the vulnerabilities fixed this month appears to have been exploited in the wild. Two were publicly known before the patches came out:

- **CVE-2026-135312** in Windows Narrator. Microsoft's advisory says "an unauthenticated attacker with physical access to an affected device could use Windows Narrator from the lock screen" to get around sign-in restrictions.
- **CVE-2026-20961** in Entra Connect, which lets an authenticated attacker raise their privileges.

Microsoft rates exploitation of both as "less likely."

## The Exchange problem

The gap in this release is CVE-2026-145693, a spoofing flaw in Exchange Server rated 9.3 on the CVSS scale. According to The Hacker News, an unauthenticated attacker can send a crafted email that runs script in the victim's Outlook on the web session. Microsoft disclosed it as actively exploited last week but has not said who is behind the attacks. Its advice is to keep the same mitigation it recommended for an earlier Exchange bug, CVE-2026-42897, until a fix ships.

The release notes also mention exploitation of CVE-2026-139934, a flaw in Azure API Management that Microsoft patched in mid-November. Attackers used it against several organisations, including Norwegian energy companies, SecurityWeek reported, although Microsoft's original advisory was not updated to say so.

## Why it matters for your business

For most organisations the routine applies: test and roll out the Windows and Office updates, then prioritise internet-facing servers. The two publicly disclosed bugs need specific attention. The Narrator issue matters for laptops and shared devices that can be physically reached. The Entra Connect issue matters for anyone syncing on-premises Active Directory to Microsoft's cloud.

Exchange administrators are in a harder spot. With an exploited flaw and no patch, the mitigation is the main line of defence. It is worth confirming that it is actually applied on every Exchange server, and limiting exposure of Outlook on the web where that is possible, until Microsoft ships a fix.

Source: [SecurityWeek](https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/), [Tenable](https://www.tenable.com/blog/microsofts-december-2026-patch-tuesday-addresses-1323-cves-cve-2026-145693), [The Hacker News](https://thehackernews.com/2026/12/weekly-recap-exchange-0-day-iphone.html)
