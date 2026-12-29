---
title: "CISA orders urgent fixes for two exploited flaws in Quantum CatDV Server"
description: "Attackers used the media library software to create their own administrator accounts. Version 10.8.1, released December 4, closes both holes."
cover: "/images/library/lib-creative-studio/cover.webp"
coverAlt: "Control room of a recording studio"
coverCredit: "Photo: Iconicarecordings / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iconica_Vegas_Recording_Studio,_Control_Room.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-12-29 07:36
image: /articles/quantum-catdv-zero-days/share.jpg
---

The US cybersecurity agency CISA added two flaws in Quantum CatDV Server to its list of actively exploited vulnerabilities on December 23, 2026. Federal civilian agencies got only until December 26 to install the fix. SecurityWeek reports that both flaws were used in attacks as zero-days, which means before a correction was available.

CatDV is software for managing video and other media files, formerly sold under the Square Box name. Video teams keep their footage catalogue in it, so the server usually sits close to valuable material.

## The two flaws

- **CVE-2026-156441**, severity 9.1 out of 10. The server did not properly limit who may create user accounts. A remote attacker could make an administrator account.
- **CVE-2026-156442**, severity 7.7. This is an SQL injection, a way to slip database commands into a request. The attacker has to be logged in, and can then read or change data.

All CatDV Server versions before 10.8.1 are affected. Quantum released the corrected 10.8.1 on December 4.

## How the attack worked

According to Quantum, "attackers exploited a vulnerability in CatDV to create unauthorized administrator user accounts". They then logged in with those accounts and used the program's reporting function to write files to the server underneath.

From that position an intruder may be able to run commands, read sensitive system information, collect passwords and other login material, or change the server's settings and data.

Quantum says that it has seen exploitation in a single customer environment. "There is currently no confirmed evidence of data deletion or corruption," the company stated.

## What is not known

The SecurityWeek report does not name the affected customer or the attackers. It also lists no technical traces, such as addresses or file names, that others could search for. One known case does not prove that there were no others, because an extra administrator account is easy to overlook.

## What to do

Quantum's advice is short: "Customers should upgrade using the available fix immediately."

The update closes the holes, but it does not remove an account that an attacker has already created. CISA also requires agencies to check their servers for signs of a break-in, and that is sensible for everyone else. After installing 10.8.1:

1. Go through the list of CatDV administrators and disable every account that nobody recognises.
2. Look for unexpected files on the server, especially ones created through the reporting function.
3. If you find anything suspicious, keep a copy of the logs before cleaning up, and change the passwords stored on that machine.

## Why it matters for your business

Studios, agencies and marketing departments often treat the media server as a piece of production equipment that is best left alone during a project. This case shows why it belongs on the same update list as mail and web servers. If freelancers need access from outside, put the server behind a VPN and do not leave its login page open to the whole internet.

If an outside company runs your CatDV system, ask it in writing which version is installed and whether the administrator accounts were checked.

Source: [SecurityWeek](https://www.securityweek.com/cisa-orders-urgent-fixes-for-two-quantum-catdv-zero-days/)
