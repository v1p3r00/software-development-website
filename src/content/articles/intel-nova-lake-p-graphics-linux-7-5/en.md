---
title: "Linux 7.5 enables Intel Nova Lake P graphics by default"
description: "Xe3P graphics will no longer need the force_probe option, as Nova Lake S already did in Linux 7.3."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, kernel, hardware]
date: 2026-12-04 20:45
---

Linux 7.5 will enable the integrated graphics of Intel's Nova Lake P processors by default, without the extra kernel option that experimental hardware normally needs. A patch in this cycle's drm-xe-next pull request removes the "force_probe" requirement for the chips. Phoronix's Michael Larabel reported on it on 4 December 2026.

## What force_probe means

When Intel adds support for a new GPU to its Linux drivers, the code usually arrives months before the hardware ships. To avoid problems on systems where support is still incomplete, the driver does not bind to the new GPU unless the user passes a "force_probe" option at boot. Removing that requirement is the signal that Intel's developers consider support ready for normal users.

The patch message for Nova Lake P states that the graphics are "stable enough for us to drop force_probe requirement. Let's do that."

## Nova Lake P and Xe3P

Nova Lake P is the mobile version of Intel's Core Ultra Series 4 processors. Its integrated graphics use the Xe3P architecture and are driven by Intel's newer Xe kernel driver rather than the older i915. Linux 7.3 already made the same change for the desktop Nova Lake S chips and the U, H and HX variants, so 7.5 completes default support across the family's main parts.

Intel has begun teasing Core Ultra Series 4 as "arriving soon," and the chips are expected to debut at CES in January. If Linux 7.5 is released on its usual schedule, laptops with Nova Lake P should have working graphics in distributions that ship that kernel or a newer one.

## Other changes in the pull

The drm-xe-next pull also brings more workarounds for Intel graphics and other fixes. A separate drm-intel-gt-next pull adds fixes and improvements, particularly for allocating large objects and handling folios, the kernel's units of memory pages.

## Why it matters

For Linux users, early and default-on support is what makes a new laptop usable out of the box. In the past, owners of new Intel machines sometimes had to wait for kernel updates or add boot options to get working graphics. With Nova Lake P enabled in 7.5, distributions that update their kernels regularly, such as Fedora and Arch Linux, should support the chips around their launch, while long-term releases will follow as they adopt newer kernels.

Source: [Phoronix](https://www.phoronix.com/news/Nova-Lake-P-Xe3P-Stable-7.5), 4 December 2026
