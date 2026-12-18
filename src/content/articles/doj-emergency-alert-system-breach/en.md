---
title: "US Justice Department confirms breach of legacy emergency alert system amid AI-assisted NemesIIS attacks"
description: "Attackers copied files from a DOJ emergency notification system being retired. Researchers tie it to a hacking wave using the NemesIIS flaw and AI tools."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, government, ai]
date: 2026-12-18 07:47
image: /articles/doj-emergency-alert-system-breach/share.jpg
---

The US Department of Justice has confirmed that attackers broke into one of its emergency notification systems, an older platform that was in the process of being shut down. Files were copied from the system on 10 December, according to The Register, which reported on 17 December that the incident came during a wave of attacks exploiting a critical web server flaw called NemesIIS, with researchers saying the attackers used AI tools.

## What the DOJ said

In a statement to Politico on 16 December, the department said: "The incident that occurred impacted a legacy system that was being decommissioned." It added that "It has been taken offline," that "The matter is under investigation," and that there are "no significant service disruptions to report at this time."

The DOJ has not confirmed what data, if any, was stolen, or whether AI played a role. A source told Forbes, which first reported the intrusion, that data belonging to federal law enforcement personnel was taken. According to the reporting, the copied files included databases that may hold government employees' phone numbers and text messages.

## How it was found

Israeli security firm Gambit Security discovered the break-in after the attackers left their own logs exposed online. Gambit says those logs sat on a server running Artex, an offensive security framework that uses several AI models. According to Gambit, the attackers used AI to analyse weaknesses in the DOJ's systems and to search for further targets.

Microsoft told Forbes it has seen attackers use publicly available agentic AI tools such as Artex to find unpatched systems at scale. A Microsoft spokesperson said: "The techniques are not new, but agentic offensive tools accelerate discovery, exploitation and post-compromise activity."

## The NemesIIS wave

NemesIIS, tracked as CVE-2026-142748, is a critical vulnerability in classic ASP.NET applications running on Microsoft's IIS web server. Microsoft released a fix last week, but attackers began exploiting the bug at scale within hours of public disclosure. The US Cybersecurity and Infrastructure Security Agency (CISA) gave federal civilian agencies until last Saturday to patch.

Others have joined in. Palo Alto Networks' Unit 42 saw attackers use the flaw to deploy Sorry ransomware, with encryption beginning within seconds. British firm Infrawatch said last week that Chinese-speaking hackers used the bug to compromise websites of at least seven federal agencies. Dozens of state and municipal government bodies were also targeted, along with several federal courts. It is not clear whether the DOJ intrusion was the work of the same group.

## What comes next

The DOJ investigation is ongoing, and the department has not said when it will share findings or whether employees will be notified individually. Microsoft's fix for NemesIIS is available, and CISA's deadline for federal civilian agencies has already passed.

## Why it matters for your business

- Systems being retired are still part of your attack surface. If a server is on the network, it needs patches and monitoring until the day it is switched off.
- Any organisation running classic ASP.NET on IIS should confirm the Microsoft fix for CVE-2026-142748 is installed and check logs for signs of earlier exploitation.
- Exploitation now starts within hours of disclosure, helped by automated and AI-assisted tools. Patch windows measured in weeks are no longer realistic for internet-facing systems.
- Keep contact data in alerting systems to the minimum needed, since such databases are attractive targets.

Source: [The Register](https://www.theregister.com/security/2026/12/17/us-justice-department-caught-up-in-ai-powered-nemesiis-hacking-spree/5317290)
