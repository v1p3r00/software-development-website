---
title: "Google Drive ransomware detection is now generally available"
description: "Google says its newer model detects 14 times more infections."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, ransomware, cloud]
date: 2026-03-31 11:45
---

Google has made ransomware detection and file restoration in Google Drive generally available. The two features, which entered beta in September 2025, aim to spot ransomware while it is encrypting files on a computer and to let users roll their files back afterwards. Help Net Security reported the general release on 31 March 2026.

## How detection works

The detection runs in Drive for desktop, the app that syncs files between a computer and Google Drive. When it is enabled, files are checked as they sync to the cloud. If the system recognises files that ransomware has encrypted, it pauses syncing automatically, so the damaged versions do not overwrite the good copies in the cloud. The goal is to warn users before all their files are affected.

Users are notified in Drive and by email. Administrators receive alerts in the Security Center of the Google Admin console and by email.

Google says the generally available version uses its latest AI model and recognises more kinds of ransomware encryption, faster than during the beta. According to Google's announcement, "Our latest AI model detects 14× more infections, providing broader protection."

## Getting files back

If ransomware has encrypted files on a computer, users can restore earlier, unencrypted versions from Drive. Drive shows when the suspicious activity started and guides users through recovery. Users and administrators can restore many files at once to a previous state. Restoration covers files changed within the past 25 days in My Drive, Shared with me and internal and external shared drives.

## Settings for organisations

Both features are switched on by default for organisations. Administrators can turn them on or off for each organisational unit in the Admin console, so whether a user sees them depends on the company's settings. Google did not list specific Workspace editions or prices in the material Help Net Security reviewed.

## Why it matters

Ransomware remains one of the most damaging threats to businesses, and cloud sync can spread the damage: encrypted files on a laptop are copied to the cloud and replace the clean versions. Stopping sync at the first sign of encryption and offering a bulk rollback turns Drive into a recovery tool. It does not replace backups or endpoint security.
Also reported by: [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/03/ransomware-detection-and-file-restoration-for-Google-Drive-now-generally-available.html)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/google-drive-ransomware-detection-and-file-restoration/), 31 March 2026
