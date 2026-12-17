---
title: "Germany's BSI uses a malware backdoor to warn infected Android tablet owners"
description: "Since Wednesday the BSI has been showing warnings on cheap Android tablets infected with the Keenadu firmware backdoor, using the malware's own channel."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, malware]
date: 2026-12-17 07:24
image: /articles/germany-bsi-keenadu-android-alerts/share.jpg
---

Germany's Federal Office for Information Security (BSI) began on Wednesday, 16 December, to display security warnings directly on Android devices infected with Keenadu, a backdoor that ships preinstalled in the firmware of low-cost tablets. To do it, the agency sends commands through the malware's own communication channel, so the malware itself draws the warning on screen. The BSI says it is the first time it has warned users directly on their devices, according to its [press release](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/260316_BSI_informiert_Betroffene_Keenadu.html).

## What Keenadu is

Kaspersky disclosed Keenadu in February 2026 and believes it was planted during the firmware build, as a supply-chain attack. Some infected firmware carried valid signatures and reached devices through over-the-air updates. The code injects itself into Zygote, the Android process that starts every app, so a copy runs inside every application. Researchers described the access it gives as "virtually unrestricted control over the victim's device." So far it has mainly been used for ad fraud and redirecting searches, [The Hacker News](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html) reports.

Sophos counted more than 500 compromised devices across nearly 50 low-cost models in 40 countries as of 4 March. Kaspersky reported more than 220,000 detections in the first ten months of 2026 in its own telemetry. The BSI has not said how many devices in Germany it has reached.

## How the warning works

The operation started in May. Under Section 16 of the BSI Act, the agency ordered German internet providers to redirect traffic between infected devices and the attackers' control servers to sinkhole servers run by the BSI. The attackers lose access, and no further malware can be loaded. The federal data protection commissioner approved the measure, and Deutsche Telekom Security supports it. Connection records are deleted after at most three months.

The warning is a banner that cannot be closed for 15 seconds. After that, a reminder stays in the status bar, in German or English depending on the device language. It returns while the infection lasts, at the earliest eight hours after the previous warning. The genuine notice never asks users to tap anything or enter passwords or bank details.

The warning does not remove the malware. A tablet that shows no warning is not proven clean, because only devices whose malware contacts the sinkhole receive it. BSI president Claudia Plattner said mobile devices are increasingly the target of cyberattacks. The same sinkhole technique was used in 2024 against the BADBOX botnet, which cut off at least 30,000 devices in Germany.

## What owners should do

The BSI advises affected users to switch off Wi-Fi and mobile data, enter no passwords or banking details on the device, and ask the manufacturer whether clean firmware exists for the exact model. Passwords for email, Google, banking and other accounts should be changed from a different, trusted device. Antivirus scans and factory resets do not help, because Keenadu sits in the firmware. If no clean update exists, the device should be replaced. The BSI considers a device clean after two days pass without a new warning.

## Why it matters for your business

- Cheap no-name tablets used as kiosks, point-of-sale screens or shared devices are a real risk. Buy from vendors that publish firmware updates and keep an inventory of models in use.
- Keep such devices away from business accounts and internal networks, or isolate them on a separate network.
- If an employee sees the BSI warning on a work device, treat every account used on it as compromised and reset credentials from a clean machine.

Source: [The Hacker News](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html), [BSI](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/260316_BSI_informiert_Betroffene_Keenadu.html), [Kaspersky Securelist](https://securelist.com/keenadu-android-backdoor/118913/)
