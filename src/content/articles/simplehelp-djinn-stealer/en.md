---
title: "SimpleHelp flaw used to spread Djinn Stealer"
description: "Attackers exploit the patched CVE-2026-48558 to drop malware for Windows, macOS and Linux."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, vulnerabilities, malware]
date: 2026-06-30 13:45
---

Attackers are exploiting a critical flaw in the remote support tool SimpleHelp to install a new information stealer called Djinn, Help Net Security reported on 30 June 2026. The vulnerability, CVE-2026-48558, lets an attacker bypass authentication on an internet-facing SimpleHelp server and take over a technician's session. From there, the attacker can push malware to every computer the server manages.

## The flaw

SimpleHelp is a remote monitoring and management (RMM) tool used by managed service providers (MSPs) and internal IT help desks to support and control many computers at once. CVE-2026-48558 is an authentication bypass in its OIDC login, the single sign-on mechanism. Researchers at Horizon3.ai disclosed the flaw on 12 June 2026, along with a technical write-up and indicators of compromise. It had been patched shortly before.

On 29 June, the Adversary Pursuit Group at Blackpoint Cyber reported that the flaw was being exploited in real attacks.

## How the attack worked

According to Blackpoint's analysis, the attackers used their technician session to transfer files and run programs on managed systems. Because RMM tools are built for exactly that, the activity looked like a normal support session.

The first stage was an obfuscated Node.js file of about 1.08 MB, named jquery.js to look harmless. It was downloaded from a temporary address hosted on Cloudflare and run through node.exe. This loader, which the researchers named TaskWeaver, fingerprints the infected computer and reports back, so the attackers can decide what to install next. The final payload was Djinn Stealer, which reuses TaskWeaver's obfuscation and contains the same RSA public key.

## What Djinn steals

Djinn runs on Windows, macOS and Linux and targets the kind of secrets that developers and IT staff keep on their machines:

- Cloud credentials for AWS, Azure, Google Cloud, Okta, Vercel and many other services.
- Source-control access and SSH keys.
- Tokens for package registries such as npm, PyPI and Maven.
- Configuration files of AI coding assistants, including Claude, Gemini and Codex.
- Cryptocurrency wallets and browser and shell data.

The researchers warned that the damage may outlast the infection: "The most damaging outcome may (…) occur after the original endpoint has been isolated." Stolen cloud keys and tokens keep working until they are revoked.

## The response

CISA added CVE-2026-48558 to its Known Exploited Vulnerabilities catalogue. Under Binding Operational Directive 26-04, US federal civilian agencies must apply mitigations by 7 July and carry out forensic checks on affected systems.

MSPs and IT teams that use SimpleHelp should install the patch, restrict access to the server from the internet and look for signs of earlier compromise. Anyone whose machine may have been reached should rotate cloud credentials, SSH keys and package tokens.

## Why it matters

RMM tools are a favourite target because one compromised server gives access to many customers at once. SimpleHelp itself was abused in ransomware attacks in 2025. A stealer that specifically collects AI assistant settings and package registry tokens also shows how attackers are adapting to developer workflows, where one stolen token can lead to a supply chain attack.

Also reported by [BleepingComputer](https://bleepingcomputer.com/news/security/hackers-exploit-critical-simplehelp-flaw-deploy-new-djinn-infostealer-taskweaver-malware).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/simplehelp-vulnerability-exploited-cve-2026-48558/), 30 June 2026
