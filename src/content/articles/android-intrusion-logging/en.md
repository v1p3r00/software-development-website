---
title: "Android adds Intrusion Logging to uncover spyware"
description: "It is part of Advanced Protection for at-risk users."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, android, spyware]
date: 2026-05-12 21:15
---

Google has launched Intrusion Logging, an Android feature that keeps encrypted forensic logs so that people targeted by spyware can later prove an attack. It is an opt in part of Android's Advanced Protection Mode and was developed with Amnesty International. TechCrunch reported on the launch on 12 May 2026, the same day Amnesty's Security Lab published a technical guide.

## What gets logged

Once a day, the phone creates logs and stores them in the user's Google account, encrypted with a key the user generates. Only the user can decrypt them, not Google or third parties. Keeping the logs in the cloud matters because spyware often deletes evidence on the device itself.

According to Amnesty, the logs cover three kinds of events. Security events include unlock attempts, Android Debug Bridge (ADB) shell commands and file transfers, app installs and removals, and app process starts. DNS events record which hostnames were looked up, by which app, and which IP addresses came back. Connection events show connections to those addresses. TechCrunch adds that the logs also note attempts to delete them. Each record is JSON with a timestamp and the name of the app involved.

## Who it is for

Advanced Protection Mode launched last year and is aimed at people at risk of government spyware or police forensic tools, such as human rights defenders, activists, journalists and dissidents. TechCrunch compares it to Apple's Lockdown Mode. It cites a case in Serbia, where police used a Cellebrite tool to unlock a phone and then installed spyware on it.

Amnesty, which acted as a design partner, called the feature "a fundamental shift in the amount and quality of forensic data available on Android devices." It has updated its open source tools AndroidQF and MVT so investigators can collect and analyse the logs. Its guide explains how to enable the feature in Settings under Security and privacy, Advanced Protection, and how to download and decrypt the logs.

## Limits

Google says the feature is "currently rolling out to all devices running the Android 16 December update and newer," but for now it works only on Pixel phones. Amnesty expects other manufacturers later. The device must be linked to a Google account. Logs cannot be collected after the fact, so the feature has to be on before an attack happens. Because the logs include browsing history and connections, Amnesty stresses that they should only be shared securely and with the user's informed consent.

Also reported by: [Amnesty International Security Lab](https://securitylab.amnesty.org/latest/2026/05/android-intrusion-logging-as-a-new-source-of-data-for-consensual-forensic-analysis/)

Source: [TechCrunch](https://techcrunch.com/2026/05/12/google-launches-new-android-security-feature-to-help-uncover-spyware-attacks/), 12 May 2026
