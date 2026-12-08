---
title: "Ubuntu 27.04 \"Tenacious T-Rex\" opens for development"
description: "The archive opened on 30 October. The beta is due on 1 April and the final release on 22 April 2027."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-10-30 23:15
---

Work on Ubuntu 27.04, codenamed "Tenacious T-Rex", has officially begun. The release's package archive opened on 30 October 2026, starting a development cycle of about six months that leads to a beta on 1 April and a final release on 22 April 2027. Joey Sneddon reported the start for OMG! Ubuntu on 30 October.

## The schedule

With the `tenacious` archive open, automatic syncing from Debian has started pulling in package updates made since Ubuntu 26.10. Over the coming months developers will add new versions, test them and settle the release.

Only two key dates have been published so far. The beta is due on 1 April 2027, which OMG! Ubuntu notes is "not a joke", and the final release is due on 22 April 2027. Intermediate milestones such as feature freeze and user interface freeze were not listed in the article. Schedules can slip, as Ubuntu 26.10's beta did by a week.

## What to expect

Ubuntu 27.04 is an interim release with nine months of support, and plans are still early. OMG! Ubuntu expects:

- **GNOME 52**, which it calls "almost certain" to ship
- **Linux 7.6 or later**, depending on the kernel and Ubuntu schedules
- **More Rust**, including ntpd-rs as the default time synchronisation tool
- **Ubuntu Core Desktop**, an immutable desktop built from snaps, on which engineers are "accelerating" work. It will be offered as a preview, not as the default download, because it won't be ready for everyday use
- **Installer work** on full-disk encryption backed by the TPM chip
- **Secure boot and packaging changes** to prepare for the hardware enablement (HWE) firmware initiative

## AI features

On AI, the picture is more cautious. The Myna voice dictation tool is already available as a technology preview on Ubuntu 26.04 LTS and 26.10. Its models are too large to ship by default, but an opt-in desktop feature could come in 27.04. An AI-based launcher that circulated recently is only a simulated mockup, not a real tool, according to OMG! Ubuntu.

## Why it matters

Interim releases are where Canonical tries out larger changes before the next long-term support version. Ubuntu 28.04 LTS is due in April 2028, so features such as Ubuntu Core Desktop, wider Rust use and TPM-backed encryption have two interim releases left to mature. For most users who stay on the LTS releases, 27.04 is a preview of what may arrive in 28.04. For people who like newer software, it will bring GNOME 52 and a new kernel in April.

The official start of development was announced on the ubuntu-devel mailing list.

Also reported by [ubuntu-devel mailing list](https://lists.ubuntu.com/archives/ubuntu-devel/2026-October/043674.html).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-2704-opens-for-development), 30 October 2026
