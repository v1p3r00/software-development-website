---
title: "Intel's optional data collection tool reportedly writes 11.5 GB a day to the SSD"
description: "A Reddit user traced the writes to the Intel Computing Improvement Program. The program is voluntary, can be removed, and Intel has not yet responded."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2.5-inch SATA solid-state drive"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-news, hardware, software]
date: 2026-12-30 07:30
image: /articles/intel-telemetry-ssd-writes/share.jpg
---

An optional Intel program that collects usage data can write 11.5 GB to a laptop's SSD in 24 hours, according to measurements by one Reddit user that Wccftech reported on December 29, 2026. The program is called the Intel Computing Improvement Program, or CIP. Intel had not officially responded when the article was published.

The user, known as R8Z3RX, develops WearWarden, an open-source tool that watches how much data programs write to a drive.

## What was measured

The first test machine was a Framework Laptop 13 Pro with a Core Ultra X7 358H processor and a 2 TB Crucial P3 drive. Windows' own event tracing recorded 11.5 GB of file writes in a day by one Intel process, `esrv_svc.exe`.

Most of that went into small files. About 7.98 GB was written to a database of 96.9 MB, and at least 2.81 GB to another of 45.4 MB. In a mostly idle virtual machine without a network connection, 2.32 GB went to a database of 28.8 MB.

The version tested was 2.4.11261, which Intel released on December 1, 2026.

## The likely reason

According to the analysis, the program saves many tiny measurements one by one. Each time, the database rewrites a full 4 KB block. When the same records were saved in batches once a minute, the volume fell from 2,315 MB to 68 MB, or by 97 percent. Intel has not confirmed this explanation.

There is another limit. The numbers show what Windows wrote to files, which is not necessarily the same as the physical wear of the memory chips. They also come from one person and two systems.

## How serious it is

At this pace the program would write about 4.2 TB in a year. Wccftech says that is unlikely to shorten the life of most modern SSDs much on its own. The site still calls the writes largely avoidable, at a time when drives have become more expensive. Drivers from AMD and Nvidia have recently faced similar reports.

## What the program collects

Intel's support page says CIP records how you use software, details of the hardware and system, and the categories of websites you visit. It does not collect exact web addresses, names or email addresses, Intel says. The data may be kept for up to seven years. Nothing is collected unless you click Accept on the invitation, which may appear with the Intel Driver & Support Assistant.

## Why it matters for your business

Check whether the program is on your computers. In Windows, open Settings, Apps, Installed apps and look for Intel Computing Improvement Program. You can uninstall it there, and your Intel drivers stay in place. To see the writes yourself, start `resmon`, open the Disk tab and sort by write speed.

On company machines there is a second reason to look. A tool that records app use and website categories should be a deliberate decision, not a leftover from someone clicking Accept during a driver update.

Source: [Wccftech](https://wccftech.com/after-amd-and-nvidia-intels-optional-telemetry-software-is-reportedly-writing-11-5-gb-of-data-to-ssds-every-day/), [Intel](https://intel.com/content/www/us/en/support/topics/idsa-cip.html)
