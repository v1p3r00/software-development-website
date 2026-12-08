---
title: "Attackers target Check Point management servers and F5 BIG-IP APM"
description: "Check Point issued emergency fixes for CVE-2026-93616, which was exploited from 23 July."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-09-23 13:45
---

Attackers are exploiting zero-day vulnerabilities in Check Point management servers and Spark firewalls, F5 BIG-IP Access Policy Manager and Arista VeloCloud Orchestrator. CISA added all four flaws to its Known Exploited Vulnerabilities catalogue on 22 September 2026. Help Net Security reported on the attacks on 23 September 2026.

## Check Point management servers

CVE-2026-93616 is a pre-authentication path traversal flaw in the web service of Check Point's management products. It affects Security Management Server, Multi-Domain Security Management Server, Log Server, Multi-Domain Log Server and SmartEvent. Attackers can use it to upload and run arbitrary scripts. Exploitation started as early as 23 July 2026. Check Point said it "is aware of a handful of customers who have been attacked." Hotfixes and indicators of compromise are available, and customers who cannot patch at once should limit access to management servers to trusted internal IP addresses.

## Check Point Spark firewalls

CVE-2026-85102 is an authentication bypass that allows remote code execution without logging in on Spark firewalls, whether managed locally or centrally. Patches were released on 9 September. Check Point said: "Starting September 12, 2026, we observed a wave of exploitation attempts against Spark customers." The attempts came through VPN services and proxies. Lotem Finkelstein, Check Point's vice president of research, said: "We are now observing exploitation attempts against Check Point Spark customers globally." Mitigations exist only for centrally managed Spark devices. Admins should look for unusual certificate-based Mobile Access logins and internal scanning.

## F5 and Arista

CVE-2026-94127 in F5 BIG-IP APM lets unauthenticated attackers achieve remote code execution if the device is configured as an OAuth Authorization Server. F5 has published a fix, and watchTowr released a technical analysis on 24 September. CVE-2026-93952 is an improper input validation flaw in Arista VeloCloud Orchestrator, the central management platform for its SD-WAN products. Both vendors have shared indicators of compromise.

## Deadlines and advice

US federal civilian agencies had to address all four flaws by 25 September and check their systems for compromise. Private organisations should treat them with the same urgency. Management and access devices at the network edge are high-value targets, because a compromise gives attackers control over security policy and a path into internal networks. Patching alone is not enough if attackers got in first, so log review and hunting for second-stage activity are important.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/check-point-f5-big-ip-apm-zero-days-targeted/), 23 September 2026
