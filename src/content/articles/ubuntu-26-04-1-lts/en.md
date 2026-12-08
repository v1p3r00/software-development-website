---
title: "Ubuntu 26.04.1 LTS is out"
description: "The first point release refreshes the installer with fixes, including one for the disk encryption PIN."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-08-28 02:45
---

Canonical has released Ubuntu 26.04.1 LTS, the first point release of the long-term support version that came out in April. It brings no new features, but rolls up four months of bug fixes, security patches and package updates into fresh installation images. OMG! Ubuntu reported the release on 28 August 2026.

## What a point release is

Ubuntu 26.04 LTS was released on 23 April 2026 with Linux 7.0. Point releases such as 26.04.1 do not change the version. They are new ISO images that already include the updates published since launch, so a fresh install needs fewer downloads afterwards. People already on 26.04 do not need to reinstall. After normal updates, the About page in Settings shows the new version.

There is no new hardware enablement stack this time. Ubuntu 26.04.2, due next year, will bring the newer kernel and graphics drivers from Ubuntu 26.10.

## Notable fix

One change concerns disk encryption backed by the TPM security chip. Users can now turn off the mandatory PIN on hardware where the firmware cannot be verified. Ubuntu's documentation warns that doing so reduces protection against firmware tampering, so it is a trade-off between convenience and security.

## Images and flavours

The release includes updated images for desktop, server and cloud, for Raspberry Pi, Arm64 and RISC-V hardware, and for all official flavours such as Kubuntu and Xubuntu that shipped with the April release. Images are available from releases.ubuntu.com and the cdimage server.

## Upgrades from 24.04

Traditionally, the first point release is when Ubuntu starts offering upgrades from the previous LTS. This time, direct upgrades from 24.04 LTS to 26.04 were delayed. Canonical's Oliver Reiche said the extra time was needed "to address regressions in a recent version of rust-coreutils," the Rust rewrite of the basic command-line tools that 26.04 uses. Upgrades were expected in early September, with a prompt in the graphical updater when ready.

Ubuntu 24.04 LTS users do not have to hurry. That release gets standard updates until 2029, and five more years of critical fixes are available through Ubuntu Pro.

## Why it matters

Many companies and careful users wait for the first point release before moving to a new LTS, because it collects the fixes found after launch. Ubuntu 26.04.1 marks that point for the 2026 LTS, even if the upgrade path from 24.04 needed a little more time.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-26041-lts-point-release-download), 28 August 2026
