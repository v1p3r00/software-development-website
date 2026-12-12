---
title: "Single-socket Zen 6: Phoronix tests EPYC 9996 and 9686F against dual-socket Turin and Xeon servers"
description: "Phoronix benchmarked AMD's 256-core EPYC 9996 and 96-core EPYC 9686F in one-socket servers against last-generation 2P EPYC Turin and Intel Xeon 6980P systems."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Collection of historical processors"
coverCredit: "Photo: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-news, hardware, amd, epyc]
date: 2026-12-12 07:07
image: /articles/amd-epyc-venice-1p-benchmarks/share.jpg
---

Phoronix has measured how much performance a server keeps when only one of its two CPU sockets holds one of AMD's new Zen 6 processors. In a review published on Thursday, 10 December, the site tested the 256-core EPYC 9996 and the 96-core EPYC 9686F in single-socket (1P) configurations and comparing them with previous-generation dual-socket (2P) servers based on AMD EPYC Turin and Intel Xeon Granite Rapids.

The review comes one month after AMD announced availability of the EPYC 9006 series for the SP7 platform, the first products of the "Venice" generation built on Zen 6 and Zen 6C cores.

## Why test one socket

Phoronix editor Michael Larabel wrote that readers had asked for single-socket results mainly because of cost. A second socket means not just a second processor but up to 16 additional DDR5 RDIMM or MRDIMM memory modules, since each Venice socket drives 16 memory channels. With memory prices high, the review notes that a single 64 GB MRDIMM-8800 module "can go for around $3.7k USD."

The processors themselves are not cheap either. AMD's published price for the EPYC 9996 is 14,904 dollars, according to Tom's Hardware, which makes it the most expensive EPYC so far. Hardware Busters pointed out that this is only slightly more than the 14,813 dollars AMD charged for the 192-core Turin EPYC 9965, the previous-generation flagship. Tom's Hardware reported that Zen 6 brings up to 1,024 MB of L3 cache and 16-channel memory, and StorageReview described Venice as the first server CPU with PCIe Gen 6.

## How the test was set up

The 1P runs used the same platform as Phoronix's earlier dual-socket Venice review, with the second socket simply left empty and sixteen MRDIMM-12800 modules installed. The software stack was Ubuntu 26.10 with the Linux 7.3 kernel.

The EPYC 9996 uses 256 of AMD's dense Zen 6C cores. The EPYC 9686F is a frequency-optimized part with 96 full Zen 6 cores that boost up to 5.3 GHz. The comparison data for the EPYC 9965, EPYC 9755 and EPYC 9575F in 2P configurations, and for Intel's Xeon 6980P in 2P, came from Phoronix's previous article. No new single-socket Turin or Granite Rapids runs were made for this review.

## Results and power use

In the overall geometric mean of all tests, the dual-socket EPYC 9996 remained the fastest configuration. Larabel described the relative performance of the 1P systems as in line with expectations. The point of the comparison is to show where one Venice processor lands relative to complete two-socket servers of the previous generation, and Larabel called that comparison interesting in its own right.

Power draw stayed within AMD's specifications. Across the benchmark runs, the EPYC 9686F peaked at 561 watts and the EPYC 9996 at 600 watts, neither exceeding its rated TDP. The EPYC 9006 SP7 family tops out at a 600 W TDP.

Larabel concluded that the single-socket setup with sixteen MRDIMM-12800 modules still offers a lot of performance for buyers whose budget or power capacity cannot stretch to a dual-socket Venice system.

## Why it matters for your business

For companies planning server purchases in 2027, the result supports a simple calculation. A single-socket Venice server needs half the memory modules and one processor fewer than a dual-socket build, and Phoronix's data shows buyers where it lands against older dual-socket Turin and Xeon 6980P machines. With a 64 GB MRDIMM-8800 module at around 3,700 dollars, sixteen fewer modules add up to roughly 59,000 dollars, about four times the list price of an EPYC 9996. The trade-off is total memory capacity and bandwidth per box, which still favors 2P builds for large in-memory databases and the heaviest AI pipelines.

TechRadar has also reported that, while Venice is shipping on SP7 now, much of the full Zen 6 server stack will not ship until 2027, so availability of specific SKUs may shape the decision as much as benchmarks.

Source: [Phoronix](https://www.phoronix.com/review/amd-epyc-venice-1p), [Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/amd-drops-an-epyc-usd15-000-256-core-bomb-epyc-9006-zen-6-venice-cpus-get-full-spec-and-pricing-treatment-from-usd700-up-to-usd14-904), [Hardware Busters](https://hwbusters.com/news/amds-epyc-9006-pricing-puts-256-zen-6-cores-at-14904-barely-more-than-turins-192/), [Tom's Hardware (specs)](https://www.tomshardware.com/pc-components/cpus/amds-256-core-epyc-9996-venice-claims-up-to-a-3-4x-jump-over-intel-xeon-competition-20-percent-over-nvidia-vera-zen-6-comes-with-up-to-1024mb-of-l3-16-channel-memory-and-5ghz-clock-speeds), [StorageReview](https://www.storagereview.com/news/amd-6th-gen-epyc-venice-256-cores-1-6tb-s-and-the-first-pcie-gen-6-server-cpu), [TechRadar (availability)](https://techradar.com/pro/amds-venice-is-the-first-2nm-x86-server-chip-but-the-stack-doesnt-fully-ship-until-2027)
