---
title: "Chinese state hackers exploit a Cisco zero-day"
description: "Researchers found hundreds of exposed customers."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, vulnerabilities, apt]
date: 2025-12-19 22:15
---

Hundreds of Cisco customers are exposed to a hacking campaign that Cisco attributes to Chinese government-backed hackers, according to internet scanning organisations. TechCrunch reported on 19 December 2025 that the attackers are exploiting CVE-2025-20393, a zero-day vulnerability for which no patch is available yet.

## What is affected

According to Cisco's advisory, the flaw is in software used by several products, including Cisco Secure Email Gateway and Secure Email and Web Manager. Systems are vulnerable only if they can be reached from the internet and have the "spam quarantine" feature enabled. Neither setting is on by default.

Cisco disclosed the campaign on Wednesday, 17 December. Its threat intelligence unit Talos says the attacks have been going on since "at least late November 2025".

## How many systems

Cisco has not said how many customers were hacked or might be vulnerable, and it did not answer TechCrunch's question about whether it could confirm outside figures. Piotr Kijewski, CEO of the Shadowserver Foundation, said the exposure "seems more in the hundreds rather than thousands or tens of thousands." According to Kijewski, Shadowserver did not see widespread activity, likely because "current attacks are targeted." India, Thailand and the US together had dozens of affected systems at the time of the report.

Censys, another company that scans the internet, said it observed 220 Cisco email gateways exposed online.

## No patch, rebuild advised

There is no fix yet. For systems that have already been compromised, Cisco recommends rebuilding the appliances. The company calls this "the only viable option" to remove the persistence mechanism the attackers install.

Source: [TechCrunch](https://techcrunch.com/2025/12/19/hundreds-of-cisco-customers-are-vulnerable-to-new-chinese-hacking-campaign-researchers-say/), 19 December 2025
