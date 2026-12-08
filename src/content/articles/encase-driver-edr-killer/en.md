---
title: "Old EnCase driver abused to disable 59 security tools"
description: "Its certificate was revoked over ten years ago, yet it still loads."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, malware, windows]
date: 2026-02-05 14:15
---

Attackers have used a driver from an old forensics tool to switch off security software before a planned ransomware attack. Help Net Security reported on 5 February 2026 that researchers at the security firm Huntress found a new EDR killer that can stop 59 endpoint security products. It relies on a kernel driver from EnCase, the digital forensics software originally made by Guidance Software, whose certificate expired and was revoked more than ten years ago.

## How the intrusion unfolded

According to Huntress, the attackers logged in to the victim's SonicWall SSL VPN with credentials that had already been compromised. A denied login attempt was followed about a minute later by a successful one from a different IP address. Inside the network they ran reconnaissance, including ping sweeps and SMB probing, and then deployed the EDR killer.

The tool hides the driver inside itself with a custom encoding. Each byte is replaced by one of 256 English words, which keeps the data from looking random to security tools that measure entropy. Once decoded, the driver is written to disk as `OemHwUpd.sys` in a folder that imitates a hardware vendor component, with timestamps copied from a real system file. It is then registered as a kernel service called "OEM Hardware HAL Service", so it loads at every reboot.

## Killing protected processes

The EnCase driver exposes an interface that, in the words of the Huntress researchers, "allows usermode processes to terminate arbitrary processes". The malware uses it to end security agents from kernel mode, bypassing Protected Process Light, the Windows feature that normally shields such processes. Huntress said the attack was stopped before any ransomware was deployed.

## Why an old driver still loads

Windows Driver Signature Enforcement blocks unsigned or altered drivers, but it does not check certificate revocation lists. Microsoft also allows drivers signed before 29 July 2015 to load if they chain to a supported cross-signed certificate authority. "The EnCase driver's certificate was issued on December 15, 2006, well before this cutoff," the researchers wrote. Microsoft's Vulnerable Driver Blocklist only covers drivers already known to be abused.

## What defenders can do

Huntress and Help Net Security recommend multi-factor authentication on all remote access, regular review of VPN logs, and turning on Memory Integrity (HVCI) so the Microsoft blocklist is enforced. Other steps are Windows Defender Application Control with Microsoft's driver block rules, the Attack Surface Reduction rule against abuse of vulnerable signed drivers, and alerts for new services with hardware-like names created outside normal deployments.

Also reported by: [Huntress](https://www.huntress.com/blog/encase-byovd-edr-killer)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/02/05/edr-killer-vulnerable-encase-driver/), 5 February 2026
