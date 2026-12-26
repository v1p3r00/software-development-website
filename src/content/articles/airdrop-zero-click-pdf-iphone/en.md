---
title: "AirDrop flaw let a nearby attacker send files to an iPhone without a tap, iOS 27.3.1 fixes it"
description: "Security firm Calif says a certificate bug let attackers pose as the phone's owner over AirDrop. Apple fixed it on December 21. Update all your devices."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Internal components of a wireless router"
coverCredit: "Photo: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-news, security, apple]
date: 2026-12-26 07:46
image: /articles/airdrop-zero-click-pdf-iphone/share.jpg
---

A flaw in how Apple devices check digital certificates let a nearby attacker pose as the owner of an iPhone over AirDrop, security firm Calif reported on December 24. The phone then accepted a file by itself, with no tap from its owner. Apple fixed the bug on December 21 in iOS 27.3.1.

The bug is tracked as CVE-2026-114015. Apple's own security notes mention only a risk that network traffic could be intercepted. They do not mention AirDrop, according to The Hacker News.

## How it worked in broad terms

AirDrop does not ask for permission when you send a file between two devices signed in to the same Apple Account. The attack took advantage of that. Because of the certificate error, the phone believed the sender was one of its owner's own devices.

Calif, whose research was led by Stefan Esser, tested an iPhone 18 Pro with iOS 27.3 and an iPhone 15 Pro with iOS 27.2.1. The AirDrop setting that accepts files from contacts only did not stop the attack.

The error is in Apple's own version of the BoringSSL encryption library. The original library is not affected, its maintainers say. Calif credits the discovery of the certificate bug to Substrate, OpenAI, Anthropic and Katherine Joan Leaver, and presents the AirDrop attack as its own work.

## What has not been proven

Calif says it went further and used three more flaws, starting with the PDF viewer, to take full control of a test phone. It has not published those steps and says details will follow. Nobody independent has confirmed the full takeover.

No attacks on real users have been reported. The severity score of 8.1 out of 10 covers the certificate bug alone, not the AirDrop attack built on it.

## The update does not solve everything

Two problems remain, according to the researchers:

- If an attacker has already broken into one device on your Apple Account, they can copy its AirDrop key. With that key a file was still accepted automatically on iOS 27.3.1.
- Esser says a separate bug also allows delivery without a tap on iOS 27.3.1. It has been reported to Apple and no details have been released.

Apple had not publicly commented on the AirDrop findings when The Hacker News published its report on December 25.

Lockdown Mode, Apple's strict protection setting, helped in the tests. The phone showed a normal request instead of accepting the file. The false sender still looked trustworthy, though.

## What it means for you

Open Settings, General, Software Update and install iOS 27.3.1 or later. Do the same on every device that uses your Apple Account, because one outdated device can put the others at risk. Older iPhones such as the XS and XR get the fix in iOS 18.7.13, and there are updates for iPads, Macs and Apple Watch as well.

If a device can no longer be updated, set AirDrop to Receiving Off. Decline any AirDrop request you did not expect, even if it carries a familiar name.

Companies should check that work iPhones have actually installed the update. People with a higher risk of targeted attacks, such as journalists and executives, can also turn on Lockdown Mode.

Sources: [Calif](https://calif.io/research/airdrop), [The Hacker News](https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html)
