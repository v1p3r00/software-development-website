---
title: "Critical MongoDB Ops Manager flaw lets attackers reset admin passwords"
description: "CVE-2026-155101 lets anyone without a login take over the top account in Ops Manager. Versions 8.0.29 and 9.0.3 fix it, and exploit code is already public."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, security, databases]
date: 2026-12-25 07:33
image: /articles/mongodb-ops-manager-password-reset/share.jpg
---

MongoDB has disclosed a critical flaw in Ops Manager, its on-premises tool for running, monitoring and backing up MongoDB databases. An attacker without any login can set a new password for another account, including the most powerful one, the Global Owner. The bug is tracked as CVE-2026-155101, was announced on 22 December 2026 and is fixed in versions 8.0.29 and 9.0.3.

## How serious it is

The flaw scores 9.3 on the CVSS 4.0 scale and 9.8 on CVSS 3.1. It can be reached over the network, and no action by a legitimate user is needed.

It affects installations that allow people to register themselves, which is the default setting. The cause is an inconsistency in how the password reset feature treats uppercase and lowercase Unicode characters. An attacker can register a lookalike of an existing user name and use the reset process of that account to overwrite the password of the real one.

"This may result in full administrative access to the Ops Manager installation," MongoDB says. The attacker could read and change data in every organisation and project managed there and lock out the real administrators. The accounts in question belong to the Ops Manager console and are separate from the user accounts of the databases themselves.

## Versions

- Affected: 8.0.0 to 8.0.28 and 9.0.0 to 9.0.2
- Fixed: 8.0.29 and 9.0.3, both released on 3 December

The first version of the CVE record did not make clear which releases contain the fix. It was corrected later, and MongoDB added a note to its release notes. The company told The Hacker News that it found the flaw through its internal security programme.

## Is it being exploited

No attacks have been reported so far, and the flaw was not in the US cybersecurity agency CISA's catalogue of exploited vulnerabilities at the last check. CISA does say an attack could be automated. The Hacker News added on 24 December that proof-of-concept exploit code is now public, although the site has not verified that it works.

It is hard to tell how many systems are exposed. BleepingComputer, citing Shodan, writes that more than 157,000 MongoDB servers are visible on the internet, but it is not known how many of them expose an Ops Manager console. Only 255 instances were seen running version 8.0.29.

## What to do

1. Update Ops Manager to 8.0.29 or 9.0.3.
2. If you cannot update at once, set `mms.user.invitationOnly=true` in the configuration file. New users then need an invitation. The Hacker News stresses that this reduces exposure and does not replace the update.
3. Limit access to the console to a VPN or the internal network.
4. Look through the audit log for unexpected password resets and for new accounts whose names resemble those of existing administrators.

## Why it matters for your business

Ops Manager is a central point: whoever controls it reaches every database and backup it manages. If an outside provider runs your databases, ask whether it uses Ops Manager and which version is installed. Management consoles of this kind should not be reachable from the open internet even when they are fully patched.

Sources: [The Hacker News](https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/)
