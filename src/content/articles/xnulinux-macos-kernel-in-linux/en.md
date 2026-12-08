---
title: "XNULinux runs the macOS desktop on Linux without a virtual machine"
description: "The experimental project loads Apple's XNU kernel as a module inside the Linux kernel. It is not easy to try yet."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering, linux]
date: 2026-11-26 05:15
---

A new open-source project called XNULinux loads Apple's XNU kernel as a module inside the Linux kernel, so the macOS desktop can run natively on Linux. Joey Sneddon covered the "highly experimental" project for OMG! Ubuntu on 26 November 2026, after it was spotted by OS X Daily.

## How it works

The project is published on GitHub by Heyang Zhou. It builds Apple's open XNU kernel source as a Linux kernel module, xnu.ko, and loads it into an unmodified ARM64 Linux kernel. A second module, fki.ko, connects the two and gives the macOS side memory, CPU time and network access. According to the article, this is not a compatibility layer like Wine and does not use virtualisation or a hypervisor. macOS processes run next to Linux processes on the same CPU.

## What works

Finder and Safari run, and networking works. GPU support is not finished, so graphics are drawn by the CPU. From the macOS side, users can connect to the Linux host over SSH, but the two systems are not integrated in any other way. Apps from one side do not appear on the other.

## What it needs

XNULinux only works on ARM64 hardware and not on Intel or AMD PCs. It was tested on an NVIDIA DGX Spark, which ships with an operating system based on Ubuntu 24.04 LTS. It needs at least 16 GB of RAM and a Linux kernel that uses 4 KB memory pages. Users also need their own macOS 27 installation and access to a Mac with Xcode. There is no installer or simple script, so it is not something people can download and run today.

## Caveats

To get macOS running, the project patches or relaxes some of its security features, which the developer calls a "stopgap." Apple's licence terms only allow macOS on Apple hardware, which limits legal use on other machines. Sneddon doubts the project will become a practical tool, but suggests it could breathe new life into the hackintosh scene, which has been fading since Apple moved its Macs to its own ARM chips. As a technical experiment, it shows how much of macOS depends on XNU and how little on the hardware it normally runs on.

Also reported by [XNULinux on GitHub](https://github.com/AFK-surf/xnulinux/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/xnulinux-runs-mac-desktop-on-linux-natively), 26 November 2026
