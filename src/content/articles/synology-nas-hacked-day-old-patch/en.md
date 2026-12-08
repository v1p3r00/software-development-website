---
title: "Synology NAS owner hacked through a flaw whose fix was one day old, pulls network cables within minutes"
description: "An attacker used CVE-2026-120382 in Synology DSM to take over a NAS without logging in. The owner spotted DSM alert emails and cut the connection."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2.5-inch SATA solid-state drive"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-news, security, nas]
date: 2026-12-08 07:28
---

A Synology NAS owner had their device taken over through a critical flaw in the DiskStation Manager (DSM) operating system only one day after a fix became available, Tom's Hardware reported on December 7. The owner described the intrusion in a post on the r/synology subreddit and said they pulled the network cables a few minutes after the attack started, once DSM notification emails revealed what was happening.

The flaw is CVE-2026-120382, a critical bug in the OAuth API of DSM with a CVSS 3.1 score of 9.8.

## The vulnerability

Synology published advisory Synology-SA-26:21 on November 19, 2026. It describes an improper neutralization of argument delimiters (CWE-88) in the DSM OAuth API that lets remote attackers "read or write arbitrary files and conduct denial-of-service attacks." The CVSS vector shows a network attack with low complexity, no privileges and no user interaction required.

According to Tom's Hardware, anyone who could reach the DSM management interface could use the bug to gain system-level access without logging in. Before a patch arrived, the only mitigation Synology offered was to switch off the OAuth Service package entirely, and the fix took a few days to appear after the flaw was first reported.

The advisory lists these fixed builds:

- DSM 7.4: 7.4.1-90080-2 or later
- DSM 7.3: 7.3.2-86009-6 or later
- DSM 7.2.2 and 7.2.1: 7.2.2-72806-11 and 7.2.1-69057-14 or later, though Synology recommends moving to 7.3.2-86009-6
- DSM 7.1: 7.1.1-42962-10 or later
- BeeStation OS 1.5: 1.5.6-68000 or later

The revision history shows the fixes arriving in stages. The 7.3 and 7.4 builds were marked fixed on November 20, the 7.1, 7.2.1 and 7.2.2 builds on November 24, and BeeStation OS on November 26. DSM Enterprise 1.0, SRM and APM are not affected. ComputingForGeeks noted that DSM 6.2, which stopped receiving security updates in October 2024, does not appear in the table and should be treated as exposed.

## What the attacker did

The owner's account, as summarised by Tom's Hardware, shows how fast the attack moved. The attacker first used the flaw to change the administrator password, then logged in as admin and created a second account.

That second account set up a script that runs at boot and reinstalls a backdoor. The backdoor connects outward to a server controlled by the attacker, so blocking incoming traffic alone would not have stopped it.

The owner received two DSM notification emails, one for the password change and one for the new account, and disconnected the NAS from the network within minutes.

## Why patching was not enough

Tom's Hardware points out that automatic updates are turned on by default only on DSM units from roughly 2025 onward, and that update checks can be set to run daily or weekly. An exploit campaign that starts within a day of a patch can therefore reach devices before they even check for the update. The report does not say whether this owner's NAS had already installed the fix.

The owner now recommends putting the NAS behind a VPN such as Tailscale, or behind a reverse proxy with authentication, instead of exposing DSM directly to the internet.

## Why it matters for your business

Small offices often use Synology boxes for file shares and backups, and many expose DSM to the internet for remote access. This case shows how short the window between patch and attack can be.

- Check the installed DSM build against the advisory and update now.
- If the OAuth Service package is not needed, turn it off.
- Stop exposing the DSM login page to the internet. Use a VPN or an authenticated reverse proxy.
- Keep DSM email notifications switched on. They gave this owner the warning to act.
- If the admin password was changed or an unknown account appeared, assume the device is compromised, check startup scripts and restore from a clean backup.

Source: [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/synology-nas-unit-gets-hacked-via-an-exploit-whose-fix-was-only-one-day-old-owner-forced-to-yank-out-network-cables-a-few-minutes-after-intrusion), [Synology-SA-26:21](https://www.synology.com/security/advisory/Synology_SA_26_21), [ComputingForGeeks](https://computingforgeeks.com/synology-dsm-cve-2026-120382/)
