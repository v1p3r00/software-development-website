---
title: "Raspberry Pi 5, CM5 and Pi 500 get suspend-to-RAM in a preview release"
description: "A beta kernel and a rewritten bootloader let the Pi 5 family sleep at about 230 to 370 mW and resume where it left off. USB and network boot are not yet recommended."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 single-board computer"
coverCredit: "Photo: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-news, maker, linux]
date: 2026-12-10 07:00
---

Raspberry Pi has released a preview of suspend-to-RAM support for the Raspberry Pi 5, Compute Module 5, Raspberry Pi 500 and Raspberry Pi 500+. The feature, announced on the Raspberry Pi news site on 7 December in a post by Tim Gover, lets the boards go into a low-power sleep and resume with all running programs exactly where they stopped, the way a laptop does when its lid is closed. In suspend a Pi 5 draws roughly 230 to 370 mW. The work requires beta software and a fresh bootloader, and Raspberry Pi describes it as a preview rather than a finished feature.

## How it works

When the system suspends, the Linux kernel quiesces every driver and hands control to the firmware. The firmware puts the SDRAM into self-refresh, which keeps its contents alive at about 25 mW, and switches off the CPU and peripherals. A small always-on part of the chip keeps state and waits for a wake-up signal. On wake, the firmware restores power and clocks, brings the memory back and resumes the CPU into the kernel, which never left RAM. Drivers reinitialise and userspace carries on. Applications normally need no changes.

Much of the effort went into the drivers. According to the post, many of them lost their configuration when powered off during suspend. Peter Bailey, a summer intern who did the kernel and userspace work, compared register values before and after suspend and added save and restore functions for the simpler drivers, testing with a minimal RAM-disk image and a serial console.

Most of the remaining power in suspend goes to the RP1 I/O controller, the BCM2712 processor and the Ethernet PHY. Measured at the wall with Raspberry Pi's USB-C power supplies, total draw stays under 600 mW and is typically 450 mW.

## Wake sources

The board can currently be woken by:

- the power button, which is the only GPIO-related wake signal supported for now and can be wired to an external sensor
- an alarm on the real-time clock, set through /sys/class/rtc/rtc0/wakealarm
- optionally HDMI CEC or an HDMI hot plug event

Waking from an arbitrary GPIO pin on RP1 is not available. Gover wrote that it "might come later" but would need "some non-trivial updates to the RP1 firmware." The post includes a Python example using picamera2 that takes a photo, sets an RTC alarm 60 seconds ahead and suspends, a pattern suited to periodic tasks that should use very little power between runs.

## How to try it

The preview needs the latest 64-bit Raspberry Pi OS (Trixie) and a board that boots from SD card, eMMC or NVMe. USB and network boot are not recommended yet. The bootloader has to be completely rewritten using a recovery image written with Raspberry Pi Imager and booted once from a spare SD card. The post warns that "a normal bootloader update in A/B mode won't do this."

After that, users enable beta software through raspi-config (Advanced Options, Beta access), run a full system upgrade to install the pre-release kernel, and suspend either from the desktop shutdown menu or with `systemctl suspend`. Gover said in the comments that the kernel changes "will be in a production kernel before too long," but no date has been given.

Before suspending, the operating system syncs data to disk, so a power cut during sleep should not corrupt the file system, although unsaved work in open applications can still be lost. Suspend-to-disk, or hibernation, is under active development. Older models such as the Pi 4 cannot switch off the VPU power island in the same way, so they are not part of this preview.

## What it means for you

For battery-powered and solar projects, suspend-to-RAM changes what a Pi 5 can do. A camera trap, weather station or sensor logger can wake on a timer or a button, do its job in seconds with all software already loaded, and go back to sleep at a fraction of a watt instead of idling or doing a full boot each time. For desktop users of the Pi 500 and 500+, it brings the familiar sleep button. Since this is beta software that rewrites the bootloader, try it on a spare board or SD card first.

Source: [Raspberry Pi](https://raspberrypi.com/news/suspend-to-ram-comes-to-raspberry-pi-5), [Phoronix](https://www.phoronix.com/news/Raspberry-Pi-5-Suspend-To-RAM)
