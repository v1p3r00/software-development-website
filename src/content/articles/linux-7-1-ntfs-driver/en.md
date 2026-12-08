---
title: "Linux 7.1 brings a rewritten NTFS driver"
description: "It also adds Apple Silicon battery reporting and fixes Steam Deck OLED audio."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, kernel]
date: 2026-06-14 23:45
---

Linus Torvalds has released Linux 7.1, and one of its notable additions is a new NTFS driver that can write to Windows-formatted drives. OMG! Ubuntu reported on 14 June 2026 on the release, which also improves AMD power management, enables Intel's FRED by default and removes more than 140,000 lines of old code.

## A new NTFS driver

The new, optional NTFS driver comes from Namjae Jeon, who also wrote the kernel's exFAT driver. It rebuilds the kernel's old read-only NTFS driver, adding write support, iomap-based file operations and tools to help repair corrupted drives. It can be enabled with a Kconfig option.

For now, the ntfs3 driver, which Paragon Software contributed in Linux 5.15, remains the default. OMG! Ubuntu suggests it "might not be there for long." NTFS support matters for anyone who dual-boots with Windows or uses external drives formatted on a Windows PC.

## CPUs and power

- **AMD:** Dynamic EPP in the amd-pstate driver switches power profiles depending on whether a laptop is on mains power or battery. It is off by default and can be turned on with `amd_pstate.dynamic_epp=1`. The AMDXDNA NPU driver gains memory queries and power reporting.
- **Intel:** FRED, a new way of handling interrupts and exceptions, is now enabled by default on supported hardware. Phoronix measured gains of 4 to 7 percent in audio workstation benchmarks.
- **Apple Silicon:** A new macsmc-power driver reports battery and charger status and supports charge limits.

## Filesystems and storage

EXT4 receives fixes and preparation for a move to iomap. exFAT gains pre-allocation with `fallocate()`. io_uring gets BPF support, ublk gets zero-copy I/O, and the Btrfs shutdown feature is now stable.

## Hardware and gaming

Steam Deck OLED audio now works in the mainline kernel. New drivers cover Lenovo Yoga fans, the Legion Go controller and more ASUS sensors, plus Rock Band and DJ Hero instruments. Older AMD A-Series and E-Series APUs from the Kaveri era move to the amdgpu driver, which enables RADV Vulkan support on them.

## Cleaning house

Linux 7.1 removes ISDN, AX.25 amateur radio, UDP-Lite, CAIF, Bluetooth CMTP, bus mouse support and some older network drivers. Support for Intel 486 processors is being phased out. Less old code means less to maintain and fewer targets for automated bug reports. The minimum Rust version rises to 1.85.0.

Ubuntu 26.10 development builds are expected to pick up Linux 7.1 in the coming weeks.

Also reported by [LWN.net](https://lwn.net/Articles/1067250/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/linux-7-1-kernel-features), 14 June 2026
