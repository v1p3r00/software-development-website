---
title: "LightDM gets its first release in four years"
description: "Version 1.33.0 from new maintainers adds Qt 6 support while keeping Qt 5 working."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-08-12 19:45
---

LightDM, one of the most widely used login screens on Linux, has its first new release in four years. Version 1.33.0 arrived in August 2026 under new maintainers, and OMG! Ubuntu reported it on 12 August. The project is now run by the community rather than Canonical.

## Back from a long pause

LightDM is a display manager, the program that shows the graphical login screen and starts the desktop session. It was created at Canonical and served as Ubuntu's login manager in the Unity era before Ubuntu moved to GDM. Many other systems kept using it. Linux Mint has relied on it since 2017 together with its own slick-greeter, and it is also used by several Fedora spins and various Ubuntu flavours.

The last release came out in 2022. Robert Ancell, the original maintainer, had described the project as "essentially unmaintained". Patches piled up, and distributions had to carry their own fixes.

## New maintainers, new rules

LightDM is now maintained by Joshua Peisach and Neal Gompa, the latter a long-time contributor to Fedora. With the change, the project has become community-maintained, and contributors no longer have to sign Canonical's Contributor License Agreement. That requirement had discouraged some outside developers from sending patches.

## What 1.33.0 brings

OMG! Ubuntu calls 1.33.0 a "catch up" release. Its main new feature is support for Qt 6, which matters for desktops and greeters built on the current version of the Qt toolkit, such as KDE-based setups. Qt 5 support remains. The rest of the release clears a backlog of bug fixes that had built up over the years. The maintainers do not expect breaking changes, so distributions should be able to update without reworking their configuration.

## Why it matters

A login manager is a small but critical piece of a desktop system. An unmaintained one becomes a risk as libraries move on and security issues appear. With active maintainers and Qt 6 support, LightDM can stay a practical choice for distributions such as Linux Mint, which do not want to switch to GDM or SDDM. Packages are already appearing in distributions, and Arch Linux has added the new Qt 6 library.

Also reported by [Ubuntu Discourse](https://discourse.ubuntu.com/t/lightdm-1-33-0-released/85962).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/lightdm-new-release-new-maintainers), 12 August 2026
