---
title: "DarkMe RAT switches from zero-days to plain phishing emails"
description: "The remote access trojan was earlier tied to a group that targeted traders and crypto users."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-09-23 16:45
---

The DarkMe remote access trojan, previously spread through zero-day exploits against financial traders, has returned in a much simpler campaign that relies on ordinary phishing emails. Security firm Huntress found the same malware at two of its customers. Help Net Security reported the findings on 23 September 2026.

## From zero-days to a fake image

DarkMe was earlier linked to a group known as Water Hydra or DarkCasino, which in 2024 used Windows zero-day flaws to target forex traders and cryptocurrency users, as documented by Trend Micro and SonicWall. The new campaign skips the expensive exploits. Victims receive an email with a link that seems to lead to a PNG image but actually downloads a file named image.pif.

The Huntress analysts explained why this works: "Modern Windows systems execute .pif files as a program, regardless of what the extension implies (or what the icon shows)." Running the file starts a chain of downloads, scripts, DLL calls and code injection.

## Checking for the right victim

The loaders look for about 329 applications on the infected machine, including messaging apps, crypto wallets, trading terminals and VPN clients. Huntress calls this an "inverted sandbox check." If none of these programs are found, the malware stops, which helps it avoid security researchers' test machines. On a suitable target, it sets up persistence through registry values, profiles the system and uses process hollowing to load the final payload.

That payload is DarkMe, a remote access trojan and infostealer written in Visual Basic 6. It targets crypto wallets and can take screenshots. The final command line used to start it was also seen in a 2024 campaign, which gives defenders a useful detection point.

## Who is behind it

Andrew Brandt of Huntress said the firm cannot confirm a link to Water Hydra. Spanish localisation in the compiled DLLs suggests the developer may be in Spain. The motive appears to be financial, and the actors also target children with offers of Roblox Robux or Steam keys. Victims have shifted from niche forex traders to ordinary corporate users.

Brandt and James Northey summed up the change: "As long as these old-school phishing tactics keep working, adversaries have no reason to burn expensive exploits."

## How to defend

Huntress has published indicators of compromise and guidance on detection and clean-up. Organisations should block or flag .pif and other executable attachments and downloads, and train staff that a file icon or name does not show what the file really is.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/darkme-rat-phishing-email-hits-corporate-targets/), 23 September 2026
