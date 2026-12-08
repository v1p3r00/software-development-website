---
title: "Resources 1.10 can monitor AMD NPU usage on Linux"
description: "Ryzen AI load now sits next to CPU and GPU stats."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, amd]
date: 2026-02-01 18:15
---

Resources, the open source system monitor that will be Ubuntu's default from version 26.04, can now show the activity of the neural processing units in AMD Ryzen chips. OMG! Ubuntu reported on 1 February 2026 that Resources 1.10 adds real-time NPU monitoring along with changes to memory reporting, app detection and accessibility.

## NPU monitoring

Many recent AMD Ryzen laptop processors include an NPU, a separate unit for running AI workloads efficiently. Until now Linux users had few ways to see whether it was being used. Resources 1.10 reads the NPU's statistics through AMD's XDNA driver and shows them in real time, like the graphs it already offers for the processor, memory and graphics card. This needs Linux kernel 6.14 or newer and updated AMD NPU firmware.

## Memory and app detection

Memory use per process is now based on VmRSS, the resident set size. The numbers will look higher than in earlier versions, but OMG! Ubuntu notes that they are more accurate. Resources now also recognises AppImage applications through appimaged, apps managed by the Portable tool and LXC bridge network interfaces. The search field accepts a vertical bar to match several process names at once.

## Accessibility and performance

Column names are now read out to screen readers, and keyboard navigation in the Apps and Processes views has improved. The companion process that collects data uses less CPU, and debug logs can be turned on for troubleshooting.

## Getting it

Resources is written in Rust with GTK4 and libadwaita and is developed on GitHub under the account nokyan. It will come preinstalled in Ubuntu 26.04 LTS, where it replaces GNOME System Monitor. Users of earlier Ubuntu versions and other distributions can install the update from Flathub.

Also reported by: [Resources 1.10 release notes](https://github.com/nokyan/resources/releases/tag/v1.10.0)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/resources-amd-npu-monitoring-linux), 1 February 2026
