---
title: "AMD driver 26.11.1 fixes excessive writes to the system drive"
description: "The bug could shorten SSD lifespan."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Collection of historical processors"
coverCredit: "Photo: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-news, hardware, pc-components, gaming]
date: 2026-11-12 19:45
---

AMD has released the optional Radeon driver Adrenalin Edition 26.11.1, which fixes a bug that made recent drivers write large amounts of data to the system drive, even while the PC was idle. DSOGaming reported the release on 12 November 2026, and TechPowerUp covered the fix based on AMD's release notes.

## The bug

According to TechPowerUp, AMD traced the problem to the External Events Client Module (atieclxx.exe) in the 26.10.1 and 26.10.2 drivers. User reports put the write rate at 0.3 to 5 MB per second. On an idle machine that adds up to roughly 26 to 432 GB per day, which can noticeably shorten the life of an SSD over time. Until now, affected users had to disable the External Events Utility, turn off Resizable BAR or use a community-made open-source tool as a workaround.

## The fix

The 26.11.1 release notes list two fixes. The first is for "excessive writes to the system drive may be observed while the system is idle" on Radeon RX 7000 series cards and newer. The second addresses excessive writes while moving or resizing application windows. It is not clear whether older cards were affected.

AMD also warns that Smart Access Memory may be switched off after installation on Windows 10. Users who disabled Resizable BAR as a workaround should turn it back on.

## Known issues

The driver still lists several known problems. Assassin's Creed Black Flag Resynced can crash or time out on RX 7000 cards. War Thunder can time out on RX 5000 cards, for which AMD recommends staying on driver 26.9.1. Some RX 9000 users may see crashes in Cyberpunk 2077 with frame generation on while video plays on a second screen, and Phantom Blade Zero shows hair corruption on RX 9000 cards unless High-Quality Hair is turned off. Other entries cover Call of Duty: Modern Warfare Remastered and Gears of War: Reloaded on Ryzen AI laptops.

## What to do

Owners of RX 7000 and RX 9000 cards who noticed high disk activity should update. Since 26.11.1 is an optional driver, users who prefer stability can also wait for the next recommended release, which is expected to include the same fix.

Also reported by [TechPowerUp](https://techpowerup.com/354756/amd-patches-radeon-ssd-write-bug-in-adrenalin-26-11-1-optional-driver).

Source: [DSOGaming](https://www.dsogaming.com/news/amd-adrenalin-edition-26-11-1-driver-available-for-download/), 12 November 2026
