---
title: "Ubuntu 26.10 reaches feature freeze"
description: "The freeze began on 20 August, and the stable release is due in October."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-08-25 04:15
---

Ubuntu 26.10, codenamed Stonking Stingray, has reached feature freeze. From this point, developers focus on fixing bugs instead of adding new features ahead of the October release. OMG! Ubuntu reported the milestone on 25 August 2026.

## What feature freeze means

The freeze took effect on 20 August 2026, although the formal announcement came later than usual. After it, major package updates and new features need a Feature Freeze Exception (FFE) from the release team. Changes already uploaded to the proposed queue before the deadline will still make it, and uploads that only fix bugs do not need an exception.

Paride Legovini, an engineer at Canonical, summed up the new phase in a post to the Ubuntu developer mailing list on 24 August: "Ideally, you should all now be focusing on bug fixing rather than getting new features into the release."

## What is in 26.10

The release will ship GNOME 51 and more of the Rust-based tools that Ubuntu has been adopting, including the Rust rewrite of the core command-line utilities. The App Center gains GPU driver management. A new check in Settings shows whether the computer is Ubuntu Certified hardware.

Under the hood, dbus-daemon is retired as the default message bus and replaced by dbus-broker, a faster implementation. A system package for hardware control is being turned into a snap.

## Kernel

Canonical had planned to ship Linux 7.2, but that kernel arrived early. Ubuntu 26.10 may now use Linux 7.3 instead, even if 7.3 is still a release candidate in October.

## What comes next

Visual changes such as new wallpapers and work on the Yaru theme are due before the user interface freeze on 10 September, with exceptions possible. The beta is planned for 24 September 2026 and the final release for 15 October 2026.

## Why it matters

Interim releases like 26.10 are supported for nine months and serve as a testing ground for the next LTS, Ubuntu 28.04. Changes such as dbus-broker and more Rust components will likely end up in that LTS, so 26.10 shows where Ubuntu is heading. For users, the freeze means the feature list is now mostly settled, and the remaining weeks are about stability.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-2610-hits-feature-freeze), 25 August 2026
