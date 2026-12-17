---
title: "Hijacked DEUTZ SerDia updates pushed an infostealer to over 1,000 devices"
description: "Microsoft says attackers, likely using an agentic offensive framework, breached the update host for DEUTZ's engine diagnostic tool and stole credentials."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, supply-chain]
date: 2026-12-17 07:01
image: /articles/deutz-serdia-update-supply-chain-attack/share.jpg
---

Attackers hijacked the update channel of SerDia, the engine diagnostic software of German engine maker DEUTZ AG, and used it to deliver a credential-stealing malware to more than 1,000 devices across hundreds of organizations. Microsoft Threat Intelligence published its analysis on Monday, 14 December, and BleepingComputer reported on it on Tuesday. Microsoft says the attackers likely used an AI-driven, agentic offensive framework to run the operation.

SerDia is a Windows application used by service technicians to troubleshoot DEUTZ engines, perform maintenance, analyze operational data and update engine control unit (ECU) software. It is installed on workshop and field service laptops at companies that run or repair machinery with DEUTZ engines.

## How the attack unfolded

According to [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/), the attackers breached the hosting service behind the update channel, on the domain deutz-diagnose[.]de. Microsoft says the main DEUTZ domain shows no sign of compromise. It could not confirm which update script was altered, but calls the update channel the likely delivery path.

The first beacons were installed on 2 December at 19:00 UTC, and wide distribution started on 3 December at 01:00 UTC. Canadian security firm Field Effect documented the same campaign on 4 December.

The malware is built from VBScript, PowerShell and DLL components. It persists through the Windows Startup folder and Group Policy scripts. It targets:

- passwords, cookies and keys stored in browsers, and Windows Credential Manager
- SSH keys, cloud and npm credentials and other developer tokens
- remote access tools and VPN configurations
- email application data
- SerDia and Sontheim configuration and license files

Collected data is staged locally and then sent over HTTPS to a PHP endpoint on the compromised update infrastructure.

## Signs of an AI agent

Microsoft links the attack to an agentic penetration testing framework, potentially derived from a tool called ARTEX. ARTEX was formerly open source, was removed from GitHub in October 2026 and has been used by several unrelated groups. Microsoft says its confidence in this attribution is lower.

The evidence includes seven distinct versions of the credential collection script delivered within 1 hour and 43 minutes, numerical task identifiers in file and folder names, descriptive filenames such as "probe" and "beacon," and artifacts that match past ARTEX attacks. Microsoft adds a caveat: iterative scripts and naming alone do not prove that an AI agent directed the operation.

Microsoft Defender detects the components as several variants of a CredStealer trojan, in VBScript, PowerShell and 64-bit Windows forms. BleepingComputer contacted DEUTZ and Microsoft for comment. At the time of Microsoft's report, DEUTZ had not yet published recovery guidance.

## Why it matters for your business

- If any of your technicians or service partners use SerDia, isolate those devices and disable the DEUTZ updater until a verified release and vendor guidance are available, as Microsoft recommends.
- Check Windows Startup folders and Group Policy script locations for persistence, and review network logs for outbound HTTPS traffic to the update host.
- Rotate every credential that may have been on affected machines, from a clean device: browser passwords, SSH keys, cloud and npm tokens, VPN profiles. Revoke active sessions and rebuild confirmed compromised systems.
- Treat vendor tools on service laptops as part of your supply chain. Niche industrial software often has broad access and little monitoring, which makes it an attractive target.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/), [Field Effect](https://fieldeffect.com/blog/credential-stealing-vbs-malware-deutz)
