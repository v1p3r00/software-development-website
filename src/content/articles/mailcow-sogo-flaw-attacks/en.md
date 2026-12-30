---
title: "Attackers target mailcow mail servers through a SOGo flaw, update 2026-12b fixes it"
description: "The hole in the webmail part can open every mailbox on a server without a login. Only mailcow 2026-12b, released on December 28, contains the fix."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, security, email]
date: 2026-12-30 07:13
image: /articles/mailcow-sogo-flaw-attacks/share.jpg
---

The developers of mailcow, a free package for running your own mail server, are warning of attacks on SOGo, the webmail and calendar service that is part of it. The fixed version, mailcow 2026-12b, was released on December 28, 2026. The flaw can give an attacker access to every mailbox on the server without a password.

SOGo is switched on by default in mailcow, so the warning concerns nearly everyone who runs it and has not updated.

## What the flaw does

An outsider can read files inside the SOGo container, the separated part of the system where the webmail runs. Among them is an internal master credential for Dovecot, the program that stores the mail. Whoever has it can sign in as any user of the server.

The flaw does not have a CVE number yet. mailcow has not said what the reported attacks looked like, how many servers were hit or whether mail was read. It also gives no list of traces to look for in the logs.

The report and the temporary protection rules came from a researcher using the name TeamAggroDEV.

## The version number does not help

Both the vulnerable and the fixed build contain SOGo 5.12.14, so looking at the SOGo version tells you nothing. The difference is in the images:

- sogo-mailcow: 5.12.14-1 is vulnerable, 5.12.14-2 is fixed
- dovecot-mailcow: 2.3.21.1-7 is the new one, 2.3.21.1-6 the old one

The releases 2026-12 of December 16 and 2026-12a of December 17 do not contain the fix. Older installations are covered by the same warning.

## How to fix it

- Run `./update.sh` in the `mailcow-dockerized` folder to get 2026-12b.
- If you set `DOVECOT_MASTER_PASS` by hand in `mailcow.conf`, change it after the update and apply it with `docker compose up -d`. If you never set it, you have nothing to do here, because mailcow creates a new internal credential at every Dovecot restart.
- If you cannot update now, switch SOGo off with `SKIP_SOGO=y` in `mailcow.conf`, then run `docker compose up -d`. Until you turn it back on, webmail and calendar, contact and ActiveSync synchronization will not work. The project also offers three nginx rules as another temporary solution.

After the update the internal credential is accepted only from the server itself and from the SOGo container, so it would be of less use to a thief.

## SOGo outside mailcow has no official fix

The Hacker News points out that the corrections in SOPE, the framework SOGo is built on, had been public on GitHub since December 9. That is 19 days before they reached mailcow. Alinto, the company that maintains SOGo, has not yet released a version with them. Its latest release is 5.12.14 of November 24, so administrators who run SOGo without mailcow have no fixed official version to install.

## Why it matters for your business

Mailboxes are the key to most other accounts, because password reset links arrive there. If your company or your IT provider runs mailcow, ask today which release is installed. The only correct answer is 2026-12b or later.

If the server was open to the internet before the update, change the passwords of the most important mailboxes, check the forwarding rules, and look at recent logins to accounts such as banking, domain registration and social media. If you use SOGo elsewhere, consider limiting access to a VPN until a fixed release appears.

Source: [The Hacker News](https://thehackernews.com/2026/12/mailcow-warns-of-attacks-targeting-sogo.html)
