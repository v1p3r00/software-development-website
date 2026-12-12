---
title: "Linux 7.5 queues first device trees for Apple M5 MacBooks and M4 Pro and Max Macs"
description: "Apple Silicon device tree updates for Linux 7.5 add minimal support for M5 MacBook Air and Pro models and M4 Pro and M4 Max Macs. Graphics are still missing."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, apple, apple-silicon]
date: 2026-12-12 07:08
image: /articles/linux-7-5-apple-m4-m5-support/share.jpg
---

The next version of the Linux kernel will be able to boot, at least to a text console, on Apple's newest M5 laptops. Apple Silicon device tree (DT) updates were sent to the kernel's SoC tree on Thursday, 10 December, ahead of the Linux 7.5 merge window, Phoronix reported. The pull request adds initial device trees for M4 Pro and M4 Max machines and for the base M5 MacBook Air and MacBook Pro models. The merge window is expected to open around the holidays.

Device trees are the data files that tell the kernel which hardware a machine has and where to find it. On Arm systems such as Apple Silicon Macs, a correct device tree is a basic requirement before any driver work can be useful.

## Which Macs are covered

The M4 Pro and M4 Max additions follow the initial M4 device trees that landed in Linux 7.4. With Linux 7.5, the following machines get device trees:

- MacBook Pro 14-inch and 16-inch with M4 Pro and M4 Max (2024)
- Mac mini with M4 Pro (2024)
- Mac Studio with M4 Max (2025)
- MacBook Pro 14-inch with M5 (2026), identified as apple,j704
- MacBook Air 13-inch with M5 (2026), apple,j813
- MacBook Air 15-inch with M5 (2026), apple,j815

## What works and what does not

Support is minimal. The M5 device trees describe only the CPU cores, interrupt controller, watchdog, serial port, pin controllers, I2C and framebuffer. According to the pull request summarized by Phoronix, the M5 MacBook Pro (j704) was boot-tested with macOS 26.6 iBoot firmware and the latest version of m1n1, the bootloader used by the Linux on Apple Silicon community. The kernel can boot to a console, but there is no accelerated graphics, and most of the laptops' hardware is not usable yet.

That matches what the developers said when the M5 work was first queued. In November, Phoronix reported that Yureka Lilian had written the M5 device trees and Sven Peter had queued them into the apple-soc/dt-7.5 branch. "This series covers only a minimal amount of hardware, which is useful as a basis for future developments," Lilian wrote in the patch series. Phoronix noted at the time that GPU support for newer M-series chips remains the largest obstacle.

## Other Apple changes in the same pull

The Apple DT pull for Linux 7.5 also improves older chips:

- M3: NVMe, PCIe and CPU frequency scaling nodes and bindings, plus SMC, SPMI and PMIC nodes for the base M3. The SMC support is enough for hardware sensors and reboot.
- A18 Pro, the iPhone-class chip used in the MacBook Neo: pin control and I2C nodes.
- M1 and M2: USB4 and Thunderbolt reset controller nodes.
- Various fixes.

## A steady pace of upstreaming

The new trees continue a pattern of one or two Apple chip generations gaining basic upstream support per kernel release. M3 support came in Linux 7.2 and M4 plus the A18 Pro arrived in Linux 7.4. Upstream support matters because it means distributions can eventually run on these Macs without a separate downstream kernel. For now, though, M4 and M5 owners who want a daily-use Linux desktop will still have to wait. Without GPU acceleration and with most laptop hardware still unsupported, a console boot is mainly useful for developers.

## What comes next

Linux 7.5 should enter its merge window around the holidays, and under the usual kernel cycle a stable release follows roughly two months after that. Everything beyond the basics on the M5 machines, from input devices and storage to the GPU, still has to be written and upstreamed in later kernels.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Apple-DT-M4-M5), [Phoronix (M5 series)](https://phoronix.com/news/Apple-M5-For-Linux-7.5), [BornCity](https://borncity.com/news/apple-m5-linux-7-5-soll-erste-grundlegende-chip-unterstuetzung-erhalten/)
