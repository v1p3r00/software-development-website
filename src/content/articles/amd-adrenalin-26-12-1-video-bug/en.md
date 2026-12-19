---
title: "AMD Adrenalin 26.12.1 reportedly breaks hardware-accelerated video playback"
description: "Users report stuttering and frame loops in Chrome, Firefox, Edge, VLC and PotPlayer after installing AMD's December 16 driver. Rolling back to 26.11.2 helps."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware, amd, drivers]
date: 2026-12-19 07:12
image: /articles/amd-adrenalin-26-12-1-video-bug/share.jpg
---

AMD's latest Radeon graphics driver, Adrenalin 26.12.1, appears to have introduced a regression in hardware-accelerated video playback on Windows. Users on Reddit report severe stuttering and frames that repeat in a loop while audio keeps playing normally, Wccftech reported on December 18, 2026. The problem shows up in web browsers as well as standalone media players. AMD had not listed it as a known issue at the time of writing.

## What users are seeing

According to posts on the r/AMDHelp and r/Amd subreddits cited by Wccftech, video playback becomes jerky and in some cases a short sequence of frames repeats endlessly. The affected applications include Google Chrome, Mozilla Firefox, Microsoft Edge, VLC and PotPlayer. Because the problem spans so many programs, the common factor is the driver. The issue is reportedly easiest to reproduce when several videos play at the same time.

Only one GPU model is named in the reports, a Radeon RX 7900 XTX. It is not clear how many other cards are affected.

Several common fixes reportedly did not help: clearing shader caches, changing Windows' Multiplane Overlay (MPO) settings and performing a clean driver installation.

## What the driver was supposed to fix

Adrenalin 26.12.1 was released on December 16. According to AMD's release notes, it adds game support for Warhammer 40,000: Dawn of War 4, Rayman Legends Retold and Silver Palace, and support for Microsoft's DirectX Compute Graph Compiler on Radeon RX 9070 and 9060 series cards, Radeon AI PRO R9700 models and Ryzen AI MAX processors.

The list of fixes includes a kernel memory leak when repeatedly opening and closing applications on Radeon RX 5000 series and newer, and frame drops during full-screen YouTube playback in the Naver Whale browser with FreeSync enabled. Other fixes cover crashes and driver timeouts in games such as Crimson Desert, Delta Force and Cyberpunk 2077, and driver timeouts while streaming with OBS on RX 7000 cards. The known-issues section lists problems in Assassin's Creed Black Flag Resynced, Sea of Thieves, Overwatch 2 and Call of Duty titles, but nothing about general video playback.

## Workarounds

Wccftech lists three options for affected users:

- Roll back to the previous driver, Adrenalin 26.11.2. For a clean removal of the current version first, the outlet suggests Wagnard's Display Driver Uninstaller (DDU).
- Turn off hardware acceleration in the affected browsers and media players. This shifts decoding to the CPU, which can raise processor load and power draw during playback.
- Disable Hardware-Accelerated GPU Scheduling (HAGS) in Windows 11 under Settings, System, Display, Graphics, Advanced graphics settings, and restart. Wccftech warns that this can worsen frame pacing and increase tearing with AMD FSR Frame Generation, which AMD recommends using with HAGS enabled.

For users who do not need the new game support or specific fixes in 26.12.1, Wccftech considers rolling back the better choice.

## What comes next

Wccftech reports no official statement from AMD so far. The next steps to watch are whether AMD adds the problem to the known-issues list of 26.12.1 and whether a hotfix or the next regular driver addresses it. Affected users can send details through the bug report tool that comes with the Adrenalin software, which gives AMD data to reproduce the fault.

## Why it matters for your business

Companies that run Radeon-based workstations or PCs for video conferencing, training videos or media work should hold back 26.12.1 on managed machines until AMD confirms or fixes the issue. Where the driver is already deployed and users report stuttering video, rolling back to 26.11.2 is the cleanest fix, since disabling hardware acceleration raises CPU load and disabling HAGS can affect other applications. It is another example of why graphics drivers on business machines are best rolled out after a short waiting period rather than on release day.

Source: [Wccftech](https://wccftech.com/amds-latest-adrenalin-26-12-1-driver-reportedly-breaks-hardware-accelerated-video-playback-causing-stuttering-and-endless-frame-loops/), [AMD release notes](https://www.amd.com/en/resources/support-articles/release-notes/RN-RAD-WIN-26-12-1.html)
