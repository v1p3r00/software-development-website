---
title: "JetBrains IDEs use GPU rendering by default on Wayland"
description: "Version 2026.3 turns on Vulkan rendering for IntelliJ IDEA, PyCharm and the other IDEs when they run natively on Wayland."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, dev, desktop]
date: 2026-11-30 06:45
---

JetBrains has switched on GPU-accelerated rendering by default for its IDEs, including IntelliJ IDEA and PyCharm, when they run natively on Wayland. The change arrives with version 2026.3 and uses the Vulkan graphics API. Joey Sneddon reported on it for OMG! Ubuntu on 30 November 2026.

## What changes

Since the first native Wayland preview builds in 2024, JetBrains IDEs on Wayland have drawn their interface on the CPU. With 2026.3 they use Vulkan instead, if the graphics card and drivers support it. According to JetBrains, this should reduce lag when scrolling, typing and resizing windows, especially with fractional scaling, and may also lower power use.

OMG! Ubuntu gives no benchmark figures, and notes that the gains will depend on the GPU, the driver, the desktop and the workload. The change does not affect IDEs running on X11 or through XWayland.

## Why it matters on Ubuntu

Ubuntu uses Wayland by default, and from version 26.04 the GNOME desktop no longer includes an X11 session at all. That makes good native Wayland support more important for developers on Ubuntu. Users with Vulkan-capable hardware will get the new rendering automatically after updating.

## Known issues

Native Wayland builds still have problems with colour emoji and with blurry fonts on scaled displays, and JetBrains says fixes are on the way. Some systems may see high GPU load, which JetBrains covers in a support article. Remote Development does not support Vulkan yet, and JetBrains plans to add it in an upcoming bug fix update.

## How to switch it off

Anyone who runs into problems can turn Vulkan off. In the IDE, open Help, then Edit Custom VM Options, add the line `-Dsun.java2d.vulkan=false` and restart. The IDE will still run natively on Wayland, but it will go back to software rendering, which may bring back the lag the change was meant to fix.

## Background

JetBrains IDEs are built on Java, and their graphics stack has long been tied to X11 on Linux. The move to native Wayland, and now to Vulkan rendering, is part of a multi-year effort to modernise how they run on Linux desktops. On Ubuntu, the IDEs can be installed from the Snap Store, and the version can be checked under Help, then About.

Also reported by [JetBrains](https://blog.jetbrains.com/platform/2026/11/vulkan-rendering-is-now-the-default-on-linux-wayland/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/jetbrains-gpu-rendering-on-wayland), 30 November 2026
