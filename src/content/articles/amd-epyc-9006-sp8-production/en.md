---
title: "AMD's EPYC 9006 SP8 server processors with up to 128 Zen 6 cores enter full production"
description: "AMD is producing its mainstream EPYC 9006 chips for the SP8 socket. Partner servers are due in the first half of 2027, with list prices from $700."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processor module with its heat spreader"
coverCredit: "Photo: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-news, hardware, servers]
date: 2026-12-23 07:16
image: /articles/amd-epyc-9006-sp8-production/share.jpg
---

AMD has started full production of its EPYC 9006 processors for the SP8 socket, the company confirmed in a blog post reported by Wccftech on December 21. The chips have up to 128 Zen 6 cores and are meant for ordinary company servers and edge systems. Servers from AMD's partners are due in the first half of 2027.

## How SP8 differs from SP7

The EPYC 9006 family, codenamed Venice, was launched in July 2026 and uses two sockets. SP7 is for the largest systems and offers up to 256 cores, 16 memory channels and processors of up to 600 W. SP8 is the smaller platform:

- up to 128 cores and 256 threads
- eight DDR5 memory channels
- power consumption between 130 and 400 W
- up to 128 PCIe Gen 6 lanes in a server with one processor, and up to 192 with two

There are two types of chip. The version with compact Zen 6c cores reaches 128 cores. The one with classic Zen 6 cores has up to 96.

Memory bandwidth reaches 512 GB/s with standard RDIMM modules and 819 GB/s with the faster MRDIMM type. That is about half of what SP7 offers.

## What AMD claims

AMD estimates that a server with two EPYC 9746 processors delivers up to 50% more performance per dollar of server cost than one with two Intel Xeon 6980P chips. No independent test has confirmed this estimate yet.

The company also promotes replacing two-processor servers with single-processor ones. That can lower license costs for software that is charged per processor, along with spending on power, cooling and maintenance.

## Prices and models

StorageReview published AMD's price list in September. It contains 22 SP8 models, with prices per chip for orders of 1,000 units:

- EPYC 9016 with 8 cores: $700
- EPYC 9116 with 16 cores: $1,200
- EPYC 9356P with 32 cores, for single-processor servers: $2,795
- EPYC 9536P with 64 cores, for single-processor servers: $6,595
- EPYC 9746 with 128 cores: $11,679

Models with the letter P work only in single-processor servers and are cheaper than comparable versions without it. The 32-core EPYC 9356 costs $3,789, almost $1,000 more than the 9356P. AMD says the list may change.

## What comes next

StorageReview wrote that Giga Computing expects its SP8 systems in March 2027. AMD also plans to start production of two more EPYC versions next year. These are the 9006X with additional 3D V-Cache memory and the 9006 LP, codenamed Verano.

## Why it matters for your business

If you plan to buy a server in 2027 and your current one can wait, ask your supplier when SP8 models will be available and what they will cost as complete systems. The processor is only part of the bill. Memory has become much more expensive in the past year and a half, so get a price for the full configuration.

Check how your software is licensed as well. Some products are charged per processor and others per core. With per-core licenses, a 128-core chip can cost more in software than it saves in hardware. For many small companies a model with 16 to 32 cores is enough.

Sources: [Wccftech](https://wccftech.com/amd-epyc-9006-sp8-server-cpus-enter-full-production-128-zen-6-cores-mainstream/), [StorageReview](https://www.storagereview.com/news/amd-posts-the-full-epyc-9006-sku-list-31-venice-parts-from-700-to-14904-across-sp7-and-sp8)
