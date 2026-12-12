---
title: "GitHub says May breach hit about 4,300 internal repos and exposed some enterprise customer data"
description: "GitHub raised its count of stolen internal repositories from about 3,800 to 4,300 and confirmed that some data enterprise customers shared with it was exposed."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, github, supply-chain]
date: 2026-12-12 07:49
image: /articles/github-internal-repos-breach/share.jpg
---

GitHub has published a follow-up on the breach of its internal systems in May 2026, saying the attackers copied about 4,300 internal repositories, roughly 500 more than the company first confirmed. In the update, released on Thursday, the Microsoft-owned code hosting platform also confirmed that some data enterprise customers had provided to GitHub was among the stolen material. The data sat in GitHub's own internal repositories, not in customer accounts.

"No data hosted within customer enterprises, organizations, or repositories was impacted," GitHub said, according to The Hacker News. The company has not said how many customers are affected and describes the exposure as limited.

## What was exposed

According to The Hacker News, the customer-related data consists mainly of operational and administrative records about account setup, support, platform administration and configuration. Some of the records include names and business contact details. GitHub notified affected organizations through their designated security contacts. Organizations that were not contacted had no customer information in the reviewed data.

One of the copied repositories held the private key GitHub uses to sign GitHub Enterprise Server update packages. GitHub replaced that key in May and sent rotation instructions on 26 May. It reports no misuse, but administrators of self-hosted GitHub Enterprise Server who have not yet switched to the new key should do it now.

## How the attackers got in

The intrusion started with a software supply chain attack. On 11 May, malicious versions of 42 `@tanstack/*` npm packages stole credentials from machines that installed them. On 18 May, the attacker used a stolen token to publish a malicious version (18.95.0) of the Nx Console extension for VS Code. Auto-update installed it on a GitHub employee's laptop.

The malware stole the employee's GitHub CLI OAuth token. With that token and compromised bot credentials, the attacker copied internal repositories and ran unauthorized GitHub Actions workflows in 11 of them that printed out the secrets available to them. BleepingComputer reports that the attackers also queried GitHub's internal API and Slack workspace for secrets.

The malicious extension is tracked as CVE-2026-48027 with a CVSS score of 9.3 and has been listed in CISA's Known Exploited Vulnerabilities catalog since 27 May. The first clean release is 18.100.0. Anyone who installed 18.95.0 should rotate every credential that machine could reach.

GitHub first disclosed the incident on 20 May. A day earlier, a cybercrime group calling itself TeamPCP claimed on a forum that it held about 4,000 private GitHub repositories and asked for at least 50,000 dollars. GitHub had called that claim "directionally consistent" with its findings but has not formally attributed the attack.

## GitHub's response

GitHub says the intrusion was contained as of 23 May. It rotated and revoked credentials, reimaged affected laptops and fixed a limited number of flaws found while reviewing the stolen code. Since 10 June it has enforced pinning of third-party GitHub Actions to full commit SHAs across about 1,950 internal repositories.

Work still in progress includes an allowlist for VS Code extensions, automatic revocation of tokens that behave unusually, workflow logs that cannot be erased and tighter limits on Slack integrations. GitHub says it does not expect further impact and will contact customers directly if that changes.

## Why it matters for your business

The breach shows how one compromised developer tool can lead to the core systems of a large platform. A poisoned npm package led to a poisoned editor extension, which led to a stolen token on a single laptop. If your teams use VS Code extensions or npm packages with auto-update, the same chain applies to you.

Practical steps: check whether anyone on your team installed Nx Console 18.95.0 and rotate credentials if so. If you run GitHub Enterprise Server, confirm that the new update signing key is in place. Pin third-party GitHub Actions to commit SHAs instead of tags, and review which extensions developers are allowed to install. If GitHub contacted your security contact about this incident, review which account and support details you had shared with the company.

Source: [The Hacker News](https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident/)
