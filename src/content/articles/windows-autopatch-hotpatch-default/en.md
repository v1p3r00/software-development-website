---
title: "Windows Autopatch will apply hotpatch updates by default"
description: "The change starts with the May 2026 security update for Intune-managed devices."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, windows]
date: 2026-03-10 16:15
---

Microsoft will turn on hotpatch security updates by default in Windows Autopatch for eligible devices, so security fixes can take effect without a restart. Help Net Security reported the change on 10 March 2026. It applies to devices managed through Microsoft Intune or the Microsoft Graph API, and the first default hotpatches will arrive in May 2026.

## What hotpatching does

Normally, Windows security updates need a reboot to take effect. Until a device restarts, it stays exposed even though the update is downloaded. Hotpatching applies fixes to code in memory while the system runs, so the protection is active right away. Microsoft introduced hotpatch for Windows client devices about a year earlier, but organisations had to turn it on manually.

Hotpatching does not remove reboots entirely. Microsoft releases a baseline update every few months that includes all previous fixes and requires a restart. The hotpatches in between can then be applied without one.

## The timeline

- **1 April 2026:** a tenant wide setting to opt out becomes available.
- **April 2026:** devices install the baseline security update, which needs a restart.
- **May 2026:** eligible devices start receiving hotpatch updates. Because April is a baseline month, deployment starts on 11 May.

A device that is not on the latest baseline first gets that baseline update with a restart. After that, security fixes apply without rebooting.

## Who is affected

The new default only applies to devices that are not already assigned to a quality update policy. Existing settings, including hotpatch configurations, update rings and deferral preferences, stay as they are. Organisations that do not want hotpatching can opt out specific device groups or the whole tenant, although Microsoft recommends keeping it on.

## The benefit

Microsoft says applying fixes without waiting for a restart can help organisations reach "90% compliance in half the time." In large companies, users often postpone restarts for days, which leaves known vulnerabilities open. Removing most of those restarts shortens that window.

## Why it matters

Attackers often start exploiting newly patched flaws within days of Patch Tuesday, so the time between release and installation matters. By making hotpatching the default for managed devices, Microsoft is pushing more organisations to close that gap, while keeping control in the hands of administrators who need different settings.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/microsoft-windows-autopatch-default-security-updates/), 10 March 2026
