---
title: "Linux Mint 22.3 HWE installer ships Linux 7.0"
description: "The refreshed image boots kernel 7.0 by default for newer hardware."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, kernel]
date: 2026-08-10 17:45
---

Linux Mint 22.3 now has new installation images with Linux 7.0. The refreshed HWE ISOs, short for hardware enablement, let the current stable Mint release install and boot on newer computers that need a more recent kernel. OMG! Ubuntu reported the new images on 10 August 2026.

## Where the kernel comes from

Linux Mint 22.3 is based on Ubuntu 24.04 LTS. Canonical regularly backports newer kernels from later Ubuntu releases to its long-term support versions through the HWE stack. Linux 7.0 comes from Ubuntu 26.04 LTS and is the last HWE kernel for Ubuntu 24.04. It has been rolling out since July. Along with the kernel, Canonical's update brings newer graphics drivers and firmware, which will also be included in the Ubuntu 24.04.5 image due in September.

## Three images to choose from

Mint now offers three kinds of installation media for version 22.3. The original ISO boots Linux 6.14. The earlier HWE ISO boots 6.17. The new HWE ISO boots 7.0. OMG! Ubuntu stresses that these "are not new releases of Linux Mint per se, but the current stable version with a newer kernel baked in." The desktop, applications and Ubuntu base stay the same.

The Mint team recommends the regular ISO for most people and suggests an HWE image only if the regular one "does not work" on a given device. That typically affects recent laptops and desktops whose graphics, Wi-Fi or other components are only supported, or better supported, in newer kernels.

## No reinstall needed

People who already run Linux Mint 22.3 do not need to download anything new or reinstall. The HWE kernels are delivered as normal software updates, so existing installations can move to Linux 7.0 through the usual update tools. The new ISO matters mainly for fresh installations on hardware that the older kernels do not handle well.

## Why it matters

Long-term support releases trade new features for stability, which can leave them behind on brand-new hardware. HWE kernels bridge that gap. For a desktop distribution like Mint, popular with people switching from Windows on new laptops, an installer that boots on current machines is often the difference between trying Linux and giving up. The same month, Mint also announced automatic removal of old kernels to keep such updates from filling up disks.

Also reported by [Linuxiac](https://linuxiac.com/linux-mint-22-3-gets-new-hwe-isos-powered-by-linux-kernel-7-0/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-mint-linux-kernel-7-hwe), 10 August 2026
