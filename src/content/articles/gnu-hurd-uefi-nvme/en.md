---
title: "GNU Hurd now boots through UEFI and gains early support for NVMe drives"
description: "The Q4 2026 status report of the GNU Hurd lists UEFI boot, first NVMe support, a framebuffer and a fix that made one machine's downloads 100 times faster."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source]
date: 2027-01-01 07:25
image: /articles/gnu-hurd-uefi-nvme/share.jpg
---

The GNU Hurd, the GNU project's own operating system kernel, can now boot through UEFI and has early support for NVMe solid state drives. The news comes from the project's status report for the fourth quarter of 2026, which Phoronix covered on December 30, 2026.

Both features have been standard on PCs for years. Phoronix notes that Linux gained UEFI support for 64-bit PCs in version 2.6.25 in 2008 and its own NVMe driver in version 3.3 in 2012.

## Booting on newer PCs

UEFI is the firmware that starts a modern computer and replaced the older BIOS. Mike Kelly's patches for it have been merged, and Kelly has also started the Hurd this way on real hardware. Initial framebuffer support, which puts a picture on the screen, came from the same developer.

The project keeps expectations low. Its report says the code "should work in qemu, but if you are really lucky, then it might work in real hardware." Another Hurd developer is already booting a physical machine with UEFI and an NVMe drive.

## NVMe through NetBSD code

NVMe is the protocol that fast solid state drives use over PCI Express. Gianluca Cannata added support for it via rump, and Kelly worked on this area as well. Rump is a technique that lets drivers from NetBSD run as ordinary programs outside that system's kernel.

It fits the Hurd's design. The Hurd runs on top of the small GNU Mach microkernel, and services such as file systems and networking are separate programs. Reusing existing drivers saves the small team from writing its own. The NVMe work is still in progress.

## One wrong number slowed the network

The most striking figure in the report concerns networking. Michael Beecher found an off-by-one error in rumpnet, the component that runs the network drivers. On a computer with an Intel 82579LM network chip, HTTPS downloads had run as slowly as 12 kB per second. After the fix they reached 1.2 MB per second.

With a faster server the same machine reached 9 MB per second, and 30 MB per second with four downloads in parallel. A different version of the fix is already in Debian GNU/Hurd, and the project asks other Hurd distributions to adopt it. Support for more Atheros and Realtek Ethernet chips was added too.

## Sound and ARM

- **Sound:** one user played audio on a ThinkPad T400 running the Guix version of the Hurd. Sound support has existed for a while but is poorly integrated and covers few devices.
- **ARM:** Luís Vitório Cargnini sent a patch that lets GNU Mach boot on real 64-bit ARM hardware. Phoronix names the Raspberry Pi 5. The patch is a request for comments and has not been merged.

## What it means for you

The Hurd remains a system for developers and curious users. Development began in 1990, and Linux took over its intended role in the GNU system soon afterwards. Hardware support is still poor overall, according to Phoronix.

The easiest way to try it is a ready-made QEMU image, which the project links from its site. A virtual machine avoids the driver gaps and keeps your data safe. Do not install it on a computer that you need for work.

Source: [GNU Hurd](https://www.gnu.org/software/hurd/news/2026-q4.html), [Phoronix](https://www.phoronix.com/news/GNU-Hurd-NVMe-SSD-UEFI)
