---
title: "EvilTokens kit drives device code phishing against Microsoft 365"
description: "The toolkit is sold as a service on Telegram."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, phishing]
date: 2026-03-31 20:45
---

A new phishing kit called EvilTokens is behind a sharp rise in device code phishing against Microsoft 365 users, according to researchers at Sekoia and Mnemonic. Help Net Security reported the findings on 31 March 2026. The kit is sold as a service through Telegram and bundles the phishing step with tools for taking over and searching hijacked mailboxes.

## How device code phishing works

Microsoft's device authorisation flow is meant for devices without a proper keyboard. Microsoft describes it as a way to "sign in to input-constrained devices such as a smart TV, IoT device, or a printer." The device shows a short code, and the user enters it on Microsoft's real login page from a phone or computer.

Attackers abuse this. They start a genuine device authorisation request themselves and trick the target into entering the code. Because the victim logs in on Microsoft's own page, with their own password and multi-factor authentication, nothing looks wrong. The attacker then collects access and refresh tokens that grant entry to the account.

## What EvilTokens offers

The kit provides decoy pages with lures and instructions, hosted by the buyer or the EvilTokens operator. It automates the calls to Microsoft's APIs, sends emails from senders that look trustworthy and uses large language models to write phishing emails. Templates imitate email quarantine notices, calendar invites, SharePoint access requests, password expiry warnings, DocuSign and Adobe Acrobat Sign requests, OneDrive shares and eFax notifications.

After a successful attack, "AI Analysis" and "Keyword Scanner" features help sort through the stolen mailbox, apparently with a focus on finance-related messages. Sekoia says the attacker can "leverage the harvested refresh token to register an additional device in Entra ID" and obtain a Primary Refresh Token. "Once a PRT is obtained, the threat actor can silently authenticate as the victim," Sekoia wrote. According to Sekoia, EvilTokens is the only known kit that combines device code phishing with account takeover and post-compromise tools. Mnemonic described it as "a service built not just for initial access, but for faster post-compromise triage."

## Who is targeted

The campaigns documented so far mainly hit employees in finance, human resources and transport and logistics.

## How to defend

The researchers recommend:

- training staff to distrust unexpected login or code requests and explaining what a device authorisation request is
- using Conditional Access to block device code sign-in, or limiting it to approved users, devices or locations
- watching for unusual sign-ins from infrastructure linked to known campaigns
- revoking refresh tokens wherever a compromise is suspected

## Why it matters

Device code phishing sidesteps the usual advice to check the web address, because the login page is genuine. A ready-made kit lowers the skill needed to run such attacks, and the built-in mailbox analysis makes business email fraud faster after the break-in.
Also reported by: [Sekoia](https://blog.sekoia.io/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/eviltokens-phishing-microsoft-365/), 31 March 2026
