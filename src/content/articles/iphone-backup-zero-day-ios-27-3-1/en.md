---
title: "iOS 27.3.1 closes an iPhone backup zero-day that Apple says may have been used in targeted attacks"
description: "The flaw in Apple's MobileBackup component, CVE-2026-145459, could let a malicious database run code during a backup. The fix arrived on December 21."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Five smartphones side by side"
coverCredit: "Photo: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-news, security, apple]
date: 2026-12-23 07:46
image: /articles/iphone-backup-zero-day-ios-27-3-1/share.jpg
---

The iOS 27.3.1 update that Apple released on December 21 fixes a flaw in the iPhone backup system that may already have been used against specific people. Apple's security notes describe an "extremely sophisticated attack", 9to5Mac reported on December 22. When the update came out, the company said only that it contained security fixes.

## What the flaw does

The bug is tracked as CVE-2026-145459 and sits in MobileBackup, the component that handles backups on the iPhone and iPad. If the device processes a malicious SQLite database during a backup, an attacker could run their own code on it. SQLite is a common file format that apps use to store data.

Apple's fix limits the folders in which MobileBackup processes these databases. It is included in iOS 27.3.1 and iPadOS 27.3.1.

According to 9to5Mac, the reported attack concerned iPhones running versions older than iOS 27.3, which reached users only a week earlier, on December 14.

## Who found it

Apple credits two researchers: Maddie Stone of OpenAI and Bill Marczak of Citizen Lab at the University of Toronto. Citizen Lab is known for investigating spyware used against journalists and activists.

Stone wrote "Patch your iPhones!" on X on December 21 and called the bug an "in-the-wild 0-day". That term means attackers were using the flaw before a fix existed. Stone also credited OpenAI's GPT-6.2 Cyber model with helping the researchers.

## What is still unknown

Apple has not said who was behind the attack, who was targeted or how many devices were involved. Reuters put the first two questions to the company, which did not immediately respond.

The description points to a small number of chosen targets, and nothing published so far suggests a mass attack on iPhone owners. Once a flaw is public, however, other attackers can study the fix and look for devices that have not been updated.

## Two more fixes in the same update

iOS 27.3.1 and iPadOS 27.3.1 fix two other security problems. One could let an attacker intercept network traffic. The other affected iCloud Private Relay, the Apple service that hides your address from websites, and could reveal your IP address to the sites you visit. Both of these fixes are also in macOS Golden Gate 27.3.1, released on the same day.

## Not the first zero-day this year

Apple also patched a CoreGraphics zero-day in late September. That one was described in the same words, as part of an "extremely sophisticated" attack on targeted people. In February, iOS 26.3 closed another exploited flaw that The Register described as a decade old.

## Why it matters for your business

Installing iOS 27.3 last week is not enough. Open Settings, General, Software Update on every work iPhone and iPad and check that it shows 27.3.1. If you manage devices centrally, approve this version before the holidays and set a deadline for it.

Start with the people who are the most likely targets: managers, finance staff, lawyers and anyone who handles sensitive contacts or negotiations. If a colleague receives a threat notification from Apple, take it seriously and get expert help before wiping the phone, because a reset can destroy evidence.

Sources: [9to5Mac](https://9to5mac.com/2026/12/22/ios-27-3-1-iphone-backup-flaw/), [The Register (September zero-day)](https://theregister.com/security/2026/09/29/apple-patches-coregraphics-zero-day-already-exploited-in-targeted-attacks/5299721), [The Register (iOS 26.3)](https://www.theregister.com/2026/02/12/apple_ios_263/)
