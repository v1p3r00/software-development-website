---
title: "GNU Linux-libre 7.4 released with a call to reverse engineer closed firmware"
description: "The kernel without proprietary parts follows Linux 7.4 within hours, and its team opens a wiki called Free the Firmware to coordinate work on closed device firmware."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, linux, open-source, reverse-engineering]
date: 2026-12-22 07:12
image: /articles/linux-libre-7-4-free-the-firmware/share.jpg
---

The GNU Linux-libre project released version 7.4-gnu on December 20, hours after the regular Linux 7.4 kernel. Together with the release, the team announced a new initiative called Free the Firmware. Its aim is to bring together people who can reverse engineer the closed firmware that many devices need to work.

## What Linux-libre removes

Linux-libre is a version of the Linux kernel for people who want to run only free software. The team strips out proprietary microcode and firmware, other binary data hidden in the source code, and the ability to load kernel modules that are not free.

According to Phoronix, three cleanup jobs could be dropped this time because the drivers themselves disappeared from Linux 7.4. These are the Moxa Intellio serial driver, the VUB300 adapter that connects SD cards over USB, and the Realtek RTL8723BS Wi-Fi driver.

New work arrived as well. References to firmware files had to be cleaned from new Realtek RTL8723B and Qualcomm Bluetooth drivers. One new driver contained executable code disguised as arrays of numbers. The cleaning rules were also updated for many existing drivers, including AMDGPU, the Adreno GPU driver, Intel and Realtek Wi-Fi, and Intel and MediaTek Bluetooth.

## A wiki for freeing firmware

The announcement describes freethefirmware.org as "a brand new wiki to coordinate reverse engineering and firmware-freeing efforts across the community". The first step is to collect a list of firmware worth working on, and the team admits that the list "is surely incomplete".

The authors argue that a permissive license on a binary file is not enough. "A license doesn't tell the whole story", the announcement says, because without the source code the program is not free.

As an example of recent progress, it cites the firmware of the vt6656 Wi-Fi chip, which has been freed. The message about it dates from November 2026.

## Who can help

The project is looking for three kinds of volunteers:

- people who can suggest firmware for the list
- people who know how to use a disassembler or decompiler
- people who know the hardware and can help to name and document its parts

Anyone interested is asked to look at the list on the wiki. Questions can go to the linux-libre mailing list or the #gnu-linux-libre channel on the Libera Chat network. The announcement does not mention funding or deadlines.

## What it means for you

Linux-libre has a practical price. Phoronix notes the reality that some hardware does not work without proprietary firmware, and Wi-Fi and graphics are typical examples. If you want to try it, check first whether your devices are supported.

The new wiki may be useful outside this group too. Documented, open firmware can be repaired and audited after a manufacturer ends support, which also matters to people who use an ordinary distribution on older hardware.

Source: [Phoronix](https://www.phoronix.com/news/GNU-Linux-Libre-7.4-gnu), [GNU Linux-libre](https://lists.gnu.org/archive/html/info-gnu/2026-12/msg00006.html)
