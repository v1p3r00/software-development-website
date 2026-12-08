---
title: "VeraCrypt developer warns of Windows boot issues after Microsoft account lock"
description: "Some encrypted PCs may fail to start."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, open-source, encryption]
date: 2026-04-08 18:45
---

The developer of VeraCrypt, the open source disk encryption tool, says Microsoft has blocked the account used to sign its Windows drivers and bootloader. Without a new signature, Windows users who encrypt their system drive with VeraCrypt could face boot failures later this year. TechCrunch reported the problem on 8 April 2026.

## What happened

Mounir Idrassi, the Japan-based developer who maintains VeraCrypt, wrote on the project's SourceForge forum on 30 March that Microsoft had "terminated the account I have used for years to sign Windows drivers and the bootloader." According to Idrassi, there was no explanation, no way to appeal and no way to reach a person at Microsoft. Microsoft did not immediately comment to TechCrunch.

As long as the account is locked, Windows users cannot receive VeraCrypt updates. The Linux and macOS versions are not affected.

## The boot problem

The bigger risk comes from a planned certificate change. According to Idrassi, users with system encryption "may face boot issues after July 2026 because Microsoft will revoke the" certificate authority that was used to sign the VeraCrypt bootloader. A GitHub issue linked by Idrassi puts the date around late June.

"A new Microsoft CA must be used for bootloaders to continue working," Idrassi wrote. Without access to the account, "I will not be able to apply the required new signature to VeraCrypt, making it impossible to boot." Idrassi added that it "would essentially mean a death sentence for VeraCrypt."

Speaking to TechCrunch, Idrassi stressed that "there are no security issues identified currently."

## About VeraCrypt

VeraCrypt is the successor to TrueCrypt and encrypts individual files, containers and whole system drives, including protection before Windows starts. The latest Windows release, 1.26.24, came out in May 2025, and its installer has been downloaded nearly a million times.

## Part of a wider problem

VeraCrypt is not alone. WireGuard developer Jason Donenfeld and the VPN provider Windscribe have also reported locked Microsoft developer accounts, apparently after a verification process in Microsoft's Windows Hardware Program. TechCrunch compared the case with that of developer Paris Buttfield-Addison, who lost access to an Apple account earlier in the year and got it back only after the story spread widely online.

Users who rely on VeraCrypt system encryption should keep an eye on the project's announcements and make sure they have a recovery disk and backups.

Also reported by: [TechCrunch on WireGuard](https://techcrunch.com/2026/04/08/wireguard-vpn-developer-cant-ship-software-updates-after-microsoft-locks-account/)

Source: [TechCrunch](https://techcrunch.com/2026/04/08/veracrypt-encryption-software-windows-microsoft-lock-boot-issues/), 8 April 2026
