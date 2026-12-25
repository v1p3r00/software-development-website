---
title: "Microsoft plans a native NVMe driver for Windows 11, Insiders get it first"
description: "The driver already used in Windows Server is headed for the Canary channel. Server tests showed up to 65 percent faster small random reads."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe solid-state drive"
coverCredit: "Photo: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-news, hardware, windows]
date: 2026-12-25 07:35
image: /articles/windows-11-native-nvme-driver/share.jpg
---

Microsoft is preparing to bring its native NVMe storage driver to Windows 11, starting with testers in the Windows Insider Canary channel. Tom's Hardware reported the plan on 24 December, based on a talk by Greg Garbern, principal software engineering manager at Microsoft, at the Future of Memory and Storage conference in August. The recording was published only a few weeks ago.

## Not in every build yet

According to the talk, the driver targets the Canary channel "later this year", in build 29500 or higher. Canary builds are already in the 29700 range, so Tom's Hardware notes that the rollout to client PCs may be running late. No date has been given for the regular version of Windows 11.

## Why the old path is slower

NVMe is the protocol used by modern SSDs, and it was designed to handle many request queues in parallel. Windows has so far used a software bridge that translates NVMe requests into SCSI, an older storage command set. That step limits the multi-queue design and costs processor time. The first NVMe specification came out more than 15 years ago.

Windows Server received native support about a year ago. The reported gains there were up to 78 percent higher random read performance and up to 47 percent lower CPU usage.

## Where the gain shows up

Figures from StorageReview, cited in the report, show that the benefit depends heavily on the type of work:

- **4K random read:** from 6.1 to 10.06 GiB/s, about 65 percent more
- **64K random read:** from 74.3 to 91.2 GiB/s, about 23 percent more
- **64K sequential write:** from 44.7 to 50.1 GiB/s, about 12 percent more
- **64K sequential read:** practically unchanged
- **128K sequential write:** slightly slower, by 0.8 percent

Large file copies would therefore change little. Many small, scattered reads are where the difference appears.

## The registry trick is gone

Soon after the server release, users found a registry change that switched on the same driver in consumer Windows. One tester measured up to 85 percent higher results in some workloads on a Crucial T705 drive, another saw random writes up to 22 percent faster. Microsoft blocked the trick within months.

The company is also working on how Windows treats the fast SLC cache inside SSDs, and on Dataset Management hints. These tags tell the drive which data belongs together, which can reduce wear if the controller firmware uses them.

## Why it matters for your business

There is nothing to buy or install today. Canary builds are for testing, so keep them off work computers. If your company runs databases, virtual machines or large software builds on Windows PCs, the driver is worth measuring once it reaches a stable release. For office work, do not plan hardware purchases around these numbers, because they come from server tests and early experiments.

Source: [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders)
