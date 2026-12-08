---
title: "Hijacked Snap Store apps push crypto stealers to Linux users"
description: "Attackers take over expired publisher domains to seize accounts."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, security, malware]
date: 2026-01-21 12:15
---

Attackers have taken over trusted publisher accounts on Canonical's Snap Store by buying up expired domains, then used them to push crypto wallet stealers to Linux users. Help Net Security reported the campaign on 21 January 2026, based on a warning from Alan Pope, a long-time Ubuntu community member and former Canonical developer.

## How the takeover works

Instead of creating new accounts, the attackers look for snaps whose publisher's domain registration has lapsed. They register the expired domain, which gives them control of the email address tied to the Snap Store account. "In at least two recent cases the attackers took over domains" from genuine Snap publishers, Pope wrote, naming storewise.tech and vagueentertainment.com. Pope added that there are "almost certainly more."

With the email in hand, the attackers trigger a password reset, take over the established account and push a new, malicious revision of a snap that was previously harmless. Users who already have the app installed receive the malware through automatic updates.

## What the malware does

The malicious snaps pose as crypto wallet apps such as Exodus, Ledger Live or Trust Wallet. According to Pope, they "looked normal" but asked users for their wallet recovery phrase and sent it to servers controlled by the attackers.

## Earlier tricks

The campaign has changed over time. At first the attackers published fake wallet apps from new accounts. Later they used lookalike characters from other alphabets to slip names past text filters. Another method was bait and switch: publish a harmless snap, often a supposed game, wait for approval, then push the wallet stealer in a second revision.

## Response and advice

Canonical has removed the malicious snaps. Pope says more is needed, such as monitoring publisher domains for expiry, extra checks on dormant accounts and mandatory two-factor authentication. Users should get crypto wallets from the official project websites, and publishers should keep their domains registered and turn on 2FA for email and Snapcraft accounts.
Also reported by: https://blog.popey.com/2026/01/malware-purveyors-taking-over-published-snap-email-domains/

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/linux-malware-snap-store/), 21 January 2026
