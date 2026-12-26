---
title: "Linux 7.5 deletes 67 lines of code and frees memory faster on older AMD Ryzen chips"
description: "Removing redundant checks speeds up some memory operations by 5 to 8 percent on Zen 4 in a virtual machine. Zen 1 to Zen 4 can benefit, Zen 5 does not need it."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Collection of historical processors"
coverCredit: "Photo: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-news, linux, amd]
date: 2026-12-26 07:27
image: /articles/linux-7-5-older-ryzen-faster/share.jpg
---

A change that only removes code makes some memory operations faster on older AMD processors in Linux 7.5. The patch by Meta engineer Kiryl Shutsemau deletes 67 lines and adds none. It is already in the development version of the kernel, Phoronix reported on December 24.

It can help processors from the Zen 1 to the Zen 4 generation, which means most Ryzen chips for the AM4 socket, some for AM5, and EPYC server processors.

## What was removed

When a program gives memory back to the system, the kernel clears the entries that describe those memory pages. Until now, it ran an extra check on these cleared entries. The check was meant to warn about invalid entries connected to shadow stacks, a protection against certain attacks.

According to Wccftech, other parts of the memory management code already prevent such entries, so the check was redundant. The cost remained, however. The patch description says the function was called for every batch of entries, "which is every page for small folios". In plain words, it could run once for each small page of memory.

## Why AMD chips gain the most

Zen 1 to Zen 4 processors need protection against a security problem called SRSO, or Inception. The protection in Linux is called Safe RET and is on by default. It makes every return from a function more expensive, so a function that is called very often and does nothing useful costs more on these chips.

Zen 5 and the coming Zen 6 do not need this protection, so they gain nothing noticeable. The same applies to systems where the protections have been switched off.

## The numbers

The measurements in the patch were made on a Zen 4 processor, inside a KVM virtual machine, with Safe RET enabled:

- releasing 1 GiB of ordinary (anonymous) memory with `MADV_DONTNEED`: 6 percent faster
- the same with shared memory: 8 percent faster
- the `munmap()` call: 5 percent faster
- large memory pages (THP): no change

Without Safe RET, the difference disappeared in the measurement noise.

These are tests of single operations. They do not mean that games or applications run 5 to 8 percent faster. Programs that request and release memory very often are the ones most likely to notice something, and no tests of complete applications have been published in the sources.

## When it arrives

The change is part of the memory management updates accepted for Linux 7.5. The same package names Rik van Riel as a reviewer for this area of the kernel. The 7.5 version is still in development, and distributions will offer it later, each on its own schedule.

## What it means for you

You do not have to do anything. If you have an older Ryzen computer or an EPYC server, the change will arrive with the 7.5 kernel.

Do not switch off the security protections to gain a few percent. This patch shows the better way: the protection stays, and unnecessary work around it goes away. If you run many virtual machines on Zen 4 or older servers, measure your own workload before and after the update.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-7.5-x86-mm), [Wccftech](https://wccftech.com/amd-ryzen-receive-performance-boost-on-linux-with-removal-of-67-lines-of-redundant-code/)
