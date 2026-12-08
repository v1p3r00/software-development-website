---
title: "Linux 7.3 adds early support for AMD Zen 6"
description: "The kernel also brings native RGB controls for Ryzen AI Halo systems and laptop fixes."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, kernel, chips]
date: 2026-08-31 16:15
---

Linux 7.3 lays early groundwork for AMD's next-generation Zen 6 processors. Driver changes merged for the new kernel add support for Zen 6 chips in AMD's system management and power management drivers. Wccftech reported the changes on 31 August 2026, based on reporting by Phoronix.

## What is in the kernel

Two AMD drivers gain Zen 6 support. The HSMP driver, which stands for Host System Management Port, now supports protocol version 7, used by Zen 6 processors in family 1Ah, model 80h. HSMP lets software on the system read and adjust settings such as power limits and boost behaviour on AMD processors, mostly on servers.

The PMF driver, AMD's Platform Management Framework, also gets additions for the same CPU family. PMF helps laptops balance performance, temperature and battery life. It also gains a new ioctl interface that exposes device metrics to user-space programs.

## Why early support matters

AMD and Intel usually send support for new processors to the Linux kernel months before launch. This way, distributions released around launch day already know the new chips, and servers and laptops can run Linux properly from day one. Zen 6 work in Linux 7.3 suggests the hardware is moving closer to market, but the kernel changes do not reveal a launch date. Related reports point to Zen 6 products such as the Medusa APUs arriving in 2027.

## Other hardware in Linux 7.3

The same set of platform driver changes brings a new LED driver for the Ryzen AI Halo mini PC, which controls its LEDs and RGB lighting. Laptops from Asus, LG, HP, Lenovo, Samsung and Uniwill get fixes and new features, and the MSI Claw and OneXPlayer X2 Mini Pro handhelds get better support.

## What comes next

More Zen 6 pieces, such as performance monitoring, temperature reporting and graphics support for the APUs, are expected to arrive over the next few kernel releases. Users will see the benefit when distributions ship kernels with this code, around the time Zen 6 hardware is on sale.

## Why it matters

Linux runs most of the world's servers, and AMD's EPYC server chips are a large part of that market. Early, upstream support means data centres can adopt new chips faster, and desktop Linux users avoid the long wait for drivers that was common years ago.

Source: [Wccftech](https://wccftech.com/linux-7-3-introduces-early-zen-6-support/), 31 August 2026
