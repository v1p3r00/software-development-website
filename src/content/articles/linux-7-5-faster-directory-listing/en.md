---
title: "Linux 7.5 will list large directories 8 to 21 percent faster"
description: "Linus Torvalds has merged a series that speeds up directory reading for all file systems. On Btrfs, one change saves a third of the time with 200,000 entries."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, performance]
date: 2026-12-22 07:11
image: /articles/linux-7-5-faster-directory-listing/share.jpg
---

Linux 7.5 will need noticeably less time to list the contents of large directories. Linus Torvalds has merged a series of changes to the code that reads directories, and the gain is 8 to 21 percent for directories with many files. Phoronix reported it on December 21, a day after the release of Linux 7.4, when the first changes for the next version were already coming in.

## What becomes faster

Whenever a program such as ls, a file manager or a backup tool wants to know what is in a directory, it asks the kernel for the entries. This work is called readdir. The new code speeds it up in the virtual file system, the common layer that sits above the individual file systems. Different file systems can therefore benefit from the same change.

The description of the merged series puts it this way: "Listing big directories is 8-21% faster with this series and a directory with 100 entries 15%." For an empty directory, the speed stays about the same as before.

## How the gain adds up

Several smaller steps contribute to the result:

- **Checking names once:** the kernel has to make sure that no file name contains a slash. Until now it went through every name twice, first to check and then to copy. It now does both in one pass, which alone saves 6 to 14 percent of the time.
- **Larger portions:** the call that returns directory entries to programs is no longer cut off at the size of one memory page.
- **Less waiting:** file systems now learn when the receiving code is guaranteed not to sleep. On Btrfs this saved 33 percent of the time for a directory with 200,000 entries.
- **Copying in one go:** code written by Torvalds copies directory entries from a buffer in the kernel.

## When it arrives

The changes were part of a larger set of updates to the virtual file system for Linux 7.5. The merge window, in which new features are accepted, has only just opened. Several weeks of release candidates follow, in which problems can still be found and individual changes can be withdrawn.

A kernel cycle usually takes nine to ten weeks. Counted from the release of Linux 7.4 on December 20, that would put the final version of 7.5 at the end of February or the beginning of March 2027. This is an estimate, not an announced date.

## What it means for you

In an ordinary home folder you will hardly notice the difference, because listing it already takes a fraction of a second. The change matters more where directories hold tens of thousands of files. Typical cases are mail servers, photo archives, build machines, and backup jobs that go through whole directory trees.

The figures describe only the reading of the directory. If a program also opens every file or asks for its size and date, that part of the work takes as long as before. Nothing has to be configured, the improvement comes with the new kernel.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Listing-Big-Directory)
