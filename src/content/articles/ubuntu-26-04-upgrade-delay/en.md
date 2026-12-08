---
title: "Ubuntu delays 24.04 to 26.04 upgrades until September"
description: "Canonical wants backports to fix regressions in rust-coreutils first."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-08-31 18:15
---

Canonical has delayed direct upgrades from Ubuntu 24.04 LTS to Ubuntu 26.04 LTS. Users of the previous long-term release would not be offered the upgrade when Ubuntu 26.04.1 arrived, as is usual, but only from early September. OMG! Ubuntu reported the delay on 31 August 2026.

## Why the delay

Canonical's Oliver Reiche explained the decision in the Ubuntu 26.04.1 LTS announcement on the ubuntu-announce mailing list. The extra time is needed to land backports that "address regressions in a recent version of rust-coreutils." Ubuntu 26.04 is the first LTS release that replaces the classic GNU coreutils, the basic command-line tools such as ls, cp and cat, with a rewrite in Rust. Bugs in those tools can break scripts and the upgrade process itself.

More generally, an upgrade from one LTS release to the next has to move thousands of interlinked packages across two years of changes. Fixes sometimes need to land in the old release, the new one or both. Because LTS releases are about stability, Canonical tests these upgrades more carefully to catch rare edge cases.

## Who is affected

Users of Ubuntu 25.10 have been able to upgrade to 26.04 since April. The delay only affects people on 24.04 LTS, who normally get the upgrade offer with the first point release, in this case 26.04.1. Ubuntu 24.04 is supported for years to come, so there is no pressure to move right away.

## Upgrading anyway

Those who want to upgrade early can do so with the development flag:

`sudo do-release-upgrade -d`

OMG! Ubuntu warns that this route is not officially supported yet and carries risks. A backup before any release upgrade is a good idea in any case.

## What happened next

The article was later updated: upgrades from 24.04 LTS to 26.04 LTS went live on 29 September 2026, later than the early September date first given.

## Why it matters

Most Ubuntu desktop and server users stay on LTS releases and move only from one LTS to the next. A failed upgrade on a server can mean downtime, so a few weeks of delay are a reasonable price for fewer surprises. The episode also shows the practical cost of Ubuntu's move to Rust-based core tools, which are meant to improve memory safety but are still catching up on compatibility.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-2404-to-2604-upgrade-delay), 31 August 2026
