---
title: "Waydroid installs with apt on Ubuntu 26.10 and later"
description: "Running Android apps on Ubuntu now takes one package. Waydroid also has a windowed mode."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, apps]
date: 2026-11-13 00:45
---

Running Android apps on Ubuntu has become much easier: Waydroid, which runs a full Android system in a container, is now in Ubuntu's official archive and installs with a single command. Joey Sneddon tested it for OMG! Ubuntu on 12 November 2026.

## What Waydroid is

Waydroid is an open-source project that runs a containerised version of Android, based on LineageOS, instead of a full virtual machine. Android apps run next to normal Linux apps and can use the computer's hardware directly, which makes them faster than in an emulator. Until now, installing it on Ubuntu meant adding a third-party repository. Waydroid was packaged in Debian earlier in 2026, and from there it reached Ubuntu.

## How to install it

On Ubuntu 26.10 and later, including the 27.04 development version, the command `sudo apt install waydroid` installs version 1.63. After launching it from the app grid, a first-run wizard asks which Android image to use. To get Google Play, users pick the image with Google Apps and sign in with a Google account. Waydroid's documentation explains the extra Play Protect registration step. Apps can also be installed as APK files through ADB or from an alternative store such as F-Droid. Expect about 1.1 GB for the image and around 4 GB in total with a few games.

Display scaling and multi-window mode can be changed from the command line with `waydroid prop set` and take effect after restarting the Waydroid session.

## What works and what does not

Waydroid only works in a Wayland session. GPU acceleration works out of the box on Intel and AMD graphics, while NVIDIA users have to fall back to software rendering. In the test on a laptop with a Ryzen 5 2500U, games ran well with sound, although a racing game showed occasional tearing and dropped frames. Clipboard sharing works in both directions, and Android notifications appear in GNOME.

There are rough edges. A Bluetooth gamepad did not pass through to Android in the test, and touch-oriented apps feel clumsy with a mouse. Closing an app does not stop Waydroid, so users need to stop it manually from its icon to free memory.

## Why it matters

Some services only exist as mobile apps. Having Android apps a simple install away removes one more reason for Linux desktop users to reach for their phone or another operating system.

Also reported by [Waydroid](https://waydro.id/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/android-apps-on-ubuntu-waydroid), 12 November 2026
