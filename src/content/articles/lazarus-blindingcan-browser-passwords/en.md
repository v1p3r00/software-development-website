---
title: "Lazarus returns with a rewritten BLINDINGCAN backdoor that goes after Chrome and Edge passwords"
description: "Gen Digital found the new version on a computer in Japan in November. It can collect the key that unlocks saved passwords and cookies."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, malware, browsers]
date: 2026-12-27 07:18
image: /articles/lazarus-blindingcan-browser-passwords/share.jpg
---

The North Korea-linked Lazarus Group has rewritten its BLINDINGCAN backdoor and used it with tools that help decrypt passwords saved in Chrome and Edge. Alexandru-Cristian Bardaș, a researcher at Gen Digital, analyzed the new version after it was used against a computer in Japan in November 2026. The Hacker News reported the findings on December 25.

BLINDINGCAN, also called AIRDRY or ZetaNile, gives attackers remote control of a computer. The US cybersecurity agency CISA first documented it in August 2020. It has been tied to Operation Dream Job, a long-running campaign that lures people with documents made to look like job offers.

## Old commands, new shell

The new version accepts the same commands as the one seen in October 2025. Almost everything around them has changed. According to the analysis, "the cryptography, transport, configuration storage and evasion were replaced."

The malware arrives in two parts. A small loader runs inside a normal Windows process, contacts the attackers' server and fetches the main program. The traffic is encrypted a second time inside an ordinary HTTPS connection. If the server does not answer after ten attempts, the loader tries again through the system's proxy settings.

## How the browser passwords come into it

Chrome and Edge protect saved passwords and cookies with a key that is tied to the browser, a feature called App-Bound Encryption. The researcher found two ways around it on the victim's computer:

- ChromElevator, a publicly available tool that bypasses this protection, was found in memory
- a separate component collected the browser's protected key, so the attackers could decrypt passwords and cookies later on their own machine

Stolen cookies matter as much as passwords. A valid session cookie can let someone into an account without a new login. The attackers also installed a component that records keystrokes and the clipboard.

## Where it has been seen

The earliest trace of the toolset is from September 2, 2026, on a computer in the Philippines. A second machine in Japan with the same loaders turned up in mid-December.

Three confirmed computers in two countries is a small number, which fits a targeted operation better than a mass attack. The report does not name the victims or say what they do.

## What the researchers could not establish

It is not known how the attackers first got into the computer. Some encrypted files were not recovered, and one copy of a loader was incomplete. It is also unclear whether ChromElevator is delivered in every case.

## What it means for you

Most home users are not the target of this group. People in companies that interest state-backed hackers should be more careful, above all with job offers.

- Do not open a job description or a test task from a stranger on your work computer. Check the offer on the company's own website first.
- Keep important passwords in a dedicated password manager, and protect the accounts with a passkey or a hardware key.
- If a computer has been infected, changing passwords is not enough. Sign out of all sessions as well, so stolen cookies stop working, and do it from a clean device.
- Company administrators can look for unknown Windows services and for programs that load libraries from unusual folders.

Source: [The Hacker News](https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html)
