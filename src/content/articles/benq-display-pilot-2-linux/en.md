---
title: "BenQ Display Pilot 2 monitor software has a Linux version"
description: "The tool was already available for Windows and macOS."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gaming monitor showing a test pattern"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-news, hardware, monitors]
date: 2026-03-22 04:45
---

BenQ's Display Pilot 2, the companion software for the company's programming monitors, has a Linux version. OMG! Ubuntu highlighted it on 22 March 2026. BenQ released the Linux build at the end of 2025, and the current version, 1.1.0, is only the second release since December 2025.

## What it does

Display Pilot 2 lets owners control monitor features from the desktop instead of the on screen menu. On Linux, users can assign the monitor's dedicated coding and browser shortcut buttons to actions of their choice. They can also adjust MoonHalo, the rear bias lighting on the back of these monitors, including brightness, colour temperature and lighting modes.

## Which monitors are supported

The Linux version works "exclusively" with BenQ's RD series of monitors for programmers:

- RD240Q (24 inch)
- RD280U, RD280UA and RD280UG (28 inch)
- RD320U and RD320UA (32 inch)

The Windows and macOS versions of Display Pilot 2 support other BenQ monitor ranges as well.

## Distribution support and Wayland

BenQ ships the Linux version as an AppImage from its download page, so it does not depend on a particular package format. Officially, the company supports "Ubuntu 24.04.2 LTS with GNOME 46 under X11."

Most modern desktops now default to Wayland. According to OMG! Ubuntu, the app can still be used there by forcing it to run through X11 compatibility, with the -platform xcb option or the QT_QPA_PLATFORM=xcb environment variable, although some users have reported problems.

## A rare move by a monitor maker

Monitor makers seldom ship desktop control software for Linux, so most Linux users are left with the on screen menu or third party tools such as ddcutil. OMG! Ubuntu's Joey Sneddon, who did not test the software for lack of a compatible monitor, noted that the Linux version "exists because BenQ decided to build it."

## Why it matters

BenQ markets the RD series to developers, and many developers use Linux, so a Linux version is a logical fit. The narrow monitor support and X11 requirement show it is still an early effort. OMG! Ubuntu encouraged users to send BenQ feedback, because user demand makes future versions more likely.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/benq-display-pilot-2-linux), 22 March 2026
