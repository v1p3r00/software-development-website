---
title: "Overclocker says SLI works on RTX 50 cards, two RTX 5090s take third place in 3DMark"
description: "A pair of RTX 5090 cards scored 40,160 points in Time Spy Extreme without an NVLink bridge. The method is secret and no game results have been shown."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, hardware]
date: 2026-12-31 07:30
image: /articles/rtx-5090-sli-unlocked/share.jpg
---

An overclocker known as Madness! says they have unlocked SLI, Nvidia's old technology for joining graphics cards, on the GeForce RTX 50 series. Two RTX 5090 cards working together took third place in a 3DMark ranking, Wccftech reported on December 30, 2026. Nvidia does not support SLI on these cards. The overclocker, who posts on X as @madness727, has not explained how the unlock was done.

## The result

The test was 3DMark Time Spy Extreme, a demanding synthetic benchmark. The computer used two water-cooled Asus GeForce RTX 5090 cards and an Intel Core i9-14900K processor.

- **Overall score:** 40,160
- **Graphics score:** 55,507
- **Processor score:** 15,647

This was enough for third place in the Hall of Fame of the benchmark when the article was written. Positions in such lists change as new results arrive.

## Why this is unusual

SLI let a PC share the drawing of a game between two or more GeForce cards. For fast data exchange, later cards used a physical bridge called NVLink. The RTX 5090 has no connector for it, so the two cards in this test had to communicate without a bridge.

Nvidia moved away from the technology years ago. In September 2020 it announced that it would stop creating SLI driver profiles after January 2021, as TechPowerUp reported at the time. Since then, support for several cards has been left to the developers of each game.

## What the benchmark proves

Time Spy can use more than one graphics card by itself. According to documentation from its maker UL, cited by Wccftech, the test relies on a DirectX 12 function called Explicit Multi-Adapter. The cards take turns, and each one draws every second frame.

A good score in this test therefore does not show that ordinary games would run faster. Madness! says the unlock also works in DirectX 11 benchmarks, which would be more interesting because older programs depend on the driver. That claim has not been independently confirmed.

## Why games are harder

Wccftech lists several obstacles. Modern games often use upscaling that builds a picture from earlier frames. When two cards draw alternate frames, that data has to travel between them, which costs time. Old SLI systems also suffered from micro-stuttering, meaning uneven gaps between frames. The average number looked high, but the movement did not feel smooth.

A second card also needs space, cooling and a much stronger power supply.

## What it means for you

This is a record attempt by an enthusiast, and there is no public tool or guide. If you want more speed in games, buy one faster card and leave the idea of a second one aside. For video rendering or AI work the situation is different. Many of those programs can already use several cards separately, and they do not need SLI for it.

Source: [Wccftech](https://wccftech.com/nvidia-sli-reportedly-unlocked-on-geforce-rtx-50-series-gpus-dual-rtx-5090s-secure-third-place-in-3dmark-hall-of-fame/), [TechPowerUp](https://www.techpowerup.com/272378/nvidia-will-stop-creating-sli-driver-profiles-after-january-2021?cp=1)
