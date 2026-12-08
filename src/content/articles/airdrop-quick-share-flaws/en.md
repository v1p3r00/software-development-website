---
title: "AirDrop and Quick Share flaws affect five billion devices"
description: "Fixes for the file-sharing protocols have started to roll out."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, vulnerabilities, mobile]
date: 2026-06-30 09:15
---

Security researchers have found six vulnerabilities in Apple's AirDrop and in Quick Share, the file-sharing system from Google and Samsung, that together affect more than five billion active devices. Help Net Security reported on 30 June 2026 on the work by Arash Ale Ebrahim and Nils Ole Tippenhauer of the CISPA Helmholtz Center for Information Security in Germany. Fixes have started to roll out.

## The attack scenario

All of the flaws can be triggered by someone nearby with an ordinary laptop that has Wi-Fi, at a distance of about 10 to 30 metres. The attacker does not need to pair with the target or join the same network. That makes the bugs relevant in crowded places such as trains, airports and conferences.

## AirDrop: three crash bugs

The three Apple findings all crash the process that handles nearby sharing:

- A Swift fatalError in the request routing of the sharingd service aborts the process when it receives an unrecognised path. A single request takes down AirDrop, AirPlay, Handoff, Universal Clipboard and Continuity Camera at once.
- Apple's XML property list parser has no depth limit. About 200 nested elements exhaust the stack. This affects macOS, iOS, watchOS, tvOS and visionOS.
- A null pointer dereference in the system's HTTP parser can be triggered by malformed length and chunk headers.

These are denial-of-service bugs. They interrupt services but, as described, do not give the attacker control of the device.

## Quick Share: three more serious findings

- Samsung's implementation handles application messages before the UKEY2 key exchange is complete. Three message types are answered without any secrets being exchanged.
- After the key exchange, three of seven message types are still processed without encryption. An attacker on the same Wi-Fi network can keep a session alive and feed the server addresses of the attacker's choosing.
- The Windows client contains a use-after-free bug, triggered when two connections collide on the same identifier. Google paid a bug bounty for it. The researchers confirmed a crash but did not build a working exploit.

## The root cause

According to the paper, the common problem is architectural. Security checks are carried out inside individual message handlers instead of once at a central point. "Authentication and encryption should be enforced once at the […] boundary instead of relying on individual protocol handlers," Ale Ebrahim told Help Net Security.

## Patch status

Apple has fixed one AirDrop bug in a software update. It has a CVE number, but the advisory was not yet public. The other Apple reports are still under coordinated disclosure. Google has fixed the Windows use-after-free and a CVE is pending. The two Samsung issues are still being investigated.

The researchers published their fuzzer, crash scripts and protocol notes so that others can test the systems.

## What users should do

Install system updates as they arrive. Where possible, set AirDrop and Quick Share to receive only from contacts, or turn them off in public places when they are not needed.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/apple-airdrop-google-samsung-quick-share-vulnerabilities/), 30 June 2026
