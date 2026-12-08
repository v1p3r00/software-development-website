---
title: "systemd 263-rc2 brings a change for Thunderbolt and USB4 devices"
description: "The 263 cycle also adds first Rust programs, a pseudo TTY broker and the systemd-manifest tool."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-05 06:15
---

The second release candidate of systemd 263, published on 4 December 2026, adds a change that lets Thunderbolt and USB4 devices work earlier in the boot process. Phoronix's Michael Larabel reported on the release the same day. The first release candidate had appeared in late November.

## Thunderbolt devices in the initrd

Thunderbolt and USB4 devices can access system memory directly, so Linux has long required them to be authorised before use, a protection against attacks through malicious peripherals. On most desktops, the boltd daemon handles that authorisation. The problem is timing: boltd only starts once the full system is up. In the initrd, the small early boot environment, a keyboard or drive behind a Thunderbolt dock may not work.

systemd 263-rc2 adds a default rule that automatically authorises Thunderbolt devices when the system has hardware IOMMU DMA protection active. The IOMMU limits which memory a device can reach, so automatic authorisation is considered safe in that case. The rule matches boltd's own auto-authorisation behaviour.

The practical result is that a keyboard connected through a dock can be used to type a disk encryption password at boot, and storage attached over USB4 can be used before the main system starts.

## Other changes in rc2

The release candidate adds Uapi16Manifest to the shared MIME database. systemd-stub now reserves more space in its PE header, so a single unified kernel image (UKI) can carry device trees for more ARM64 systems without rebuilding the stub. TPM2 device detection now respects the $SYSTEMD_TPM2_DEVICE environment variable. systemd-vmspawn, the tool for starting virtual machines, now sets the product family to "systemd-vmspawn", which shows up in /sys/class/dmi/id/product_family.

## What systemd 263 brings

The first release candidate introduced the bigger changes of this cycle: initial support for programs written in Rust, a new experimental pseudo-terminal broker and a new systemd-manifest tool. The addition of Rust follows a wider trend in core Linux software, where memory-safe languages are being adopted for new code.

systemd 263 will be released once the release candidate phase is over. Distributions will then pick it up on their own schedules, with rolling releases such as Arch Linux and Fedora's development branch usually first. Downloads and the full changelog are on the project's GitHub page.

Source: [Phoronix](https://www.phoronix.com/news/systemd-263-rc2), 4 December 2026
