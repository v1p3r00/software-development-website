---
title: "Cisco warns attackers are exploiting a Secure Email Gateway zero-day that grants root access"
description: "CVE-2026-131530 lets an unauthenticated attacker run root commands through a crafted email. Cisco has fixed it through an Anti-Spam engine update."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, cisco]
date: 2026-12-11 07:47
image: /articles/cisco-secure-email-gateway-zero-day/share.jpg
---

Cisco has warned that attackers are exploiting a new zero-day vulnerability in AsyncOS Software for Cisco Secure Email Gateway, its on-premises email security appliance. The flaw, tracked as CVE-2026-131530, sits in the product's Anti-Spam engine and lets an unauthenticated remote attacker run arbitrary commands with root privileges on the underlying operating system. Cisco said it became aware of active exploitation in December 2026, and the US Cybersecurity and Infrastructure Security Agency (CISA) has added the bug to its Known Exploited Vulnerabilities catalog.

The attack needs nothing more than an email. According to Cisco's advisory, an attacker can send a crafted message with code hidden in certain SMTP headers, and the gateway's Anti-Spam engine processes it while scanning the mail. "This vulnerability is due to insufficient protections in the email headers parsing logic," Cisco said in its advisory, as quoted by The Hacker News. "Upon successful exploitation of this vulnerability, attackers may be able to execute commands with root privileges."

## A medium score with a critical rating

The flaw carries a CVSS score of only 6.5, but Cisco has given it a Security Impact Rating of Critical. The company explained that the issue is a chain of weaknesses that are each rated Medium at most, but which together allow an attacker to escalate to root. Cisco also warned that after a successful attack, intruders may remove or hide evidence of the exploitation and other indicators of compromise.

Cisco found the problem during internal security scanning. It has not said who is behind the attacks, how many customers are affected or what the attackers did after gaining access.

The vulnerability affects both physical and virtual Secure Email Gateway appliances, regardless of how they are configured. Cisco Secure Email and Web Manager and Secure Web Appliance are not affected. Customers of Cisco Secure Email Cloud Gateway do not need to act, because Cisco applied the fixes during its standard upgrade process.

## A fix that does not need a reboot

Unlike most AsyncOS fixes, this one does not require a software upgrade or a restart of the appliance. The flaw is fixed for all licensed and supported AsyncOS releases through Anti-Spam engine version 3.13.3-118 and later. Appliances with automatic engine updates turned on should already have it. Administrators who disabled automatic updates need to apply the update manually.

Because the flaw was exploited before the fix, patching alone is not enough. Cisco advises administrators to search the system logs for entries labelled "System Security". One of three messages should appear: one reporting that a suspected compromise indicator was found, one saying the security scan did not complete, and one saying no compromise indicator was found. In the first two cases, Cisco asks customers to contact its Technical Assistance Center (TAC). The company also recommends checking network and firewall logs outside the appliance for suspicious traffic, such as unexpected uploads to external IP addresses or downloads from known malicious ones.

CISA has ordered US federal civilian agencies to apply the fix by 12 December 2026, a deadline of only a few days.

## Not the first attack on this product this year

This is not the first time this year that the same product has been attacked. In September, Cisco patched CVE-2026-76461, an SQL injection in the Secure Email Gateway's email parsing code that was also exploited as a zero-day and also led to root command execution. At the time, CSO Online reported that Cisco warned attackers with root access could alter logs, so log checks on the device itself may not be fully reliable. "A root-level, unauthenticated RCE in an email gateway is about as good a foothold as an attacker gets," Josh Picolet of Team Cymru told CSO Online then.

Email gateways are an attractive target because they sit at the network edge, accept mail from anyone on the internet and see an organisation's entire message flow.

## Why it matters for your business

If you run a Cisco Secure Email Gateway on premises, confirm today that the Anti-Spam engine is at version 3.13.3-118 or later, and run the log check Cisco describes. If the scan reports a compromise or fails, treat the appliance as breached: involve Cisco TAC, review outbound traffic from the device and rotate credentials that passed through it. Cloud gateway customers are covered, but it is still worth checking whether any hybrid or test appliances were left with automatic updates turned off.

Source: [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html), [CSO Online](https://www.csoonline.com/article/4222391/critical-cisco-secure-email-gateway-zero-day-gives-attackers-root-access.html)
