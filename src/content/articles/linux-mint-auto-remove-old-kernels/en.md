---
title: "Linux Mint will remove old kernels automatically"
description: "A weekly task tracks kernels by series and lets users choose how many to keep."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, kernel]
date: 2026-08-10 19:15
---

Linux Mint will soon remove old kernels automatically. The project described the change in its monthly news update, and OMG! Ubuntu reported it on 10 August 2026. The goal is simple: stop old kernel packages from quietly filling up users' disks.

## The problem

Every kernel update on Mint installs a new kernel alongside the old ones, so that users can fall back to a previous version if something breaks. Over time, many installations collect a long list of kernels that are never used again. Each one takes space in the root partition and in /boot, and removing unused kernels can free several hundred megabytes. Until now, Mint users had to remove them by hand in Update Manager.

## How the new system works

Kernel management moves from Update Manager to the System Administration tool, in both the standard Ubuntu-based editions and LMDE, the Debian-based edition. Instead of tracking individual kernel releases, Mint will track kernel series. Users choose which series to follow and how many older kernels to keep in each, in addition to the kernel they are currently running. Updates for the tracked series still show up in Update Manager as before.

Once a week, Mint removes older, unused kernels automatically. A "Clean up" button runs the removal immediately, which, in the words of project leader Clement Lefebvre, lets users "free up space immediately". A "History" button shows which kernels were removed and when.

## Safety nets

Kernels marked as "Protected" are never deleted. Users who install custom kernels can mark them to prevent removal, but Mint warns that they then have to keep those kernels updated themselves. The currently booted kernel is always kept.

## Catching up with other distributions

It's FOSS noted that Fedora has done something similar for years. Fedora keeps a fixed number of kernels and removes older ones during updates. Ubuntu relies on apt's autoremove to clean up old kernels. Mint's version gives users more control than either, with per-series settings and a visible history.

## When it arrives

Mint has not said exactly when the feature ships. It is not yet clear whether existing Linux Mint 22.3 and LMDE users will get it as an update or whether it will first appear in the next major release. For users with small disks or a tight /boot partition, it should end one of the most common reasons for failed updates.

Also reported by [Phoronix](https://phoronix.com/news/Linux-Mint-July-2026).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-mint-deletes-old-kernels-automatically), 10 August 2026
