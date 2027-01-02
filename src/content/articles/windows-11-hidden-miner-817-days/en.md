---
title: "Reddit user says a hidden cryptominer ran on their Windows 11 PC for 817 days"
description: "The program posed as WindowsService.exe and reportedly survived a reinstall. It is one person's account, but the same signs can be checked on any PC."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, security, windows]
date: 2027-01-02 07:32
image: /articles/windows-11-hidden-miner-817-days/share.jpg
---

A Reddit user says they found a cryptominer on their Windows 11 computer that had been running unnoticed for 817 days. Wccftech reported on the post on January 1, 2027. The program was disguised as WindowsService.exe and, according to the user, even survived a Windows reinstall.

This is the account of a single person, posted under the name u/-magnanimous. We found no independent examination of the malware. The signs described are still useful, because many miners hide in a similar way.

## How it stayed hidden

A cryptominer uses someone else's computer to earn cryptocurrency. The owner pays for it with electricity, heat, noise and a slower machine.

According to the report, this one was installed on October 5, 2024. It sat in the folder %LocalAppData%\Updates, which Windows does not create by itself. A scheduled task called "Windows Service Task" started WindowsService.exe at every sign-in. The mining itself ran inside a cmd.exe process that showed no window. It used about 99.8% of the processor and roughly 2.4 GB of memory.

The user reinstalled Windows in December 2024 but kept the existing user profile. The folder with the malware was inside that profile, so it came back with it.

## Why Task Manager may not help

The author of the Wccftech article describes an infection of their own. The process disappeared every time Task Manager was opened. They noticed the problem only while gaming, when the RivaTuner Statistics overlay showed unusually high processor load.

TechRadar described another Reddit user's case on December 14, 2026. There, a disguised XMRig miner slowed down whenever Task Manager opened. It had also added itself to the exclusion list of Microsoft Defender, so a full scan would skip it. The user believes it had been there since at least March 2025.

## How to check your own PC

None of these signs proves an infection alone. Several together are a good reason to look closer.

1. **Listen and measure.** Leave the computer idle for ten minutes. If the fans stay loud and the case stays hot, something is working in the background. A monitoring tool other than Task Manager can show the load.
2. **Look at the folder.** Press Windows + R, type %LocalAppData% and press Enter. Check whether there is an Updates folder with programs you do not recognise.
3. **Check scheduled tasks.** Open Task Scheduler and go through the library. Look for tasks that start a file from your user folder at sign-in.
4. **Check Defender's exclusions.** In Windows Security, open Virus and threat protection, then Manage settings, then Exclusions. Remove anything you did not add yourself.
5. **Run an offline scan.** In the same section choose Scan options and then Microsoft Defender Antivirus (offline scan). The computer restarts and is checked before Windows and most malware can start.

Do not delete a file only because its name contains "Windows" or "Service". Many real system files do. Look at where the file is stored and who signed it.

## If you find something

Disconnect the computer from the internet and back up your documents, but not programs. The safest solution is a clean installation that removes everything, without keeping the old user profile. Then change your important passwords from another device. Wccftech warns that whoever controls a miner could also use it to deliver something more harmful.

## Why it matters for your business

An office computer that mines for somebody else costs money every day, and it shows that an outsider was able to run a program on it. Give employees accounts without administrator rights, allow software only from approved sources and have your antivirus report to one central place. If a computer is always loud and slow, check it for malware before you order a new one.

Source: [Wccftech](https://wccftech.com/windows-11-cryptominer-windowless-cmd-fake-service/), [TechRadar](https://techradar.com/ai-platforms-assistants/a-reddit-user-asked-openai-codex-to-speed-up-their-pc-and-it-accidentally-found-a-hidden-crypto-miner-that-was-running-for-over-a-year)
