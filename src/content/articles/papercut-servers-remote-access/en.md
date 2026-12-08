---
title: "Attackers plant remote access tools on PaperCut servers"
description: "PaperCut urged customers to limit web access to NG and MF servers to trusted addresses."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-08-31 18:45
---

Attackers are exploiting two zero-day vulnerabilities in PaperCut MF and NG print management servers and installing remote access tools on the hacked machines. PaperCut warned of attacks on 27 August 2026 and has since released several rounds of patches. Help Net Security reported on the campaign on 31 August 2026.

## The vulnerabilities

The attackers chain two flaws. CVE-2026-81578 is an access control problem in PaperCut's web management interface. CVE-2026-82078 is unsafe dynamic class loading in the database connection utilities. Together they let an attacker skip authentication, change the system configuration and run arbitrary Java code with the rights of the PaperCut server process.

PaperCut's first advice was to "immediately restrict web access to trusted IP addresses only." Emergency patches for versions 25 and 26 followed on 28 August, then patches for version 24 with extra hardening. A third round replaced both earlier ones and fixed two regressions. Versions 23 and older will not get a patch, and PaperCut advises upgrading. Site Servers and secondary print servers also need updates, while Print Deploy and Mobility Print are not affected.

## What the attackers do

According to PaperCut, the attackers first list users, privileges, running processes, domain controllers and logged-on sessions. They then download a script called sendit.sh into C:\ProgramData. It silently installs the SimpleHelp remote support tool, sets it to start automatically and checks that it runs. AnyDesk is installed as a second, backup channel. In some cases, endpoint protection blocked the payload and isolated the machine.

Several security companies have confirmed the activity. Rapid7 published a technical analysis, watchTowr found ways around the first patches and an extra authentication bypass, Huntress saw exploitation at two customers, and Defused recorded attempts in its honeypots from 29 August. "An actor is abusing the auth bypass to hijack PaperCut's external user-lookup," Defused said.

## The scale of the risk

Huntress tracks about 2,500 PaperCut installations, and 47% of them run version 23 or older, for which there is no fix. The attackers' final goal is unknown.

## What to do

Administrators should restrict access to the web interface, install the latest patch even if earlier ones are applied, and save logs before updating. Signs of compromise include a Windows service named "Remote Access Service" that runs SimpleService.exe and unexpected AnyDesk installations. Compromised servers should be rebuilt from a clean backup. PaperCut has been targeted before: in 2023, Clop and LockBit affiliates used older PaperCut flaws to deploy ransomware.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/papercut-attack-remote-access-tools/), 31 August 2026
