---
title: "Aurora Silicon beta brings Linux to Apple Macs from M1 to M6"
description: "The Asahi-based project offers Omarchy, Fedora, Debian, Ubuntu and other editions, but the level of support differs from chip to chip."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini desktop computer"
coverCredit: "Photo: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-news, linux, apple]
date: 2026-12-24 07:25
image: /articles/aurora-silicon-linux-apple-m6/share.jpg
---

Aurora Silicon, an open source project for running Linux on Apple computers, released its first beta on December 22. It targets Macs with Apple's own chips from the M1 to the M6, plus the MacBook Neo with its A18 Pro processor. Phoronix describes it as an AI-driven project and stresses that support varies from chip to chip.

## Why the range is unusual

Apple does not provide Linux drivers, so volunteers have to work out how the hardware behaves. That takes time with every new generation.

According to Phoronix, the mainline Linux kernel supports the M1 and M2 well. Asahi Linux, the best known project in this field, covers the M3 and older chips. Another project, Gravity Linux, added M4 support only a week earlier. Aurora Silicon now claims to go up to the M6.

The new project is built on Asahi Linux. It is not affiliated with Apple.

## What works

The best example at the moment is a cheaper laptop, the MacBook Neo. The project lists 31 working and three partly working features for it. The internal display, graphics acceleration, Vulkan 1.4, Touch ID, speakers, camera, Wi-Fi and Bluetooth are all marked as working. Phoronix also sees the Neo as the model with the best support in practice.

Aurora Silicon uses its own Vulkan and OpenGL graphics drivers. It can run games and other programs written for x86 processors, and it supports video acceleration.

The status of other models is recorded in a public hardware list on GitHub, by chip and by product. These are the project's own reports, and neither source contains independent tests.

## Which Linux you can install

There are two ways to install it. The project's main edition is Omarchy Mac, which has its own download. The second is the Aurora installer, currently version 0.2.0-beta.3, which offers:

- Fedora, Arch Linux ARM, Debian and NixOS with the KDE Plasma or GNOME desktop, or with a minimal shell
- an Ubuntu-based edition with GNOME or a minimal shell

The project is also developing drivers to start Windows directly on a Mac. The site says only that this is coming soon and gives no date.

## Two approaches to the same problem

Mainline Linux moves more slowly. Changes for the upcoming Linux 7.5 add only minimal support for M5 laptops, enough to boot to a text console, as we reported on December 12. The advantage of that route is that the code goes through kernel review and later reaches every distribution.

Aurora Silicon offers more functions sooner, but users depend on one young project for updates and fixes. How well the AI-assisted code will hold up over time cannot be judged from a first beta.

## What it means for you

If you have a Mac you rely on for work, do not experiment with it yet. This is beta software that changes the system on the disk.

If you have a spare machine, proceed in this order:

- Find your exact model in the project's device list and check every feature you need, such as sleep, external displays or the microphone.
- Make a full backup and test that you can restore it.
- Read the installation documentation before you start, including the part on removal.

On an M1 or M2, compare it with Asahi Linux first, since support for those chips has had the longest time to mature.

Sources: [Phoronix](https://www.phoronix.com/news/Aurora-Silicon-Beta), [Aurora Silicon](https://aurorasilicon.org/)
