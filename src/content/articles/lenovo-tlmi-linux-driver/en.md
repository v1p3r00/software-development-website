---
title: "Lenovo prepares a Linux driver for 2027 ThinkPads"
description: "The open-source TLMI kernel driver is meant for upstream and covers ThinkPad, ThinkStation and ThinkCentre systems."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, kernel, hardware]
date: 2026-12-05 05:45
---

Lenovo is preparing a new Linux kernel driver, called TLMI, that will let users read and change BIOS settings on its business computers from 2027 onwards. Lenovo engineer Mark Pearson posted the patches to the Linux kernel mailing list, and Phoronix's Michael Larabel reported on them on 4 December 2026.

## A new common interface

Lenovo's current driver for this job is think-lmi. It lets Linux users configure firmware settings on selected ThinkPads through sysfs, the virtual file system the kernel uses to expose hardware information and controls. It does not work across every Lenovo product line, because the firmware and the WMI interfaces behind it differ between models. WMI, or Windows Management Instrumentation, is the interface PC makers use to expose firmware functions to the operating system.

The new driver targets a shared implementation across product lines. In Pearson's words: "This series introduces support for a new Lenovo 'common WMI' implementation." It will cover ThinkPad, ThinkStation and ThinkCentre systems from 2027 onwards. No specific models were named.

## Same functions for now

For the moment, TLMI offers the same features as think-lmi: reading and changing BIOS settings and handling the authentication options that protect them, such as BIOS passwords. The two drivers can run side by side, and Lenovo says the new machines' firmware will support both interfaces at first. That gives users and distributions time to move over without losing functions.

For administrators, this kind of driver matters because it allows firmware settings to be scripted and managed from Linux, without rebooting into a BIOS menu or using Windows tools. It is useful for fleets of business laptops and for workstations in data science and engineering, where Linux is common.

## Review and timing

The patches are under review on the x86 platform drivers mailing list. Phoronix did not give a target kernel version, but a driver posted this early has time to be merged well before the 2027 hardware ships.

Getting the driver upstream before the hardware reaches customers means that distributions with recent kernels will support the new BIOS interface on day one.

Source: [Phoronix](https://www.phoronix.com/news/Lenovo-TLMI-Linux-Driver), 4 December 2026
