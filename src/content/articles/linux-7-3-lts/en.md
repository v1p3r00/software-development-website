---
title: "Linux 7.3 is this year's long-term kernel, with support until at least October 2028"
description: "Greg Kroah-Hartman made the choice official on the kernel website. The older 6.12 and 6.18 branches are currently listed with slightly longer support."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-24 07:20
image: /articles/linux-7-3-lts/share.jpg
---

Linux 7.3 is officially the long-term support (LTS) kernel of 2026. Stable kernel maintainer Greg Kroah-Hartman confirmed the choice with a change to the kernel.org website, Phoronix reported on December 22. The branch will be maintained until at least October 2028.

## Why not the newer version

Linux 7.4 has already been released, so 7.3 is not the latest kernel. Kroah-Hartman had said earlier that 7.3 would probably be chosen, and the entry on the website now settles the matter.

Linux 7.3 came out on October 18, 2026. Kroah-Hartman and Sasha Levin will maintain it together, as they do the other long-term branches.

## What long-term support means

An ordinary kernel version is soon replaced by the next one. A long-term branch continues to receive important fixes that developers carry over from newer versions. It does not get new features. This suits servers, embedded devices and distributions that need a stable base for years.

New long-term branches start with a projected support period of about two years. The date can be moved later if there is enough interest from the companies that use the branch. The kernel.org page stresses that the dates are not fixed.

## The current list

According to kernel.org, these branches have long-term support:

- 7.3: until October 2028
- 6.18: until December 2028
- 6.12: until December 2028
- 6.6: until December 2027
- 6.1: until December 2027

One detail stands out. The newest branch currently has an earlier end date than 6.18 and 6.12, although it was released later. The reason is the two-year starting period, and the date may still be extended.

## The kernel in your distribution may differ

Many distributions maintain their own long-term kernels. Kernel.org says it does not host these and that its developers do not support them. The end date on kernel.org therefore does not tell you how long your distribution's kernel will receive fixes. The distributor's own support calendar does.

## Why it matters for your business

If your servers run a distribution kernel, you do not have to do anything. Keep installing the distributor's updates, and do not replace the kernel only because of this announcement.

The choice matters if you select the kernel yourself, for example for an embedded product, a network device or your own server image:

- **New projects:** 7.3 is a sensible candidate, especially if you need support for recent hardware. Compare the end date with the planned life of your product, because October 2028 is less than two years away.
- **Systems on 6.12 or 6.18:** support is listed until December 2028, so there is no pressure to move.
- **Systems on 6.1 or 6.6:** support ends in December 2027. Put the move in next year's plan and leave time for testing drivers and your own modules.
- **Systems on 5.10 or 5.15:** these branches are no longer on the list. Unless your distributor supplies fixes, plan the upgrade now.

Whichever branch you use, the long-term label helps only if you install its updates regularly.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-7.3-LTS-Confirmed), [kernel.org](https://www.kernel.org/category/releases.html)
