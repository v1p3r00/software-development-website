---
title: "Attackers abuse Windows App-V scripts to deliver an infostealer"
description: "Fake CAPTCHA pages trick users into installing Amatera Stealer."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware, windows]
date: 2026-01-27 17:15
---

Attackers are abusing a signed Microsoft script that belongs to Windows App-V to deliver the Amatera information stealer, researchers at the security company Blackpoint have found. Help Net Security reported the campaign on 27 January 2026. The attack begins with a fake CAPTCHA page and is designed to work mainly on corporate Windows systems.

## How the attack starts

Victims land on a fake "human verification" page. It tells them to open the Windows Run dialog, paste a command and run it, a social engineering trick known as ClickFix. Instead of starting PowerShell directly, which many security tools watch for, the command abuses SyncAppvPublishingServer.vbs, a signed Microsoft script associated with Application Virtualization (App-V). Run through wscript.exe, this living-off-the-land binary passes PowerShell commands on through a trusted Windows component.

## A chain of hidden stages

The loader then fetches configuration data from a public Google Calendar file in .ics format to find the next stages. One of them is a PNG image that contains an encrypted and compressed PowerShell payload, which is unpacked in memory. The final stage downloads and runs a Windows program identified as Amatera Stealer, also only in memory. Amatera steals data such as browser credentials from infected machines.

The chain stops if the command was not run manually by a person, which prevents automated sandboxes from seeing the full attack. Help Net Security wrote that the campaign chains signed Microsoft components, checks on user behaviour, third-party services and fully in-memory stages to avoid raising alarms.

## Corporate targets

The trick only works where App-V is present and enabled. That is the case on modern Windows Server versions and on the Enterprise and Education editions of Windows 10 and 11. On Home and Pro editions the chain fails, so the campaign is in practice aimed at company computers.

## How to defend

Blackpoint and Help Net Security recommend:

- training staff to recognise fake CAPTCHA pages
- restricting access to the Windows Run dialog
- turning on full PowerShell logging and watching for suspicious execution
- removing App-V components where they are not needed, or alerting on PowerShell started from App-V scripts

Also reported by: [Blackpoint Cyber](https://blackpointcyber.com/blog/novel-fake-captcha-chain-delivering-amatera-stealer/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/malware-delivery-via-windows-app-v-lolbin/), 27 January 2026
