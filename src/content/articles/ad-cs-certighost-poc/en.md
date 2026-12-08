---
title: "Exploit code released for a critical AD CS domain takeover flaw"
description: "CVE-2026-54121 is a privilege escalation bug in Active Directory Certificate Services."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-07-27 15:15
---

A proof-of-concept exploit has been published for Certighost, a vulnerability in Microsoft's Active Directory Certificate Services (AD CS) that can let any domain user take over a whole Windows domain. Help Net Security reported on 27 July 2026 that the code for CVE-2026-54121 is now on GitHub. Microsoft fixed the flaw on 14 July 2026, in its July updates.

## The flaw

CVE-2026-54121 is an improper authorisation flaw with a CVSS score of 8.8. It affects various versions of Windows 10 and Windows Server that run AD CS, the Windows service that issues digital certificates inside an organisation. According to Microsoft, "an authenticated attacker could manipulate attributes" in a certificate request to obtain a certificate from Active Directory Certificate Services that they should not get.

The flaw was found by Aniq Fakhrul and Muhammad Ali, who reported it to Microsoft in May 2026. The proof of concept is published in the GitHub repository aniqfakhrul/CVE-2026-54121.

## How the attack works

An attacker needs network access and an ordinary domain account. The attack abuses a fallback lookup, called a "chase", in the certificate authority's enrolment process. Two attributes in the request, cdc (client domain controller) and rmd (remote domain), steer this lookup. The attacker points the certificate authority at a host under their control.

That host passes the checks because, by default, every domain user may create up to ten machine accounts (the ms-DS-MachineAccountQuota setting), and such an account is a valid domain principal. The attacker then receives a certificate that authenticates as a domain controller. With it, they use PKINIT to get Kerberos credentials and run DCSync to extract the secret of the krbtgt account. That gives full control over the domain.

## How serious is it

When it released the fix, Microsoft rated exploitation as "less likely". With a public proof of concept, that assessment may change. Help Net Security reported no known attacks in the wild so far. AD CS has been a frequent target for attackers and penetration testers in recent years, because misconfigurations and flaws in it often lead directly to domain admin rights.

## What to do

- Install Microsoft's July 2026 update. It checks the target of the chase before the lookup happens.
- If the update cannot be installed right away, the vulnerable path can be switched off. According to the researchers, the cdc chase is an optional fallback feature. The command is `certutil -setreg policy\EditFlags -EDITF_ENABLECHASECLIENTDC`, followed by `Restart-Service CertSvc -Force`.
- Consider lowering ms-DS-MachineAccountQuota to zero, so that ordinary users cannot create machine accounts.

Also reported by [BleepingComputer](https://www.bleepingcomputer.com/news/security/new-certighost-poc-exploit-lets-attackers-hijack-windows-domains/amp/).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/07/27/certighost-cve-2026-54121-poc-exploit-released/), 27 July 2026
