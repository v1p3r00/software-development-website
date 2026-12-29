---
title: "Developer cuts idle power of an M4 Max MacBook Pro on Linux to 2.4 watts"
description: "AxxzyWasTaken measured up to 64% lower power use after 18 fixes. The figures are the developer's own, taken with a very dim screen, and not everything is merged."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, linux, apple, hardware]
date: 2026-12-29 07:26
image: /articles/m4-max-linux-battery-life/share.jpg
---

A developer known as AxxzyWasTaken reports a large drop in the power use of Linux on a MacBook Pro with Apple's M4 Max chip. With the screen on and nothing running, the laptop now draws 2.38 W instead of 3.49 W. The result is dated December 26, 2026, and was published on the developer's own page, which tracks code changes sent to projects such as Aurora Silicon.

## The five tests

The machine is a 16-inch MacBook Pro with a 99.6 Wh battery, running Linux 7.4. The page gives these median values:

- **Idle, screen on:** from 3.49 to 2.38 W, about 42 hours
- **Light desktop use:** from 5.50 to 3.04 W, about 33 hours
- **1080p video in a player:** from 8.83 to 3.16 W, about 32 hours
- **1080p video in a browser:** from 8.50 to 3.56 W, about 28 hours
- **Constant scrolling:** from 15.50 to 5.71 W, about 17.5 hours

The savings are between 32% and 64%. Peak 3D speed is reported as unchanged.

## Read the hours with care

The running times are calculated, not measured. The developer divided the battery capacity by the average power draw. Each reading covers only 12 seconds, taken after the system had settled.

The screen was also set very dark, at 30 on a scale of 1,000, and the keyboard light was off. Wi-Fi was on. The page itself says to expect shorter times at higher brightness. On a normal working day, with changing tasks and a readable screen, the battery will run down much sooner.

The figures come from one person and one computer. We found no independent test.

## Compared with macOS

For idle use there is also a comparison with Apple's own system at the same brightness. macOS drew 4.78 W, which is about 21 hours. The lowest Linux reading, 2.34 W, is 51% below that.

This does not show that Linux is more economical in general. A macOS installation may do more in the background, and the other four tests were not compared.

## Where the savings come from

There is no single trick. The page speaks of 18 fixes that work together. Several changes submitted on December 28 show the approach. They let unused parts of the chip switch off, allow groups of processor cores to sleep longer, and save power in the SSD connection and in Bluetooth during sleep.

An earlier entry from December 22 says that 17 changes were sent to public projects for everyone to use. The changes from December 28 were still open when we read the page, so they had not been accepted yet.

## Why Linux on a Mac needs this work

Apple does not provide Linux drivers. Volunteers have to find out how each part of the chip is put to sleep, and a part that is forgotten keeps using power. We described [Aurora Silicon](/articles/aurora-silicon-linux-apple-m6/), which supports Macs up to the M6, on December 24. [Asahi Linux](/articles/asahi-linux-7-4-progress/) is a separate and older project.

## What it means for you

Do not install Linux on a work Mac because of these numbers. Support for the M4 is young, and power-saving changes can cause trouble with sleep or connected devices.

If you already test Linux on such a machine, wait until the fixes arrive through normal updates. Then measure for yourself: charge the battery fully, set your usual brightness, work for two hours and note the percentage used. That will tell you more than any table.

Source: [AxxzyWasTaken's development page](https://axxzywastaken.github.io/aurora-feed/)
