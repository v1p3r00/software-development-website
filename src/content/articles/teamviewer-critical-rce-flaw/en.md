---
title: "TeamViewer patches CVSS 10.0 vulnerability chain that allows remote code execution"
description: "TeamViewer released fixes for CVE-2026-125690, a maximum-severity flaw chain in its Remote, Tensor and ONE clients, and urges all users to update now."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Office worker at a desk in a quiet office"
coverCredit: "Photo: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-news, security, remote-access]
date: 2026-12-08 07:47
---

TeamViewer has released security updates for a critical vulnerability chain in its remote access clients that could let an attacker run code on affected devices over a network. The flaw, tracked as CVE-2026-125690, carries the maximum CVSS score of 10.0. The company published security bulletin TV-2026-1017 on Monday, December 7, and shipped fixes for all supported platforms the same day.

The affected products are TeamViewer Remote, TeamViewer Tensor and TeamViewer ONE. TeamViewer DEX, TeamViewer Frontline and TeamViewer Engage are not affected, according to the bulletin.

## How the flaw was found

The issue was reported through TeamViewer's bug bounty program by an independent researcher on December 4, 2026. According to The Hacker News, a company spokesperson described the report as arriving "late on Friday." The researcher has not been named in the bulletin or in the CVE record.

TeamViewer says there is no indication that the vulnerability chain has been exploited and that it was not publicly known before the bulletin went out. "There is currently no indication that the vulnerability chain has been exploited," a spokesperson told The Hacker News.

The company is holding back technical details for now to reduce the risk of attacks. It plans to add them to the TV-2026-1017 bulletin on its Trust Center once customers have had time to update.

## Severity and affected versions

The CVSS 3.1 vector published by TeamViewer describes a network-based attack with low complexity that needs no privileges and no user interaction, with a changed scope and high impact on confidentiality, integrity and availability. That combination is what produces the top score of 10.0.

The fixed versions listed in the bulletin are:

- Windows, Linux and macOS desktop clients (Full Client, Host and QuickSupport, plus the portable Windows and Windows ARM builds): 15.84.7
- Android: QuickSupport 15.84.325, Host 15.84.326, Assist AR (Pilot) 15.84.322, Assist AR Smartglasses 15.84.317 and the SDK 15.84.316
- iOS: QuickSupport 15.84.419 and Assist AR (Pilot) 15.84.425
- Legacy branches: 15.64.12 for Windows 7 and 8, 14.7.48883 for version 14.7, and 13.2.36233 (Windows), 13.2.154025 (Linux) and 13.2.154024 (macOS) for version 13.2

Some legacy Full Client builds can only be updated from inside the product, without a separate download.

## A temporary server-side shield

While customers roll out the patch, TeamViewer has added a protection on its own infrastructure. Clients running affected versions will only accept connections from partners that have connected to them before. New connections become possible only after the device is updated.

The company stresses that this is a stopgap. "This measure does not replace the security update," TeamViewer says. "We strongly urge all users to update to the latest version immediately," the advisory adds.

If an immediate update is not possible, TeamViewer recommends stopping the TeamViewer applications and services on the affected devices until the update is installed. It also advises turning on automatic updates.

## Part of a busy few months

This is the latest in a series of TeamViewer advisories in 2026. On December 3 the company published two other bulletins: TV-2026-1015, covering five client vulnerabilities rated up to CVSS 8.8, and TV-2026-1016, a local privilege escalation in the Remote Management Backup add-on. In September, BleepingComputer reported that TeamViewer had urged users to install version 15.82 to fix five flaws, including a remote session access control bypass.

## Why it matters for your business

Remote access tools are a favourite target because one compromised client can give an attacker direct control of a workstation or server. TeamViewer is widely used by IT support teams and managed service providers, so a flaw that needs no login and no user interaction is a serious risk even without known attacks.

Practical steps for IT teams:

- Inventory every TeamViewer installation, including QuickSupport and Host on servers and mobile devices, and move them to the fixed builds.
- Check legacy branches (13.x, 14.x and 15.64) that may have been left on older machines.
- Where patching has to wait, stop the TeamViewer services as the vendor recommends.
- Watch for the full technical details in the updated bulletin, because published details often speed up exploit development.

Source: [The Hacker News](https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html), [TeamViewer security bulletin TV-2026-1017](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/), [TeamViewer Trust Center](https://www.teamviewer.com/pt/resources/trust-center/security-bulletins/), [BleepingComputer](https://bleepingcomputer.com/news/security/teamviewer-urges-users-to-patch-severe-flaws-as-soon-as-possible)
