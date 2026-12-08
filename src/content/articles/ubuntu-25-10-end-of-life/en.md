---
title: "Ubuntu 25.10 stops getting security updates on 9 July"
description: "Users can upgrade directly to Ubuntu 26.04 LTS."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-07-05 21:15
---

Ubuntu 25.10 "Questing Quokka" reaches the end of its support on 9 July 2026. After that date Canonical stops publishing security and bug-fix updates for it, OMG! Ubuntu reminded readers on 5 July. Anyone still running it should upgrade to Ubuntu 26.04 LTS "Resolute Raccoon."

## Why the support is so short

Ubuntu has two kinds of releases. Long-term support (LTS) versions come out every two years in April and get five years of standard updates on the desktop, plus five more through the Ubuntu Pro subscription. Interim releases such as 25.10 come out in between, in April and October, and are supported for only about nine months. They serve as a testing ground for new features that later land in the next LTS.

Ubuntu 25.10 was released in October 2025. Its successor in the interim line, Ubuntu 26.10, is due in October 2026.

## What end of life means in practice

"Nothing dramatic happens when a release goes end of life. Your install keeps working," OMG! Ubuntu wrote. What stops is the flow of updates through apt. That has several consequences:

- No more security fixes for the kernel, system libraries or apps from the Ubuntu archive. New vulnerabilities stay open.
- Third-party vendors, PPAs and external APT repositories often drop support for releases that have reached end of life.
- Canonical eventually moves the release's package repository to its archive server, which breaks normal apt commands until the sources are changed.
- Snap apps such as Firefox keep updating for a while, but snapd, the engine that runs them, is itself updated through apt. Newer snap versions may eventually stop working on the old base.

## How to upgrade

According to OMG! Ubuntu, users of 25.10 can upgrade directly to Ubuntu 26.04 LTS. The upgrade has been offered since May 2026. On the desktop it is normally started from the Software Updater, which shows a notice when a new release is available. On a server or from the terminal, the standard tool is do-release-upgrade.

Before upgrading, it is sensible to back up personal files, install all pending updates for 25.10 and disable third-party repositories, which the upgrade tool usually does automatically.

## Why it matters

Running an operating system without security updates is a real risk on any computer connected to the internet. Moving from an interim release to an LTS also has a practical benefit: 26.04 will receive updates until 2031, so users who prefer stability over the newest features will not have to upgrade again for years.

Also reported by [OMG! Ubuntu: Ubuntu 26.04 LTS upgrade now available](https://www.omgubuntu.co.uk/2026/05/ubuntu-2604-lts-upgrade-now-available).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-2510-eol-july-9-2026), 5 July 2026
