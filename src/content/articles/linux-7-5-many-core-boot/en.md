---
title: "Linux 7.5 boots faster on machines with hundreds of CPUs thanks to a Microsoft patch"
description: "A workqueue change by Microsoft's Saurabh Sengar cuts 175 ms from processor startup on a 640-vCPU Hyper-V virtual machine. It is merged for Linux 7.5."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rows of supercomputer racks at a NASA facility"
coverCredit: "Photo: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-news, linux, cloud]
date: 2026-12-28 07:07
image: /articles/linux-7-5-many-core-boot/share.jpg
---

Linux 7.5 will start faster on servers and virtual machines with a very large number of processors. Phoronix reported on December 26 that a patch by Saurabh Sengar of Microsoft has been merged for the new kernel. On a Hyper-V virtual machine with 640 virtual CPUs it shortens the stage that brings the processors online from 1005 to 830 milliseconds.

## What was slow

The change concerns the workqueue, the part of the kernel that runs small background jobs for drivers and other subsystems. It keeps groups of worker threads, called pools, and most of these pools belong to a particular CPU.

Every time a processor came online during boot, a function called `workqueue_online_cpu()` went through all the worker pools in the system, including those that belonged to other processors. More CPUs mean more pools, and also more rounds of checking. The total cost therefore grows with the square of the processor count. Twice as many CPUs means roughly four times as much work.

On a laptop with 16 threads nobody would notice. On the 640-vCPU test machine one pass took 277 microseconds, and the whole series added up to about 177 milliseconds.

## What the patch changes

The new code looks only at the pools of the processor that is just coming online, plus the pools that are not tied to any CPU. The measured results on the Hyper-V guest are as follows:

- Time per processor fell from 277 to 7.5 microseconds.
- The pool walk for 639 processors fell from 177.1 to 4.8 milliseconds.
- The full processor startup stage, `smp_init()`, fell from 1005 to 830 milliseconds, a saving of about 17 percent.

Because the old cost was quadratic, the benefit is larger on systems with more processors and close to zero on small ones. The figures come from the patch itself and cover one type of virtual machine, so results on other hardware may differ.

## Phones get something too

The same set of workqueue changes contains a second improvement, from Samuel Wu of Google. When a device goes to sleep, the kernel freezes certain background jobs and thaws them on wake-up. The kernel will now skip the queues that cannot be frozen anyway. On a Google Pixel 9 this improved suspend latency by 4 to 5 percent.

## Why milliseconds matter here

A physical server spends far more time on firmware checks than on this step. Virtual machines are different, because they skip most of that and are started and restarted often. Cloud providers have been working on this for years. Speeding up kernel boot on large multi-core systems was already a topic at the Linux Plumbers Conference in September 2024.

The patch is one of many performance changes collected for Linux 7.5. We have earlier covered faster directory listing and faster writes to USB flash drives in the same version.

## Why it matters for your business

If you run ordinary web servers with 2 to 64 CPUs, you will not feel a difference, and there is no reason to rush an upgrade for this change alone. It is useful for companies that rent very large virtual machines for databases, simulations or AI work, especially when these are started on demand.

There is nothing to configure. The improvement arrives with the kernel, so it will reach servers when their distribution moves to 7.5 or a later version. Long-term support distributions usually stay on an older kernel, and it is up to each vendor whether to carry the patch back.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Workqueue), [Linux Plumbers Conference 2024](https://lpc.events/event/18/contributions/1817/)
