---
title: "Patchwork hackers targeted 123 organisations with BADNEWS backdoor, Group-IB finds"
description: "The India-linked espionage group hit government bodies in Pakistan, plus targets in China and Sri Lanka, using hijacked mailboxes and a backdoor in use since 2015."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, espionage]
date: 2026-12-08 07:09
---

The cyber espionage group known as Patchwork has targeted 123 organisations, most of them in Pakistan, in spear-phishing campaigns that deliver its long-running BADNEWS backdoor, according to research by Group-IB covered by The Hacker News on December 7, 2026. More than 100 of the targets are in Pakistan, and about three in five are federal and provincial government bodies.

Patchwork is an India-nexus threat actor that is also tracked as Chinastrats, Dropping Elephant, Louse, Operation Hangover, Quilted Tiger and Zinc Emerson.

## Who was targeted

Beyond Pakistani government bodies, the victim list includes private companies, internet service providers and telecom operators. In China, the group went after universities, research institutions, aerospace companies and energy firms. In Sri Lanka, members of the armed forces were targeted.

## How the attacks work

The phishing emails come from real mailboxes that the attackers had already compromised, which makes them harder to spot. They are written to look like routine business mail, for example submissions for an annual general meeting.

Each message attaches or links to a password-protected RAR archive and includes the password in the text. Inside the archive is a malicious Windows shortcut (LNK) file. When opened, it runs obfuscated PowerShell code that:

- shows a decoy document to the victim,
- downloads a legitimate executable together with a malicious DLL,
- creates a scheduled task that runs every minute.

The legitimate program then side-loads the DLL, which decrypts the BADNEWS payload and runs it in memory. The scheduled tasks are disguised as Google and Microsoft updaters, with names such as GoogleUpdateTask and MicrosoftEdgeUpdateTask.

## The BADNEWS backdoor

BADNEWS collects system information and communicates with its command-and-control server over HTTPS. It can run commands through cmd.exe, upload and download files, launch programs, take screenshots and log keystrokes. The Hacker News reports that the malware has been used exclusively by Patchwork since 2015. Its name comes from its use of RSS feeds, forums, blogs and Dynamic DNS to find its command servers. When Forcepoint first described it in 2016, it called the malware "capable of arbitrary command execution, screenshots, self-updating."

Patchwork's wider toolkit includes Quasar RAT, Brute Ratel C4, xRAT, NDiskMonitor, EyeShell, PGoShell, Protego and VajraSpy.

## What the exposed workspaces revealed

Group-IB also found exposed working directories used by the operators. One file, creds_huge.txt, listed 65 mailboxes paired with 1,200 passwords, and another, creds_focus.txt, held 20 mailboxes with 400 passwords. Both point to password-spraying attacks against email accounts.

A second directory held scripts for reconnaissance, attacks on webmail, SSH and database logins, and exploitation of Roundcube, Zimbra and other internet-facing systems. "Web shell uploads were attempted through HTTP PUT, WebDAV and application upload forms using PHP and JSP files," Group-IB said. The operators also abused Cisco's Smart Install feature to pull configuration data from network devices.

## A neighbouring campaign

The Hacker News also described activity by Bitter, another South Asia-focused group also known as Manlinghua. According to the 360 Advanced Threat Research Institute, Bitter targeted an unidentified Chinese organisation between October 28 and November 17, 2026. It used Remote Desktop, a scheduled task named VerifiedUpdaterTaskMachine that imitated Microsoft OneDrive, backdoors and attempts at lateral movement.

## Why it matters for your business

Most organisations are not targets of state-linked espionage, but the techniques in this campaign are common and cheap to defend against.

- Treat password-protected archives in email with suspicion, especially when the password is in the same message. Many mail filters cannot scan inside them.
- Block or alert on LNK files arriving from email and on PowerShell launched by them.
- Review scheduled tasks that run every minute or claim to be browser updaters from unusual paths.
- Protect mailboxes with MFA and lockout policies. Patchwork's password lists show that spraying against webmail remains a working entry point.
- Patch internet-facing mail servers such as Roundcube and Zimbra promptly, and disable Cisco Smart Install where it is not needed.

Source: [The Hacker News](https://thehackernews.com/2026/12/patchwork-hackers-target-123.html), [Group-IB](https://www.group-ib.com/blog/patchwork-exposed/)
