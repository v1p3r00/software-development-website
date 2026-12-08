---
title: "INT DCP Baker v2 writes cinema packages straight to EXT3 drives"
description: "The 20-dollar Mac app writes to up to four drives in one job and now runs on Intel Macs. v1 owners upgrade free."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production, apps]
date: 2026-12-07 18:45
---

Interceptor Inc., a small Mac software maker based in Tokyo, has released version 2 of INT DCP Baker, an app that prepares cinema delivery drives on a Mac. The new version writes Digital Cinema Packages straight to EXT3 or EXT2 drives, can fill up to four drives in one job and now also runs on Intel Macs. CineD reported the release on 7 December.

## Why this matters for filmmakers

Cinemas receive films as a Digital Cinema Package (DCP) on a hard drive, and most cinema servers expect that drive to use the Linux file systems EXT2 or EXT3. macOS cannot write these formats on its own, so filmmakers and small post houses have often needed a Linux machine or a paid service to prepare a delivery drive. INT DCP Baker does the job on the Mac.

## What changed in version 2

The developer describes a "completely redesigned architecture based on our own lightweight Linux VM." Version 1 relied on Apple's container tool and wrote to an intermediate disk image first. Version 2 formats the drive as EXT3, the default, or EXT2, copies the DCP and then runs a verification pass. According to Interceptor, skipping the disk image "significantly reduces processing time and eliminates the need for temporary disk image storage."

Checks are built in. During the copy the app calculates SHA-256 hashes, and the verify step reads the files back and compares them. Each drive gets a report with timings. One job can now write to up to four target drives, one after another or in parallel. Parallel writing works when the source is a DCP folder on storage the Mac can read.

Other additions include adding DCPs to drives that already hold content, copying DCPs back off EXT media and setting an optional volume label of up to 16 bytes.

## Price and requirements

INT DCP Baker costs 20 dollars as a one-time purchase, with a seven-day free trial from the first launch. Owners of version 1 upgrade for free. Version 2 runs on Intel and Apple silicon Macs with the same features and needs macOS 15 Sequoia or later. Version 1 required Apple silicon and macOS 26. The app uses a background helper service, which must be allowed in System Settings under Login Items & Extensions, and writing to drives needs an administrator login. The current release is 2.0.3. The open-source code of the bundled Linux runtime can be downloaded from the developer.

For independent filmmakers who send films to festivals, a 20-dollar tool that writes and checks several cinema drives at once is a cheap alternative to outside services.

CineD also covered the [first version](https://www.cined.com/your-mac-can-finally-make-dcp-delivery-drives-int-dcp-baker-costs-just-20/).

Source: [CineD](https://www.cined.com/int-dcp-baker-v2-released-direct-ext3-writing-four-drives-at-once-intel-mac-support/), 7 December 2026
