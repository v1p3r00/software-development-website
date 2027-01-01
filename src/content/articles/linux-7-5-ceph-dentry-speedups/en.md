---
title: "Linux 7.5 speeds up Ceph storage reads by up to 5 times and file lookups on big servers by up to 4.2"
description: "Two sets of patches merged in late December 2026 target servers: one for the Ceph distributed file system, one for a counter that limited many-core machines."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, linux, open-source]
date: 2027-01-01 07:16
image: /articles/linux-7-5-ceph-dentry-speedups/share.jpg
---

Two performance changes for servers were merged into the upcoming Linux 7.5 kernel in the last days of December 2026. One raises read bandwidth in some Ceph workloads to as much as 4 to 5 times the earlier level. The other improves a basic file system counter, with gains of up to 4.2 times in benchmarks. Phoronix reported on both on December 30.

Both figures are upper limits from selected tests. Most computers will see much less, and many will see no difference.

## Ceph: faster when strict rules are relaxed

Ceph is open-source software that joins the disks of many servers into one storage system. It is widely used in private clouds and research centers.

According to Phoronix, write bandwidth in some workloads also rises, by up to 2 to 3 times. Much of the work concerns a mode called LazyIO. Normally, when several computers open the same file, Ceph makes sure that each one immediately sees what the others wrote. LazyIO relaxes this guarantee, so clients can use their caches more freely. The application then has to coordinate access itself.

Part of the tuning is aimed at IO500, a benchmark for the storage of supercomputers. The update also includes many fixes that protect Ceph against malformed input, removes a point in the network code where threads waited for one another, and handles rare cases in which messages are withdrawn.

## One counter that many cores fought over

The second change concerns the dentry, short for directory entry. The kernel uses these objects to remember which name belongs to which file, and it counts how many users each entry has at a given moment. On a server with a high core count, many processors may want to change the same counter at once.

Patches submitted by Christian Brauner separate this counting from the lock that protects the entry. Less work then has to wait in a queue. Benchmarks supplied with the request cover Intel, AMD and ARM servers.

The patches came late, after the merge window for Linux 7.5 had opened. Linus Torvalds accepted them anyway and wrote: "I really like these patches, so I'm merging it asap." Torvalds also noted that the change was much smaller than expected. The existing design dates from 2013.

## What comes next

The merge window is the period in which new features enter the kernel. It is followed by weekly test versions, usually seven or eight of them, before the stable release. Problems found in that time can still lead to changes or to a patch being withdrawn. Distributions for servers often adopt a new kernel much later.

## Why it matters for your business

A typical web server or office machine needs no action. The news is relevant if you run Ceph, or servers with dozens of cores that open very large numbers of files.

- **Do not rush a kernel upgrade.** Wait for the stable version and for your distribution to support it.
- **Measure your own load.** Record throughput and latency now, so that you can compare them after the upgrade.
- **Ask before turning on LazyIO.** It is safe only if your application is written for it. Otherwise one computer may read old data.
- **Check where Ceph runs.** These changes concern the client built into the Linux kernel, so the machines that mount the file system are the ones to update.

Source: [Phoronix on Ceph](https://www.phoronix.com/news/Linux-7.5-Ceph), [Phoronix on dentry refcounts](https://www.phoronix.com/news/Linux-7.5-Dentry-Refcounts)
