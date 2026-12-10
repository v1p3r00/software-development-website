---
title: "Windows 11 December update brings a faster search, a redesigned Run dialog and a fix for boot loops"
description: "KB5135566 rebuilds Windows Search on WinUI 3, refreshes the Run dialog and fixes boot failures caused by the old PxHlpa64.sys driver on VBS-enabled PCs."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, windows, microsoft]
date: 2026-12-10 07:33
---

Microsoft's last major Windows 11 update of 2026 is now out, and beyond security fixes it brings a rebuilt search experience, a refreshed Run dialog and a fix for a boot problem that left some PCs stuck in repair loops. The cumulative update, KB5135566, was released on 8 December as part of Patch Tuesday for Windows 11 versions 25H2, 26H2 and supported 24H2 editions, Wccftech reported. It also rolls in the changes from the optional November update, KB5132057.

The security side of the release is large, with 1,329 vulnerabilities addressed across Microsoft products this month, 811 of them in Windows. This article focuses on what changes for users and administrators.

## A new search and a new Run dialog

Windows Search has been rebuilt on WinUI 3, Microsoft's current interface framework. Microsoft promises faster searches and lower memory use. The search box can also carry out simple actions from its results, such as changing screen brightness, turning on Bluetooth or switching to dark mode, without opening Settings. In File Explorer, searches started from "This PC" now use the Windows search index, which should make them faster.

The Run dialog, opened with Win + R and largely unchanged for decades, gets a visual and functional overhaul. Wccftech's report does not go into the specific changes.

Other additions include:

- Quick Settings can be opened from Xbox Mode without leaving the gaming interface.
- Lower mouse cursor latency, which should make movement feel more responsive while recording the screen or streaming games.
- Windows Hello can briefly brighten the screen on compatible devices to help facial recognition in poor light.
- Accidentally triggered Sticky Keys shortcuts can be turned off directly from the notification.

Microsoft is rolling out several of these features gradually, so installing the update does not guarantee that every one appears right away.

## Boot loop fix for old disc-burning drivers

The most important repair in the update concerns PCs that could not start after recent Windows 11 updates. BleepingComputer reported that the problem hit systems running Windows 11 24H2 or later with virtualization-based security (VBS) enabled, the technology behind features such as Memory Integrity and Credential Guard.

"This issue occurs on devices with version 3.1.16 or earlier of the PxHlpa64.sys driver," Microsoft said. That driver is installed by Adobe Photoshop Elements 9 and older and by older versions of Roxio, Corel or Sonic disc-burning software. According to Microsoft, "When virtualization-based security (VBS) is enabled, Windows cannot load the affected driver during startup." Affected machines ended up in boot loops, Automatic Repair or Windows Recovery, or froze at the Windows logo. Driver version 3.1.17 and later are not affected.

Microsoft confirmed that the fix applies to users who install KB5135566. PCs that are already stuck can be recovered with the KB5143112 Quick machine recovery update. After repeated failed starts, Windows should enter the Windows Recovery Environment, where the update installs automatically if Quick machine recovery is enabled and the device is online. If it is not enabled, users can start it from Troubleshoot, then Advanced options, then Quick machine recovery.

KB5135566 also fixes printing errors, SQL Server connection problems and incorrect behaviour of the Copilot key, and it widens the rollout of renewed Secure Boot certificates.

## Why it matters for your business

For IT teams, this update closes several issues that have caused support calls since October. The SQL Server connection fix and the printing fixes matter for offices that held back earlier updates because of them. The boot loop repair is relevant to any organisation that enabled VBS features such as Memory Integrity on older machines that may still carry legacy disc-burning software.

Two items remain open. Microsoft has acknowledged a file synchronisation problem for users of Autodesk Desktop Connector, and an actively exploited Exchange Server vulnerability still needs the temporary mitigation because this month's release does not fix it.

The search redesign and Run dialog changes arrive gradually, so help desks should expect users to see them at different times. Microsoft plans to resume its regular optional preview updates in January 2027.

Source: [Wccftech](https://wccftech.com/windows-11s-final-major-update-of-2026-brings-faster-search-a-modernized-run-dialog-over-1300-security-vulnerabilities-addressed-across-microsoft-products/), [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-boot-issues-caused-by-recent-windows-updates/)
