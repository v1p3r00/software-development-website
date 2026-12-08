---
title: "Linux 7.0 brings faster swap and Rock Band 4 controller support"
description: "The release also brings Intel TSX changes."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, kernel]
date: 2026-04-13 01:45
---

Linus Torvalds has released Linux 7.0. The new kernel brings faster swap handling, filesystem improvements, better laptop support and support for Rock Band 4 Bluetooth guitars, and it is the kernel that Ubuntu 26.04 LTS will ship with. Torvalds announced the release on the kernel mailing list on 12 April 2026, and OMG! Ubuntu summarised the changes the same day.

## Why 7.0

The jump to a new major number does not mark a special milestone. Torvalds raises the first number when the second one becomes unwieldy, as happened with the moves to 5.0 and 6.0.

## Faster swap

Linux 7.0 includes the second phase of a rework of the swap table. In tests, throughput improved by up to 20% when processes share memory that has been swapped out, for example Redis with persistence enabled. Gains on typical desktops are smaller. Zram, which keeps compressed swap in memory, can now write compressed data directly to a backing device on disk.

## Filesystems

- EXT4 handles concurrent direct I/O writes faster
- NTFS3 gains delayed allocation, iomap-based file operations and better readahead
- exFAT reads several clusters at once, which made reads about 10% faster in a test with 512-byte clusters
- a new generic framework reports filesystem errors to user space through fsnotify
- XFS can repair itself through a background daemon managed by systemd

## Hardware

Intel's TSX instructions are enabled again by default with an "auto" setting, while affected processors keep them off. On Rockchip RK3588 and RK3576 boards, hardware H.264 and H.265 decoding now works in the mainline kernel, without Rockchip's vendor kernel. Older GCN 1.0 and 1.1 Radeon GPUs get stability fixes, the open NVK driver for Nvidia cards regains large page support, and Intel Arc B-series GPUs can enter the D3cold power-saving state.

Laptops from ASUS, HP, Lenovo and TUXEDO get improvements. New input support covers Rock Band 4 Bluetooth guitars for PS4 and PS5 and the Logitech K980 keyboard over Bluetooth.

## Other changes

Rust support in the kernel is no longer marked as experimental. Other changes include ML-DSA post-quantum signatures, the removal of SHA-1 module signing, initial AV1 decoding through V4L2, USB-C support for Apple Silicon, SpacemiT K3 support and BPF filtering for io_uring. The old laptop_mode feature has been removed. Johannes Weiner explained that "the juice doesn't appear worth the squeeze anymore."

## Who gets it

Ubuntu 26.04 LTS will ship with Linux 7.0. Other distributions with fast release cycles, such as Fedora and Arch Linux, usually pick up new kernels within weeks. Users of other Ubuntu versions can install mainline builds, but OMG! Ubuntu advises most people against it, since those builds lack some Ubuntu-specific patches and are not supported by Ubuntu developers.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/linux-7-0-kernel-features), 13 April 2026
