---
title: "Unconfirmed: AMD driver hints at RDNA 5 graphics cards with up to 192 compute units"
description: "A limit found in the Adrenalin 26.12.1 driver would allow three times the units of the RX 9070 XT. It is a ceiling in software, and AMD has confirmed nothing."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware]
date: 2027-01-02 07:28
image: /articles/amd-rdna-5-192-compute-units/share.jpg
---

AMD's latest Windows graphics driver appears to leave room for a next-generation chip with up to 192 compute units, three times as many as the Radeon RX 9070 XT. Tom's Hardware and Wccftech reported on January 1 on findings by hardware leaker Tomasz Gawroński. AMD has not confirmed the information.

The discovery concerns Adrenalin 26.12.1. Its kernel driver reportedly allows 12 shader engines for graphics chips marked GFX13, which is believed to be the internal name for RDNA 5. For the current RDNA 4 generation the limit is six.

## Where 192 comes from

The number is a calculation and does not appear in the driver as a product. In RDNA 4, one shader engine has two shader arrays, each with up to eight compute units. That makes 16 units per engine.

- **Radeon RX 9070 XT:** 4 engines, 64 compute units
- **RDNA 4 limit in the driver:** 6 engines, 96 units
- **RDNA 5 limit in the Windows driver:** 12 engines, 192 units
- **RDNA 5 limit in the Linux code:** 8 engines, 128 units

The list also shows why caution is needed. The RDNA 4 driver allows six engines, but AMD never sold such a card. Tom's Hardware sums it up this way: "This is a driver maximum limit, not a confirmed SKU." A SKU is a specific product on sale.

It is also unknown whether RDNA 5 keeps the same internal layout. If AMD changes the number of units per engine, the calculation no longer applies. The difference between the Windows and Linux drivers is another open question.

## What else the leak contains

The names of several chips have been circulating for some time. AT0 is said to be the largest version, but according to Tom's Hardware, Gawroński found no trace of it in the driver. Smaller chips are called AT1, AT2 and AT3.

For AT2, Wccftech writes of at least 17 variants in the driver with 44, 48 and up to 64 compute units. Such entries often cover desktop cards, laptops and workstation models, and not all of them reach stores.

The leak also mentions integrated graphics for future Medusa processors. The strongest version should have 8 compute units, compared with up to 16 in some current Ryzen AI chips. Wccftech argues that higher clock speeds and faster memory could make up for part of the difference.

## Performance and launch date

Three times the compute units do not mean three times the frame rate. Speed also depends on clock speed, memory and power draw. Tom's Hardware considers a chip with 192 units feasible and says that on paper it could reach the level of the GeForce RTX 5090. In the site's tests, that card is about 86% faster than the RX 9070 XT at 4K. This is an estimate, and no RDNA 5 card has been tested.

The launch date is uncertain too. Graphics card makers at last year's Computex expected the second half of 2027, while other estimates say early 2028. AMD posted the first GFX13 patches for Linux in November, and we have since covered [preparations for RDNA 5 in Linux 7.5](/articles/amd-rdna5-linux-7-5/).

More may come to light around CES 2027, according to Wccftech. AMD has not promised an RDNA 5 announcement there.

## What it means for you

Do not postpone a purchase because of this leak. If you need a graphics card now, choose by current tests and prices, because the next generation may be a year or more away. A card with 192 units would also probably be expensive, and it could be meant for workstations.

If your present card is good enough, waiting costs nothing. Useful information will come with official specifications and independent tests.

Source: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/amds-next-gen-rdna-5-gpus-could-pack-3x-the-compute-units-of-the-flagship-rx-9070-xt-latest-adrenalin-driver-reportedly-leaves-room-for-up-to-192), [Wccftech](https://wccftech.com/amds-next-gen-rdna-5-gpus-medusa-igpus-spotted-up-to-192-cus/)
