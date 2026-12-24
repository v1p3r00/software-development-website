---
title: "Linux kernel project publishes 548 CVEs in one day, including a 14-year-old TUN driver flaw"
description: "The batch is 71% larger than the previous two weeks combined. No attacks are reported, but several long-lived bugs deserve attention on shared servers."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, security]
date: 2026-12-24 07:28
image: /articles/linux-548-cves-one-day/share.jpg
---

The Linux kernel project has announced 548 security identifiers in a single day, The Hacker News reported on December 23. That is about 71% more than in the previous two weeks combined, when 320 were announced between December 8 and 21. The best known entry is a flaw in the TUN network driver that has been in the kernel for 14 years.

The number describes paperwork more than danger. The kernel team assigns a CVE when a fix reaches a stable branch, so the date shows when the number was issued, not when the bug was found. None of the four flaws the publication highlights has been linked to an attack.

## The four flaws to know

**CVE-2026-146388** sits in the TUN driver, which creates virtual network interfaces. It dates back to Linux 3.6 from September 2012. On systems that allow the necessary namespaces and virtual devices, a local user without privileges can read arbitrary kernel memory. Juan Agustin Niccolini reported the bug and also wrote the fix, which was submitted on November 28 and applied on December 7.

**CVE-2026-146391** is a related bug in the TAP driver and goes back even further, to kernel 2.6.34. It is harder to reach because the attacker needs network administrator rights in the device's namespace.

**CVE-2026-157425** affects Linux machines that offer storage over iSCSI. A client that has not logged in can crash the server by exploiting a timing error during login. The bug has existed since version 4.12.

**CVE-2026-157519** is in the perf performance tool. It lets unprivileged users infer the contents of kernel memory from event counts.

## Which versions contain the fixes

Linux 7.4 contains all four fixes. The first corrected releases in the older branches are 7.3.10, 6.18.69, 6.12.123, 6.6.166 and 6.1.196. For the 6.6 and 6.1 branches, no fixed release is listed for the perf bug.

The 5.15 and 5.10 branches have reached the end of their life on kernel.org. Anyone still running them depends on the distributor for fixes.

Work on the TUN and TAP bugs is not finished. Stable maintainer Sasha Levin has queued a follow-up locking patch for branches 6.1, 6.6, 6.12 and 6.18, but it had not reached a released kernel when the article appeared.

Debian shows how long the last step can take. At that time only its unstable branch had the fixes. The security kernels for Debian 12 and 13 were still open to the TUN and iSCSI bugs.

## Large batches have become common

The Hacker News counted 624 messages on the kernel's announcement list on December 3 alone, and 2,306 CVE announcements in the two weeks to December 7. Security Online described another batch of 312 flaws for the week of December 14 to 20. According to that site, networking and network drivers accounted for 90 of them, and 39 of the advisories mention AI coding assistants or language models.

## Why it matters for your business

Nobody can assess 548 entries one by one, and there is no need to. Three steps cover most of the risk:

- Follow your distributor's security notices and not the upstream version number. A distribution kernel with an older number may already contain the fix.
- Restrict access to iSCSI portals to authorized machines until the patch is in. No workaround is listed for that bug.
- Put shared servers, container hosts and other systems where several users can run code first in line. That is where the TUN flaw matters most.

Installing the package is not enough. The new kernel takes effect only after a restart, so plan a maintenance window. Check with `uname -r` which version is actually running.

Sources: [The Hacker News](https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html), [Security Online](https://securityonline.info/linux-kernel-dec-14-20-2026-312-flaws/)
