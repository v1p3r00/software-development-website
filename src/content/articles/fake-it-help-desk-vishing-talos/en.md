---
title: "Fake IT help desk callers needed little more than names and emails"
description: "Cisco Talos says staff opened remote sessions for the callers, and one case ended in ransomware."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, ransomware]
date: 2026-10-30 08:45
---

Attackers who pretended to be IT help desk staff needed little more than employees' names and email addresses to talk them into opening remote access sessions, according to Cisco Talos Incident Response's report on the third quarter of 2026. In one case, the access led to a ransomware attack. Mirko Zorz covered the findings for Help Net Security on 30 October 2026.

## How the scams worked

The attackers contacted employees by phone, email and Microsoft Teams, posing as internal IT support. Talos researcher Aliza Johnson told Help Net Security that the callers seemed to know employee names and email addresses and used identities that imitated real help desk staff, but there was no clear sign of deeper research into the companies or victims.

The targets varied both between and within organisations. The attackers appeared to look for any user who would fall for the call, not specific privileged staff, so protections focused on administrators and executives would have missed many of them. Some attacks were opportunistic. In one, a victim called a fake support number shown in a generic browser scam pop-up that did not even imitate the organisation.

## The VYPR ransomware case

In the ransomware case, a voice phishing call persuaded a user to start a Microsoft Quick Assist session. Remote management software already on the network then ran PowerShell commands that downloaded and installed an installer package from a remote IP address.

Talos considers VYPR a new and still immature ransomware family. It reuses older leaked source code derived from Conti with few changes. The operators loaded vulnerable drivers to gain kernel access and disable endpoint detection tools, a method known as "bring your own vulnerable driver", and stole data over several days, which Talos says is unusual. The group had no leak site until after the engagement ended.

## AI coding tools appear in cases

Talos also saw AI developer tools in its cases. On one infected Mac, an attacker's script searched the keychain for Claude Code credentials, although there was no sign the credentials were used. In another case, an insider hired under false credentials installed GitHub Copilot CLI and Claude Code. Investigators found no malicious activity, but noted the access could have enabled automated misuse.

## The numbers

Ransomware rose to 27% of Talos' incident response cases in the quarter. Among cases with a known entry point, phishing accounted for 37%, down from more than half in the previous quarter. Exploitation of public-facing applications, credential and secret management problems, and weak authentication or MFA each stood at 33%. Insufficient logging was the most common weakness, in more than 40% of cases.

## What Talos recommends

Talos advises phishing-resistant MFA, such as FIDO2 or WebAuthn hardware keys, instead of push or SMS prompts, and help desk verification before employees can enrol new MFA methods. Organisations should keep at least 90 days of centralised logs, forwarded off each device so they survive tampering and rebuilds.

Also reported by [Cisco Talos](https://talosintelligence.com/IR).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/cisco-talos-it-help-desk-vishing/), 30 October 2026
