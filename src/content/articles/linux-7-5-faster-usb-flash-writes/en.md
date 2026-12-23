---
title: "Linux 7.5 will write two to three times faster to cheap USB flash drives with FAT32"
description: "A small fix stops two parts of the kernel from writing the same file at once. In one test the speed rose from 6.8-9.1 MB/s to 17.2-18.0 MB/s."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, storage]
date: 2026-12-23 07:18
image: /articles/linux-7-5-faster-usb-flash-writes/share.jpg
---

Copying files to a cheap USB stick will be much faster with Linux 7.5. A fix merged for the coming kernel makes writes two to three times faster on some low-cost USB 3.0 flash drives formatted with FAT32, Phoronix reported on December 21. Higher-end drives show no change.

## What the test showed

The patch description gives one measured example, a 3 GiB file copied to a PNY USB 3 stick on the test kernel 7.4-rc6:

- **Before the fix:** 6.8 to 9.1 MB/s
- **After the fix:** 17.2 to 18.0 MB/s

At those speeds, the copy takes about three minutes, where it used to take roughly six to eight. The average size of a single write request grew from 293 KB to 984 KB. Simple flash drives generally cope better with a few large writes than with many small ones.

This is a single test with one stick, so results with other drives can differ.

## Why it was slow

Desktop Linux systems usually mount USB sticks through a service called UDisks. For FAT32 drives it uses the "flush" option by default, which writes data out soon after a file is closed. The aim is to reduce the risk of losing data when someone pulls the stick out too early.

The FAT driver did not set an internal marker called I_SYNC in this mode. As a result, two parts of the kernel could write the same file at the same time: the background process that empties the memory cache, and the step that runs when the file is closed. The large write was broken into smaller pieces that got in each other's way.

The fix adds a small helper that sets the marker, so only one of them writes the file at a time. The authors are Bryanna Marihugh and OGAWA Hirofumi, and an AI language model helped with the work.

## A familiar complaint

Slow copying with this option is not a new topic. The kernel's bug tracker contains a report titled "Mounting vfat fs from usb flash drives with "flush" option causes slow write performance". Whether the new patch resolves every case described there is not stated in the sources.

FAT32 has received other attention recently. Phoronix has also reported on FAT32 speedups in Linux 7.4 and on further work planned for 2027.

## When you will get it

The change was accepted for Linux 7.5, whose development began after the release of Linux 7.4 on December 20. A kernel cycle usually takes nine to ten weeks, which points to a final version around the end of February or the beginning of March 2027. This is an estimate, not an announced date. Many distributions deliver a new kernel later than that.

## What it means for you

You will not have to change any settings, because the improvement comes with the kernel. It helps most if you often copy large files to cheap sticks, such as videos for a television or installation files.

Until then, be patient when the progress bar seems finished. Always use the eject or safely remove function and wait for confirmation before you pull out the drive. If you regularly move large amounts of data, a faster stick or an external SSD will still make a bigger difference than a software update. FAT32 also cannot store a single file of 4 GB or more, so exFAT is the better choice for long videos.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-Faster-Writes-Cheap-Flash), [Kernel.org Bugzilla](https://bugzilla.kernel.org/show_bug.cgi?id=198605)
