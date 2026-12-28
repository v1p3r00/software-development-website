---
title: "dav1d 1.6 decodes AV1 video about 40% faster on 64-thread processors"
description: "The free AV1 decoder dav1d 1.6.0 cuts waiting between threads and uses up to 17% less memory. The biggest gains are on processors with many cores."
cover: "/images/library/lib-creative-cinema-camera-2/cover.webp"
coverAlt: "Pocket cinema camera rigged for filming"
coverCredit: "Photo: Dennis Dudda / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Design_Pocket_Cinema_Camera_4K_(49140283266).jpg"
tags: [it-news, open-source, video]
date: 2026-12-28 07:06
image: /articles/dav1d-1-6-released/share.jpg
---

The VideoLAN project has released dav1d 1.6.0, a new version of the free program library that decodes AV1 video on the processor. Lead developer Jean-Baptiste Kempf announced it on their blog, and Phoronix reported on it on December 27. With 64 threads, a 1080p test clip now decodes at about 2,120 frames per second, up from about 1,500.

AV1 is a royalty-free video format that saves bandwidth compared with older formats. Many newer graphics chips can decode it in hardware. When a device has no such support, software has to do the work, and that is the job of dav1d.

## Threads now wait less

The release carries the name "Concorde". It contains 137 commits from eight contributors, and more than 100 of them come from Henrik Gramner. Most of the work is in the C code that divides decoding between processor threads.

The scheduler, the part that hands out tasks, is now mostly lock-free. Threads no longer queue for a shared lock as often, and they wake up only when there is something to do. With 64 threads, the number of context switches fell about 20 times, according to Kempf.

How much you gain depends on the number of threads:

- 64 threads: about 40% faster.
- 32 threads: about 12% faster.
- 4 or 8 threads: 2-3% faster.

Phoronix notes that the change matters most on AMD EPYC and Threadripper chips and other processors with many cores, when video is not decoded by the graphics card.

## Less memory, faster ARM chips

Memory use is down as well, because one of the internal buffers is four times smaller. Peak use fell by 6-17% at 1080p, 4-13% at 4K and 2.5-11% at 8K.

Small ARM processors gain more than desktop ones with a similar number of threads. When decoding 10-bit video with four threads, the Cortex-A53 saves about 11-24% and the Cortex-A55 about 20-31%, depending on the case. These are low-power cores found in cheap phones, tablets and TV boxes. The improvement comes mainly from loading data into the cache earlier.

On x86 processors, the code that adds film grain was rewritten for AVX2. Those functions run two to three times faster. That figure applies to this one step, so the whole video does not decode three times faster.

## Bug fixes

Version 1.6.0 also corrects a crash on 32-bit x86 systems, several out-of-bounds memory accesses, the handling of oversized frames and the output of layered video. Memory errors matter in a decoder, because it processes files that come from strangers. That alone is a reason to update.

## What comes next

Kempf writes that most of the current effort goes into dav2d, the decoder for the newer AV2 format. The project will keep maintaining dav1d, so it stays a safe choice for AV1.

## Why it matters for your business

If you only watch videos, you do not have to do anything. Programs that use the library will pick up the new version with their own updates, and the difference on an ordinary laptop will be small.

If you run a server that converts or analyses AV1 video on the processor, a test is worthwhile. Measure with your own files and your own thread count. A machine that runs many small jobs with four threads each will see 2-3%, while one that decodes a single stream on 64 threads can gain about 40%. Check which version your media tools and containers include, because a system update does not replace a copy that is built into another program.

Sources: [Jean-Baptiste Kempf](https://jbkempf.com/blog/2026/dav1d-1.6.0/), [Phoronix](https://www.phoronix.com/news/dav1d-1.6-Released)
