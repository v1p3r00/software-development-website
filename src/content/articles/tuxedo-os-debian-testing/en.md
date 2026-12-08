---
title: "TUXEDO OS moves from Ubuntu to Debian Testing"
description: "The laptop maker's distribution, launched in 2022, drops its Ubuntu LTS base."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, laptops]
date: 2026-07-08 02:15
---

TUXEDO Computers is moving its Linux distribution, TUXEDO OS, from Ubuntu to Debian Testing. The German laptop maker announced the change on 7 July 2026, and OMG! Ubuntu reported it the same day. The new base will be permanent, which turns TUXEDO OS into a distribution that updates continuously instead of following Ubuntu's long-term releases.

## Why TUXEDO is leaving Ubuntu

TUXEDO OS launched in 2022 on top of an Ubuntu LTS release, with KDE Plasma and the company's own drivers and tools for its hardware. To offer newer desktop software, TUXEDO used a "hybrid" approach and backported packages such as the Qt framework onto the older Ubuntu base. According to the announcement, that has become harder to maintain and can break software from Ubuntu's own repositories. TUXEDO OS still ships Plasma 6.5, while Plasma 6.7 is already out.

The company also named concerns about Canonical's direction:

- Snap packages: "It is becoming increasingly difficult to keep the Snap packaging system out of the operating system," TUXEDO wrote. Canonical is pushing Snaps while DEB packages move into the background.
- Artificial intelligence: TUXEDO called Canonical's AI roadmap, presented at the Ubuntu Summit, insufficiently transparent.
- Security updates: the company believes fixes reach users more slowly than necessary.
- Governance: Debian is run by its community rather than by a single company.

"By moving to Debian, TUXEDO OS gains substantially more independence while reducing the effort," the announcement says. TUXEDO links the move to a focus on digital sovereignty for its customers.

## What changes for users

Because Ubuntu is itself based on Debian, daily use should feel familiar. Software is still installed with apt, either through KDE Discover or the command line, and DEB packages keep working.

There are visible changes too. Btrfs replaces ext4 as the default file system, and Snapper, a tool developed by SUSE, takes automatic snapshots around package updates so a broken update can be rolled back.

Existing installations cannot be converted. TUXEDO says there is no safe way to switch an Ubuntu system to Debian, so "a clean installation will therefore be required." Users who prefer to stay on Ubuntu will get a migration path to Kubuntu 26.04.

## What comes next

A beta of the Debian-based TUXEDO OS is planned "in the coming weeks." A migration guide will be published well before the final release, for which there is no date yet. TUXEDO promised more details on its kernel strategy, gaming support, a redesigned theme and the preinstalled software in later blog posts.

## Why it matters

TUXEDO is one of the few PC makers that ships its own Linux distribution. Its move adds to criticism of Canonical's Snap strategy from parts of the Linux community, and it shows how hard it is to keep a fast-moving KDE desktop on top of a slow-moving LTS base.

Also reported by [TUXEDO Computers](https://www.tuxedocomputers.com/en/A-new-foundation-for-TUXEDO-OS-Switching-to-Debian.tuxedo).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/slug-tuxedo-os-debian-rebase), 8 July 2026
