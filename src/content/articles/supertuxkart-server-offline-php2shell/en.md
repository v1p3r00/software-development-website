---
title: "SuperTuxKart takes its online server down over the php2shell flaw"
description: "Exploit attempts were seen from 17 October, so the team went offline as a precaution."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, security, gaming]
date: 2026-10-25 07:15
---

The open-source racing game SuperTuxKart has taken several of its online services offline after the disclosure of the PHP2Shell vulnerabilities. The team pulled the server behind its add-ons website and accounts rather than risk an attack. It announced the step on its blog on 24 October 2026, and OMG! Ubuntu reported it the next day.

## Why the server went dark

PHP2Shell is the name for two vulnerabilities, CVE-2026-109618 and CVE-2026-109619, that let attackers run code on servers through PHP. Attempts to exploit them were recorded from 17 October, four days before they were made public. Wikimedia, DeviantArt and several government websites also took systems offline to harden them.

SuperTuxKart's legacy server ran an outdated PHP version, and upgrading it would have meant changing code that is more than ten years old. "We were forced to take the addons website offline due to security risks," the team wrote. An outside security group reviewed parts of the code and advised against putting it back online without a rewrite.

## What still works

The game itself is not affected. Split-screen and local network multiplayer work as before, and so does downloading add-ons in the game. Online play also works for players who are already registered. Account password resets, rankings and uploading new add-ons are unavailable, and new accounts cannot be created for now.

The team says it has detected no breach. Still, its advice is direct: "If your SuperTuxKart Online password is used anywhere else, change it there now." Everyone will have to set a new password when the service returns.

## A rewrite in Python

"A rewrite of the server in Python, built to modern security standards, was already underway and is partly working," the team wrote. The new server already handles online play and add-on downloads. Account creation is still missing, and a security audit is needed before existing accounts can move over. The team expects the full feature set to take many weeks.

The project will not let AI write the replacement. AI may help find bugs, but people must test, read and approve the code, in line with the project's AI policy.

## Fundraiser

SuperTuxKart has started a fundraiser with a goal of $4,000, running until the end of November. A cybersecurity association will match the donations with engineering work. The case shows how small volunteer projects can be hit by a widespread server-side flaw even when their own systems were never breached.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/supertuxkart-goes-offline-php2shell), 25 October 2026
