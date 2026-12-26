---
title: "Linux 7.5 gets a standard way to report liquid in a USB-C port"
description: "The kernel's power supply code can now say that moisture was detected. Only one Texas Instruments charging chip uses it so far, other drivers may follow later."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, hardware]
date: 2026-12-26 07:14
image: /articles/linux-7-5-usb-c-liquid-detection/share.jpg
---

The Linux kernel is getting a common way to report that a device has found liquid in or around its USB-C port. The code was merged for version 7.5 as part of the power supply updates, Phoronix reported on December 24.

For now only one driver uses it. The interface is general, however, so drivers for other charging chips can add support later.

## What changes in the kernel

Linux describes batteries and chargers with a shared set of properties. Programs can read from it, for example, that a battery is too warm, that the voltage is too high or that the current is over the limit. "Liquid detected" now joins this list.

The second addition is a new control file for devices that have liquid detection built in:

`/sys/class/power_supply/[supply_name]/liquid_detection_control`

It turns the detection on or off and shows its current state. The advantage of a shared interface is that a desktop system or a monitoring program does not need separate code for every manufacturer.

## The chip behind the change

The work was prompted by the BQ25630 from Texas Instruments. This chip controls battery charging and the distribution of power inside a device. It recognizes USB Type-C connections and can also detect liquid or moisture around the port.

The basic Linux driver for the chip came first, in a separate set of patches from developer Waqar Hameed. The introduction to that series said that advanced functions, including liquid detection, would follow in separate patches once the necessary changes had been made to the kernel's framework. That is the step that has now arrived.

## What it does not do yet

The kernel only passes on the information. Whether you see a warning on the screen depends on the desktop environment or other software, and the sources do not mention any program that already does this.

It also does not add a sensor to existing computers. If the charging hardware in your laptop cannot detect moisture, a new kernel will not change that. The sources do not list any devices that contain the BQ25630 either.

Linux 7.5 is still in development. After its release, distributions will adopt it on their own schedules.

## Why it matters for your business

The news is most relevant if you build or buy devices that run Linux and charge through USB-C, such as handheld terminals, cameras, field equipment or industrial tablets. A common property makes it easier to log moisture events and to send a warning to the operator. If you are choosing a charging chip for a new product, ask whether it can detect liquid and whether its Linux driver supports the new interface.

For everyday use the old advice remains. If a USB-C port gets wet, unplug the cable, let the port dry completely and only then start charging again. Do not rely on a software warning, because most computers will not show one yet.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-Power-Liquid-Detection), [BQ25630 driver patches on Patchew](https://patchew.org/linux/cover.1782683551.git.waqar.hameed@axis.com/)
