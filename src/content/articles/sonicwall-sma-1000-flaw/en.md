---
title: "SonicWall warns of suspected attacks on critical SMA 1000 authentication bypass"
description: "CVE-2026-152654 (CVSS 9.8) in the SMA 1000 management REST API lets attackers read and change settings without logging in. Fix: 12.4.3-04052."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, sonicwall]
date: 2026-12-19 07:36
image: /articles/sonicwall-sma-1000-flaw/share.jpg
---

SonicWall has warned customers of suspected exploitation attempts against a critical authentication bypass in its Secure Mobile Access (SMA) 1000 series remote access appliances. The flaw, CVE-2026-152654, has a CVSS score of 9.8 and sits in the appliances' management REST API, according to SonicWall advisory SNWLID-2026-0024 and The Hacker News, which reported it on 18 December 2026.

## The flaw

According to SonicWall, a remote, unauthenticated attacker who can reach the management interface can read the appliance configuration and "can change security-relevant settings." Where SSH access is also reachable, the attacker may be able to take control of the underlying operating system.

SonicWall says it "has been made aware of suspected exploitation attempts targeting this vulnerability." It adds that it has not confirmed exploitation affecting customer systems. The Hacker News reports that the bug was found by Vlad Stolyarov, whom it describes as a member of technical staff at Anthropic.

## Affected and fixed versions

- Affected: SMA 1000 models 6210, 7210 and 8200v running firmware 12.4.3-03670 (platform-hotfix) and older in the 12.4.x branch
- Fixed: 12.4.3-04052 (platform-hotfix) and later
- Not affected: the same models on 12.5.0-03082 (platform-hotfix) or earlier 12.5 releases, and the SMA 100 series

## Workarounds and signs of compromise

Customers who cannot patch immediately should restrict management access to trusted administrative networks and limit SSH access to specific administrator addresses, SonicWall says.

The company also lists signs that an appliance may have been tampered with:

- management API requests from outside administrative networks, especially ones that succeeded without an administrator login
- configuration exports nobody expected
- changes to SSH settings or allowed hosts that no administrator made
- unknown entries in the SSH authorized_keys file
- SSH logins from unfamiliar addresses, particularly as root
- new or modified accounts, scheduled tasks or startup scripts

## Background

SMA 1000 appliances give employees remote access to corporate networks, which makes them a frequent target. 2026 has been a difficult year for the product line. In October, Singapore's Cyber Security Agency warned about another critical SMA 1000 flaw, CVE-2026-102255, with a CVSS score of 10.0, and security vendors reported several rounds of zero-day exploitation against the series earlier in the year.

The new bug is limited to the management interface. Appliances whose management API is reachable only from internal administrative networks are much harder to attack.

## What comes next

SonicWall has not said how many exploitation attempts it has seen or when they started. It has also not named any attacker. Administrators should follow advisory SNWLID-2026-0024 for updates, because the exploitation status may change as SonicWall's investigation continues.

## Why it matters for your business

- Check the firmware version of every SMA 1000 appliance and upgrade 12.4.x systems to 12.4.3-04052 or later.
- Make sure the management interface and SSH are not reachable from the internet. Allow access only from administrator networks.
- Go through the indicators above, especially the authorized_keys file and recent configuration exports, even after patching.
- If you find signs of compromise, assume the configuration has been read and rotate the credentials and keys stored on the appliance.

Source: [The Hacker News](https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html), [SonicWall PSIRT](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024)
