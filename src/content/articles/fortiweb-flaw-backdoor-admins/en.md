---
title: "Hackers exploit critical FortiWeb flaw to plant admin backdoors that survive patching"
description: "Attackers abuse CVE-2026-142383 (CVSS 9.8) in FortiWeb to create rogue admin accounts and steal configs. Updating does not remove accounts already created."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, fortinet, waf]
date: 2026-12-18 07:44
image: /articles/fortiweb-flaw-backdoor-admins/share.jpg
---

Attackers are exploiting a critical authentication bypass in Fortinet's FortiWeb web application firewall to create rogue administrator accounts, and those accounts stay in place after the appliance is patched. Researchers at Lava Security first saw exploitation on 15 December 2026, less than a week after Fortinet released fixes, BleepingComputer and The Hacker News reported.

## The flaw

The bug, CVE-2026-142383, has a CVSS score of 9.8. Fortinet's advisory classifies it as a path traversal weakness (CWE-22) in the management interface that "may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator." In practice, an attacker sends crafted HTTP requests to an internal FortiWeb endpoint and performs admin operations without logging in.

According to BleepingComputer, the flaw was found by Fortinet Product Security researcher Gwendal Guegniaud with the help of the Claude Mythos AI model. Fortinet disclosed and patched it on 9 December. Its advisory did not mention active exploitation at the time.

## Affected and fixed versions

- FortiWeb 8.0.2 to 8.0.5: upgrade to 8.0.6 or later
- FortiWeb 7.6.5 to 7.6.9: upgrade to 7.6.10 or later
- FortiWeb 7.4.10 to 7.4.13: upgrade to 7.4.14 or later
- FortiWeb 7.2.12: upgrade to 7.2.13 or later

## What the attackers did

A public proof-of-concept exploit appeared around 13 December, according to Lava. Its honeypot went online on 15 December and received the first exploit attempt within two hours. Attempts came from eight sources. Attackers used the flaw to create backdoor admin accounts with names such as "test_admin", "wafadmin" and "sys_admin".

Lava researchers Michael Katchinskiy and Shaul Rachmani described one intrusion in detail. "A day later, an intruder logged in with a backdoor account planted through the vulnerability," they wrote. Within about two hours, the intruder had downloaded a full configuration backup containing admin password hashes, credentials for other services and the TLS private keys of protected sites. The attacker then changed the WAF configuration to expose internal web applications that had not been reachable before, and logged into one of them with credentials taken from the stolen configuration. The session lasted more than two and a half hours. An attempt to break into an internal application server, including more than 120 password guesses against its admin console, failed.

## Patching is not enough

Installing the update closes the hole but does not delete admin accounts that attackers have already created. Those accounts keep working on patched devices. Lava has published indicators of compromise, including IP addresses and account names.

The US Cybersecurity and Infrastructure Security Agency (CISA) has added the flaw to its Known Exploited Vulnerabilities catalogue, giving federal civilian agencies until 19 December 2026 to fix it, according to The Hacker News.

## Why it matters for your business

- Upgrade FortiWeb to a fixed release now, and take the management interface off the internet or limit it to trusted networks.
- After patching, review every administrator account and remove any you do not recognise. Compare against the published indicators.
- If you find signs of compromise, assume the configuration was stolen. Rotate every credential stored on the appliance and reissue certificates whose private keys were on it.
- Check the internal applications behind the WAF for logins from unexpected sources, since the attacker in the honeypot moved on to them quickly.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/), [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html)
