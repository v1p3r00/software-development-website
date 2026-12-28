---
title: "Audit finds Claude Desktop using 23.6 GB on a Mac, only 318 MB of it user work"
description: "Most of the space is a Linux virtual machine downloaded for the Cowork feature. Deleting the wrong file destroys session data, so here is what to check first."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe solid-state drive"
coverCredit: "Photo: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-news, software, ai]
date: 2026-12-28 07:26
image: /articles/claude-desktop-23-gb-mac/share.jpg
---

Developer Giorgio Natili examined what Anthropic's Claude Desktop app had stored on one Mac and found about 23.6 GB of data. Only about 318 MB of that, in roughly 1,655 files, was actual work such as scripts, analyses, PDFs and presentations. InfoQ reported on the audit on December 27.

The largest item is a virtual machine. It takes about 19 GB and contains Ubuntu 22.04, a Linux system. The app downloads it in advance for Cowork, the mode in which Claude can run code and work with files.

## Where the space goes

Everything sits in one folder, `~/Library/Application Support/Claude`. According to InfoQ, the main parts are:

- `vm_bundles`: 19 GB, the virtual machine
- `local-agent-mode-sessions`: 1.8 GB, data from sessions
- `Partitions`: 1.1 GB, browser-type data
- `Cache`: 867 MB, and `Code Cache`: 256 MB
- `claude-code`: 617 MB, program files

The app is built on Chromium, the same base as the Chrome browser. That explains the cache folders.

## Be careful what you delete

The virtual machine has two disk images of 10 GB each, and they behave very differently.

`rootfs.img` holds the system. If you delete it, the app builds it again. In the audit the new file was even larger, about 9.8 GB instead of 7.4 GB, so nothing was saved.

`sessiondata.img` holds the content of your sessions. Deleting it does free about 10 GB for good, but files that you have not copied out are lost. Natili recommends exporting session results and settings first. A small Python program read the disk image and produced an archive of files, plus a 661 KB text summary of the work.

## An older complaint

Users have been reporting the size of this folder for months. A guide on the site lilting.ch describes the same virtual machine at about 10 GB, with one reported case of 21.47 GB. It says that the files appear even if you never use Cowork, and that they return minutes or hours after deletion.

The guide also cites Anthropic engineer Felix Rieseberg, who explained the design on Hacker News. A full virtual machine isolates the code that Claude runs more strongly than a container does, and it means fewer permission questions for non-technical users. Rieseberg called it "a real trade-off". The guide describes the situation as of March 2026 and lists no official switch for turning the virtual machine off. We have not found a newer statement from the company on this audit.

## Limits of the audit

The numbers come from a single computer, so your own may differ. InfoQ adds that much of the free space that appeared after the cleaning came from macOS clearing its swap files and snapshots, not from Claude's folder. Session data is also tied to the device and the organisation, so it does not simply follow your user account to a new Mac.

## Why it matters for your business

On a laptop with a 256 GB drive, 23.6 GB is about 9% of the total. If several colleagues use the app, check the folder before you buy larger drives or blame another program.

There is a data protection side as well. Session files can contain client documents, and they stay on the computer in a place that few people look at. Add this folder to your list when you hand over, sell or wipe a machine. Decide also whether your backups should include it, because 19 GB of replaceable system files makes every full backup slower.

Sources: [InfoQ](https://www.infoq.com/news/2026/12/claude-local-machine/), [lilting.ch](https://lilting.ch/en/articles/claude-code-cowork-vm-macos)
