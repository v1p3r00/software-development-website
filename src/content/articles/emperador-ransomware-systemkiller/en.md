---
title: "Emperador ransomware uses a Microsoft-signed driver tool that shuts down products from 30 security vendors"
description: "Symantec says the SystemKiller tool abuses a legitimate signed driver to kill security software from Microsoft, CrowdStrike, SentinelOne, ESET and others."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security]
date: 2026-12-11 07:09
image: /articles/emperador-ransomware-systemkiller/share.jpg
---

The Emperador ransomware group is using a previously unknown tool called SystemKiller to switch off security software before encrypting victims' systems, according to research from Symantec's Threat Hunter Team reported by BleepingComputer. The tool abuses KSLDriver.sys, a legitimate kernel driver signed by Microsoft, to gain kernel-level access and terminate processes belonging to products from at least 30 security vendors, including Microsoft, CrowdStrike, SentinelOne, Sophos, ESET, Kaspersky, McAfee, Trend Micro and Bitdefender.

Symantec said it had not seen SystemKiller before in its own telemetry or in public reporting. The tool has been used in at least three Emperador attacks.

## How SystemKiller works

SystemKiller is a "bring your own vulnerable driver" (BYOVD) tool. Instead of exploiting a bug in Windows itself, attackers install a legitimate, signed driver that has exploitable behaviour, and use it to act with kernel privileges. Because the driver carries a valid Microsoft signature, Windows loads it without complaint. The research does not explain how the attackers obtained the driver.

According to Symantec, SystemKiller is a modified and extended version of DefenderKiller, an open-source tool. It contains a list of 1,210 hashed process names, of which the researchers were able to identify 138. The tool kills the listed security processes, blocks them from restarting and repeats the termination every five seconds, so that protection cannot come back while the ransomware runs.

## A fast-growing group

Emperador is a relatively new operation. BleepingComputer says it has been active since at least August and lists 63 victims on its data leak site, and it recently claimed an attack against Nestlé. WatchGuard's ransomware tracker first recorded the group in July 2026 and classifies it as ransomware-as-a-service that uses double extortion, combining encryption with the threat to leak stolen files.

In one recent case described by Symantec, the attackers breached a financial services company and then moved into a high-tech manufacturer that belonged to the same corporate group, deploying the encryptor at both.

The encryptor is written in Rust and comes in Windows and Linux builds. It uses ChaCha20 encryption with a hardcoded 32-byte key and a random nonce for each file, and supports full and partial encryption modes. Before encrypting, it disables backups, Windows Volume Shadow Copies, Safe Mode, Task Manager and the Registry Editor, stops database, backup and Exchange services, and encrypts network shares. The ransom note demands payment in Bitcoin or Monero. The operators claim their encryptor processes 100,000 files in 103.47 seconds.

The malware skips 12 countries in the Commonwealth of Independent States region, which points to a possible Russian origin. In a manifesto, the operators call themselves an "apolitical modern RaaS group" and say the exclusion is to avoid conflict because many developers and affiliates come from that region.

## Signs of AI-assisted development

Symantec also noted that "some of the scripts observed in Emperador ransomware incidents show patterns consistent with AI-assisted development," such as rapid, iterative revisions of scripts. The researchers did not find conclusive evidence that AI was used in the attacks themselves.

Symantec has published indicators of compromise from the attacks it observed.

## Why it matters for your business

Tools like SystemKiller mean that endpoint protection can be turned off quietly in the minutes before ransomware runs. Microsoft's vulnerable driver blocklist and features such as Hypervisor-protected Code Integrity can stop known abused drivers from loading, so check they are enabled. Alert on new kernel drivers being installed and on security agents stopping unexpectedly, keep offline or immutable backups that the attackers cannot disable, and load Symantec's published indicators into your detection tools.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/emperador-ransomware-uses-new-systemkiller-tool-to-disable-security/), [WatchGuard Ransomware Tracker](https://www.watchguard.com/es/wgrd-security-hub/ransomware-tracker/emperador)
