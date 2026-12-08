---
title: "Ubuntu 26.04 gets a virtualization stack with newer QEMU and libvirt"
description: "Canonical will refresh it every six months for two years."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, devops]
date: 2026-07-28 21:15
---

Canonical has extended its hardware enablement (HWE) programme to virtualization software. Users of Ubuntu 26.04 LTS can now opt in to newer versions of QEMU, libvirt and related firmware on top of their existing long-term support installation, OMG! Ubuntu reported on 28 July 2026. The updates will arrive every six months for two years and come from Ubuntu's own archive, without third-party repositories.

## What HWE means

An LTS release of Ubuntu is supported for years, and its core packages are kept stable. That is good for servers, but it means new hardware and new features can be out of reach. Ubuntu's existing HWE programme solves this for the Linux kernel and graphics drivers: every six months, LTS users can move to the kernel of the newest interim release. For example, the kernel and GPU driver set from Ubuntu 26.10 is planned for the 26.04.2 HWE update in early 2027.

The new virtualization HWE stack applies the same idea to the software that runs virtual machines.

## The packages

The stack consists of four packages:

- qemu-hwe, the emulator and virtual machine monitor.
- libvirt-hwe, the management layer used by tools such as virt-manager.
- edk2-hwe, which includes the OVMF UEFI firmware for virtual machines.
- seabios-hwe, the legacy BIOS firmware.

None of them are installed by default. Users have to switch to them on purpose.

## Why now

The main target is confidential computing, where virtual machines run in encrypted memory that even the host cannot read. Ubuntu 26.04 already supports AMD SEV-SNP and Intel TDX, two technologies for this. But according to Canonical, "confidential computing features rarely arrive on all of the relevant components at once." A new feature may need changes in the kernel, QEMU, libvirt and the firmware together. With HWE, all of these can move forward in step.

Ijlal Loutfi of Canonical described the goal as giving users "the operational confidence of an LTS release, with a path to newer virtualization capabilities when they need them."

## How to switch

1. Install the helper: `sudo apt install ubuntu-helper-virt-hwe`.
2. Check the current state with `ubuntu_virt_helper`, which reports base, hwe or none.
3. Switch with `sudo ubuntu_virt_helper switch`.
4. Install the kernel HWE stack: `sudo apt install linux-generic-hwe-26.04`.
5. Reboot.

The change does not affect users of VirtualBox or VMware Workstation, which bring their own virtualization software. It is aimed at servers and desktops that use KVM with QEMU and libvirt.

Also reported by [Canonical](https://ubuntu.com/blog/ubuntu-virtualization-hwe-stack-confidential-computing).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-26-04-virtualization-hwe-stack), 28 July 2026
