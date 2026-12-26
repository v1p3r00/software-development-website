---
title: "User report: one screenshot can make the Nvidia app write about 30 GB to the SSD"
description: "A forum user says the overlay re-indexes the entire gallery at the next start. Nvidia has not replied, and Notebookcheck could not reproduce the fault."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware, nvidia]
date: 2026-12-26 07:16
image: /articles/nvidia-app-30-gb-ssd-writes/share.jpg
---

A user on Nvidia's GeForce forums says a single screenshot can make the Nvidia app write about 30 GB to the SSD at the next start. Notebookcheck covered the report on December 24. Nvidia had not replied by then, and the site could not reproduce the problem itself, so this remains one user's finding.

## What the user describes

The user, posting as JohnB1911, has about 27,000 files in the gallery. According to the report, the overlay of the Nvidia app treats the whole gallery as changed after a screenshot and indexes everything again at the next launch. On this computer, one such run took about 40 minutes.

The signs were constant disk writes, high processor load after startup and louder fans. Closing the overlay in the middle of the process reportedly makes it start again from the beginning. The version named is 11.0.9.603.

## The suspected cause

The overlay watches the gallery folder with a checksum, a number that changes when the folder changes. In the user's logs, the checksum is calculated twice after a screenshot, about 0.4 seconds apart, and the first value is saved. If the second one differs, the app finds a mismatch at the next start and rebuilds the index.

In one session, the two values differed for 37 of 41 HDR screenshots.

In an earlier thread, the same user wrote that the overlay rewrites a 5.3 MB index file about 30,000 times per launch. That adds up to about 157 GB written by the app, of which an estimated 30 GB reaches the SSD.

## How serious it is

Notebookcheck did the math. If this happened every day, it would mean about 11 to 23 TB of writes a year. A typical 1 TB SSD is rated for around 600 TB, so the yearly cost would be roughly 2 to 4 percent of that. The site calls this wasteful but unlikely to wear out a healthy drive by itself.

There are doubts as well. Another forum user with more than 10,000 pictures reported similar rebuilds without blaming screenshots. One commenter disputes the bug and points to other programs that change files in the folder.

According to Notebookcheck, this case is separate from the GeForce driver fault from November that also caused heavy SSD writes.

## Workarounds, none of them official

- Turning off the overlay stopped the writes on the user's computer.
- Recording a one-second video as the last capture before shutting down, and keeping the clip, reportedly prevents the rebuild.

## What it means for you

If you have a small gallery, or never use the overlay, you will probably notice nothing. If you keep thousands of screenshots and your computer is loud and busy for minutes after startup, open Task Manager and see which program is writing to the disk.

If it is the Nvidia overlay, switching it off is the simplest test. You can also move old screenshots to another folder, but the user warns that deleting files may trigger the same mismatch. There is no need to replace an SSD because of this report. Watch for app updates and for a reply from Nvidia.

Source: [Notebookcheck](https://www.notebookcheck.net/Nvidia-app-bug-reportedly-writes-about-30-GB-to-a-user-s-SSD-at-startup-after-a-single-screenshot.1487511.0.html)
