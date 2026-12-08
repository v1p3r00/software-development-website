---
title: "Ubuntu Livepatch comes to Arm64"
description: "Ubuntu 26.04 LTS and Ubuntu Core 26 on Arm64 can now get kernel security fixes without a reboot."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, kernel, distros]
date: 2026-06-25 01:15
---

Canonical has brought Livepatch, its service for applying kernel security fixes without a reboot, to Arm64 for the first time. OMG! Ubuntu reported on 24 June 2026 that the service now works on Ubuntu 26.04 LTS and Ubuntu Core 26 running on Arm64 hardware.

## What Livepatch does

Livepatch patches the running Linux kernel in memory. When a serious kernel vulnerability is fixed, systems with Livepatch enabled receive the fix straight away, without waiting for a maintenance window to restart. Until now this was limited to x86 machines. Canonical is aiming the Arm64 version at Arm-based servers, cloud instances and always-on hardware.

Canonical's Rajan Patel said in the announcement: "This enhancement will strengthen the security of systems that aren't security maintained daily or weekly." Edge devices and appliances that are rarely touched by an administrator are an obvious fit.

## Supported kernels

Livepatch supports a set list of kernel variants. On arm64 these are aws, azure, fips, gcp, generic, gke, ibm, lowlatency and oracle. The list covers the main public clouds and the generic Ubuntu kernel.

There is one notable gap. Ubuntu 26.04 LTS for the Raspberry Pi is not supported, because its `linux-raspi` kernel is not on Livepatch's list. Owners of the most popular Arm board on Ubuntu will still need to reboot to pick up kernel fixes.

## How to get it

Livepatch needs an Ubuntu Pro account. Ubuntu Pro is free for personal use on up to five machines, and businesses pay for larger deployments. On Ubuntu 26.04 LTS the service can be switched on in the Security Center app on the desktop, or from the command line on servers, headless systems and cloud instances.

## What it does not replace

Livepatch only covers the kernel. Other software, such as OpenSSL, still has to be updated with `apt upgrade` as usual, and services using an updated library still need a restart. Canonical also recommends rebooting systems from time to time, because not every kernel change can be applied live and patches build up over time.

Canonical has more details in its [announcement](https://ubuntu.com/blog/canonical-announces-live-kernel-patching-for-arm64) and on the [Livepatch page](https://ubuntu.com/security/livepatch).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/ubuntu-livepatch-arm64), 25 June 2026
