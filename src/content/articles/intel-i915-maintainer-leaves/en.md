---
title: "Intel's Linux display driver maintainer leaves after 12 years"
description: "Jani Nikula steps down as i915 maintainer and is leaving Intel."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, kernel]
date: 2026-12-05 02:15
---

Jani Nikula is stepping down as maintainer of Intel's i915 Linux graphics driver and of the display code shared by the i915 and Xe drivers, after more than 12 years in the role. Nikula is also leaving Intel, but will stay with the company for a few more months. Phoronix's Michael Larabel reported the news on 4 December 2026.

## How it was announced

Nikula announced the change in patches sent on 3 December and explained it further the next day in a final pull request. That pull request was Nikula's last drm-intel-next feature pull for Linux 7.5 and the last drm-intel pull overall. It contains refactoring, fixes to the FRL and TMDS bandwidth checks for HDMI 2.1, and other fixes intended for the Linux 7.5 merge window later in December. No new employer was named.

## Who takes over

Other Intel engineers have stepped in to keep the Linux graphics and display code maintained. Uma takes over Nikula's role, and Tvrtko will handle the fixes for Linux 7.5 under the usual rotation. When the new maintainer team starts sending its own pull requests is up to the team itself.

## A long tenure

The i915 driver supports Intel's integrated graphics going back many generations and is one of the most widely used graphics drivers on Linux, since most laptops and many desktops have Intel graphics. The newer Xe driver supports recent Intel GPUs, including the Arc discrete cards, and shares the display code that Nikula maintained.

In the pull request, Nikula pointed to several changes in how the drivers and the wider graphics subsystem are maintained that happened during that time. They include the committer and maintainer model, the drm-tip integration tree and the tools built around them.

Nikula does not plan to disappear from open source. "I'll still be around the graphics and kernel communities in the future," Nikula wrote.

## Why it matters

Maintainers of major kernel drivers review and merge a large share of the code that reaches users. A change after more than a decade can affect how quickly patches move, at least for a while. The community watches closely when long-time maintainers step back. The handover to a team of Intel engineers suggests the company intends to keep the driver well maintained.

Source: [Phoronix](https://www.phoronix.com/news/Jani-Nikula-Leaving-Intel), 4 December 2026
