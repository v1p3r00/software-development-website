---
title: "Modder doubles a 30-dollar GTX 970 to 8 GB with a clothes iron and a hidden VBIOS profile"
description: "A Reddit user swapped every memory chip on an old GeForce GTX 970 and found that Nvidia had left an unused 8 GB profile in the card's firmware."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, maker, gpu, hardware-mods]
date: 2026-12-09 07:13
---

A Reddit user has upgraded an 12-year-old Nvidia GeForce GTX 970 from 4 GB to 8 GB of video memory, using a 30-dollar second-hand card, about 5 dollars per memory chip and an ordinary clothes iron as a board heater. The mod works without flashing the card's firmware, because Nvidia had already left an unused 8 GB memory profile in the GTX 970's VBIOS. Notebookcheck reported the project on 7 December, and Tom's Hardware followed on 8 December.

## How it was done

The donor card was an Asus Strix GTX 970. Every original GDDR5 memory chip was removed and replaced with 1 GB Samsung modules, each bought for about 5 dollars from a local shop.

The soldering setup was basic. The clothes iron sat under the board and kept it at about 120 °C as preheating. A Lukey 702 hot-air station at 400 °C removed the stock chips, and the new chips were reballed with leaded solder at 360 °C.

The key step was a single strap resistor. Graphics cards use strap resistors to tell the firmware which memory configuration is installed. The GTX 970 VBIOS already contains an 8 GB profile at strap entry 7. Selecting it needs a 45 kΩ resistor. The modder used two 22 kΩ resistors in series instead. As Notebookcheck put it, no VBIOS flash was needed "because Nvidia already did everything required."

## Does it work

The card now reports all 8 GB, passes Nvidia's MODS/MATS memory tests and runs games. There are no benchmarks yet, but the modder plans to share results if there is interest. The next project is already planned: a GTX 980 Ti upgraded to 12 GB, with chips already ordered.

One quirk of the GTX 970 remains. The card was famous for splitting its 4 GB into 3.5 GB of fast memory and 0.5 GB of slower memory, which caused a stir in 2015 and ended with Nvidia agreeing to pay US buyers 30 dollars per card in a class action settlement. With 8 GB, the split becomes 7 GB fast and 1 GB slow.

## Not the first time

The modder credits a Brazilian team that did a similar upgrade and says, according to Notebookcheck, that doubling VRAM "is not new at all." In March 2025, Brazilian modders upgraded a GTX 970 to 8 GB and reported performance close to a GTX 1060 in some games. What is new here is the low cost and simple tools, and the confirmation that the 8 GB profile was in the stock VBIOS all along.

## What it means for you

This is a project for people who already solder fine-pitch parts. Notebookcheck warns that "one mistake while soldering the chips can kill the card for good." For most owners of old cards, the practical value is small. For hobbyists, it shows that old hardware often has more room in its firmware than its retail specification suggests, and that memory upgrades on older GPUs are within reach with modest tools.

Source: [Notebookcheck](https://notebookcheck.net/Nvidia-left-an-8-GB-memory-profile-in-the-GTX-970-s-VBIOS-and-a-modder-just-used-it.1470772.0.html), [Tom's Hardware](https://www.tomshardware.com/video-games/retro-gaming/redditor-doubles-a-usd30-geforce-gtx-970-to-8gb-of-vram-with-a-philips-clothes-iron-soldering-a-single-resistor-unlocks-nvidias-built-in-vbios-profile), [Wccftech](https://wccftech.com/modder-upgrades-nvidia-gtx-970-to-8gb-vram-using-clothes-iron/)
