---
title: "China-linked hackers exploited SharePoint zero-day for two months and planted NetScaler bootkit"
description: "Google and Mandiant say the Plume Castle group used CVE-2026-56164 before Microsoft's July patch and hid a bootkit on NetScaler that survives upgrades."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, microsoft, espionage]
date: 2026-12-13 07:40
image: /articles/sharepoint-zero-day-netscaler-bootkit/share.jpg
---

A suspected China-nexus espionage group exploited a Microsoft SharePoint Server vulnerability for about two months before Microsoft patched it, and also planted a bootkit on Citrix NetScaler appliances that survives firmware upgrades. The findings come from Google Threat Intelligence Group (GTIG) and Mandiant and were reported by The Hacker News on Thursday.

Google tracks the group as Plume Castle, formerly UNC6851. Its activity overlaps with a cluster Microsoft calls Storm-2562. The targets were telecommunications and aerospace companies and other organizations in North America and Europe.

## The SharePoint flaw

The vulnerability is CVE-2026-56164 in Microsoft SharePoint Server. Microsoft fixed it in its July 2026 Patch Tuesday release, but according to the researchers the attackers were already using it as a zero-day around two months earlier.

Microsoft rates the flaw at only 5.3 on the CVSS scale. A technical write-up by the security firm Penligent notes that the initial NIST analysis scored it at 9.8, and that the bug affects on-premises SharePoint Server Subscription Edition, 2019 and 2016. According to the same write-up, CISA added the flaw to its Known Exploited Vulnerabilities catalog on 14 July 2026.

The timeline shows how persistent the attackers were. In May 2026 Microsoft added stricter C# type allowlisting to SharePoint. The group then returned and used CVE-2026-56164 to load its COLDSTART framework into memory again.

## A bootkit built for NetScaler

The second part of the campaign targeted Citrix NetScaler appliances. Google could not identify which vulnerability gave the attackers their initial access there. Once inside, they deployed FLASHHILL, a bootkit written in C that survives firmware upgrades. A companion tool called SMOKEHILL, a trojanized version of the FreeBSD tar utility, backs up FLASHHILL and restores it during an upgrade. Citrix has updated its indicator of compromise scanner to detect the FLASHHILL exploit.

The researchers listed several other tools:

- WINDHILL, a backdoor module for the Apache HTTP Server
- PEATWIRE and FLOATWIRE, which steal ASP.NET keys
- PHASEWIRE, a C# web shell
- COLDSTART, a .NET post-exploitation framework with nine core modules and 30 plugins

Inside victim networks the group used stolen service accounts, moved laterally over WinRM and SMB, read LSASS memory to collect credentials and edited IIS logs to hide its tracks. According to the report, "standard patching or rebooting alone will not evict the threat actor once access is established."

Charles Carmakal, CTO of Mandiant Consulting, told The Hacker News that Plume Castle "demonstrated significant operational patience," pausing for weeks when it suspected it had been detected and then coming back. John Hultquist, chief analyst at GTIG, said in a statement: "The apex predators aren't going away."

## Why it matters for your business

The case shows that a medium CVSS score does not mean low risk, and that edge devices such as NetScaler can hide attackers even after a firmware update. Recommended steps from the researchers include:

- Install Microsoft's July 2026 SharePoint updates if you have not done so already.
- Disable anonymous access on external SharePoint applications and restrict insecure deserialization.
- Review IIS and SharePoint directories for unfamiliar files and monitor SharePoint endpoints.
- Turn on IIS Enhanced Logging so log tampering is easier to spot.
- Run Citrix's updated IoC scanner and audit NetScaler configurations for header-based policies nobody approved.

If you find signs of compromise, treat a patch or reboot as insufficient. Plan a full investigation and, where needed, rebuild the affected systems and rotate credentials and keys.

Source: [The Hacker News](https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html), [Penligent](https://www.penligent.ai/hackinglabs/cve-2026-56164/)
