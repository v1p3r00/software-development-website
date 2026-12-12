---
title: "Microsoft issues emergency patch for a second actively exploited IIS zero-day, CVE-2026-105519"
description: "Two days after Patch Tuesday, Microsoft shipped out-of-band updates for an exploited IIS flaw found while it was investigating the NemesIIS attacks."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, security, microsoft, iis]
date: 2026-12-12 07:47
image: /articles/microsoft-second-iis-zero-day/share.jpg
---

Microsoft released out-of-band security updates on Thursday, 10 December, to fix a new zero-day vulnerability in its Internet Information Services (IIS) web server that attackers are already exploiting. The flaw, tracked as CVE-2026-105519 with a CVSS score of 8.1, arrived just two days after the December 2026 Patch Tuesday, which fixed NemesIIS, a separate critical IIS bug that is also under widespread attack.

Microsoft says it found the new vulnerability while investigating NemesIIS (CVE-2026-142748), according to BleepingComputer. The company says it is aware of active exploitation but has not disclosed when attacks were first detected, who is behind them or whether the flaw was publicly known before the fix.

## How the flaw works

CVE-2026-105519 is an improper resolution of path equivalence in IIS. An unauthenticated attacker can exploit it remotely by sending a specially crafted network request to an affected IIS application, with no user interaction. Exploitation requires the target application to use ASP.NET Forms authentication together with configuration-based access restrictions on a protected endpoint.

The impact depends on the application. The Hacker News lists bypassing access restrictions, exposing sensitive data, reaching protected functionality, denial of service and remote code execution. Microsoft credits its staff members Kyle Huang and Yizhou Feng, along with Yangzheng Li, with finding the bug.

The US Cybersecurity and Infrastructure Security Agency (CISA) added the flaw to its Known Exploited Vulnerabilities catalog, and federal civilian agencies must apply the fixes by 13 December 2026.

## Updates for Windows 10, 11 and Server

Microsoft shipped cumulative updates for supported versions of Windows and Windows Server. BleepingComputer lists them, including KB5143578 for Windows 11 26H1, KB5143579 for Windows 11 24H2, 25H2 and 26H2, KB5143580 for Windows Server 2025 and KB5143584 for Windows Server 2022, plus separate hotpatch packages. Because the updates are cumulative and include the NemesIIS fix, administrators who skipped Patch Tuesday can install both fixes in one step.

## NemesIIS is still being hammered

The new zero-day lands while attackers are still exploiting NemesIIS, a critical ASP.NET flaw rated 9.8 that Microsoft patched on Patch Tuesday, 8 December. According to The Hacker News, security firm Huntress saw 3,247 affected servers as of 10 December, and Previdian recorded 20,193 exploitation attempts from 1,037 IP addresses in 53 countries. Microsoft first listed NemesIIS-related Defender detections in its guidance for the new flaw, then replaced them with a detection named "Exploit:Win32/IISMemLeak.BT."

Internet scanning firm Censys counts about 2 million IIS hosts and 17.8 million IIS web properties. Roughly 72,000 hosts, a little under 4%, and 520,000 web properties appear to show a Forms authentication login page. Censys cautions that this is not a count of vulnerable servers.

## Why it matters for your business

If your company runs any public website, intranet or line-of-business application on IIS, this week brought two exploited flaws in a row. Patch internet-facing IIS servers and business-critical systems first, and make sure the restart actually completes, since Microsoft notes that protection only takes effect after it.

Patching alone may not be enough. Microsoft advises checking servers that run classic ASP.NET on .NET Framework for signs that ASP.NET machine keys were stolen. Stolen keys can keep attackers' access alive after the patch, so rotate any exposed keys following Microsoft's guidance and investigate before assuming a server is clean. Organizations using Azure Front Door can add a custom web application firewall rule to block attacks while updates roll out. If you rely on an outside provider to host IIS applications, ask them to confirm that both December fixes are installed.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/), [The Hacker News](https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html), [Help Net Security](https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/)
