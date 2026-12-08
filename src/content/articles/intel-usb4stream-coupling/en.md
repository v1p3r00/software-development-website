---
title: "Intel extends USB4STREAM PC-to-PC transfers in Linux 7.5"
description: "A new coupling feature supports setups where more than two computers connect over USB4."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, kernel]
date: 2026-12-07 02:15
---

Intel is extending USB4STREAM, its protocol for sending data directly between computers over a USB4 or Thunderbolt cable, with a new coupling feature. The change is queued in the next branch of the thunderbolt.git tree and is expected in Linux 7.5, Phoronix reported on 6 December.

## What coupling does

The new feature is aimed at setups where three or more systems are connected over USB4 or Thunderbolt. If two machines are each linked to a third one in the middle, coupling lets data pass between those two outer hosts without going through the middle machine's CPU. In the words of the Phoronix report, it "allows for a tunnel directly between the leaf hosts." That avoids extra copies into user space and back, which means higher throughput and lower latency. Using it takes some special configuration through sysfs.

## What USB4STREAM is

USB4STREAM was written by Intel's Thunderbolt maintainer Mika Westerberg and fellow Intel engineer Alan Borzeszkowski. It landed with Linux 7.2 earlier this year. It pairs a protocol with a driver called `thunderbolt_stream` and does not use the networking stack at all.

Each host gets a character device at `/dev/tbstreamX`. Any program that can read and write files can use it without patches. Streams are set up through ConfigFS by pointing both sides at each other and assigning channel IDs, either automatically or by hand. One side announces a stream under a name, and the other side picks it up by using the same name. Several streams can run at once, and closing a stream tells the other end. It's FOSS described it as a wired option for large transfers where WiFi is not good enough and nobody wants to set up a network.

Since then the protocol has kept growing. A later patch added a busy poll option that lowers latency at the cost of more CPU cycles.

## Windows is doing the same

According to Phoronix, Microsoft is working on similar functionality called "USB4NET" in recent Windows 11 developer builds. Direct links over USB4 could become a common way to move large files or connect small clusters of machines without network hardware.

Documentation for the Thunderbolt and USB4 subsystem is in the [Linux kernel admin guide](https://www.kernel.org/doc/html/v7.4-rc2/admin-guide/thunderbolt.html). Background on the protocol is in [It's FOSS's explainer](https://itsfoss.com/news/linux-usb4stream-protocol/).

Source: [Phoronix](https://www.phoronix.com/news/USB4STREAM-Coupling), 6 December 2026
