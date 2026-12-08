---
title: "Ubuntu Core 26 shrinks over-the-air updates by up to 90 percent"
description: "Delta snaps cut a base update from 16 MB to 1.5 MB, and Arm64 Livepatch is enabled."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros, devops]
date: 2026-05-20 23:15
---

Canonical has released Ubuntu Core 26, the new long-term support version of its immutable, snap-based operating system for embedded devices. OMG! Ubuntu reported on the release on 20 May 2026. The headline change is much smaller over-the-air updates, with downloads cut by up to 90 percent for most snaps.

## What Ubuntu Core is

Ubuntu Core is a minimal version of Ubuntu built entirely from snaps, Canonical's self-contained package format. The system is immutable: the core files cannot be changed during normal operation, and updates are applied as complete, verifiable packages that can be rolled back if something fails. It is aimed at IoT devices, robots, industrial gateways and edge computing, where machines often run unattended for years. A desktop variant is in development but still a work in progress.

## Smaller updates

The biggest improvement comes from a new snap-delta format. Instead of downloading a full package, devices fetch only the differences from the version they already have. For the core base snap, an update drops from 16 MB to 1.5 MB. For devices on mobile or satellite connections, where data is expensive, that can make a real difference in cost and update time.

Base snaps are now built with a new system based on Chisel, which traces every file back to the package "slice" it came from. That makes it easier to see exactly what is in an image, and it shrinks the base image by 7 percent.

## Faster installs and live patching

The installer is now based on the initramfs and skips redundant reboots during provisioning, so devices are set up faster on the factory line. Livepatch, Canonical's live kernel patching service, now works on Arm64 devices. It applies critical and high-severity kernel security fixes without a reboot, which matters for equipment that cannot easily be taken offline.

## Displays, security and compliance

Ubuntu Frame, the display server for kiosk and embedded screens, can now show several apps on one screen with configurable layouts. A new `gpu-2604` interface provides GPU acceleration.

Other additions include Snapcraft components, native integration of OP-TEE, a trusted execution environment for Arm processors, and TPM-sealed keys stored in the LUKS2 header for disk encryption. Logs and metrics can be streamed to Grafana, Loki and Prometheus.

Canonical also positions Ubuntu Core 26 for compliance with the EU Cyber Resilience Act, which will require makers of connected products to handle vulnerabilities and provide security updates over a product's lifetime. Smaller updates, live patching and traceable images all support that.

Also reported by: [Canonical blog](https://canonical.com/blog/canonical-launches-ubuntu-core-26)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-core-26-release), 20 May 2026
