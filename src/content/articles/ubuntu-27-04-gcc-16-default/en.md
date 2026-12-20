---
title: "Ubuntu 27.04 switches its default compiler to GCC 16 after 26.10 stayed on GCC 15"
description: "The gcc-defaults package in the Ubuntu 27.04 development archive now points to GCC 16, months after GCC 16.1 shipped in April 2026."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, ubuntu]
date: 2026-12-20 07:23
image: /articles/ubuntu-27-04-gcc-16-default/share.jpg
---

Ubuntu 27.04, due at the end of April 2027, will build software with GCC 16 as its default C and C++ compiler. The change was recorded in Canonical's distro-work update for weeks 50 and 51 of 2026 and reported by Phoronix on December 18. It ends an unusual pause: Ubuntu 26.10, released in October, kept GCC 15 as the default even though GCC 16 had been out since spring.

## What changed

According to the update, "The gcc-defaults package that selects the default compiler now points to GCC 16." The package has landed in the 27.04 release pocket, which means it is part of the development archive that daily builds and test images draw from. Its changelog records a version bump to GCC 16.2.

The gcc-defaults package decides which compiler version the generic gcc and g++ commands, and the build-essential meta package, use. Switching it changes how every package in the archive is built from that point on, so the move early in the cycle gives maintainers about four months to fix build failures before the release.

## Why 26.10 was the exception

Ubuntu normally adopts the year's new GCC series in its autumn release. GCC 14 became the default in Ubuntu 24.10, and GCC 15 in Ubuntu 25.10. In October 2026, Phoronix noted that Ubuntu 26.10 broke this pattern by staying on GCC 15 for build-essential and related packages. A gcc-16 package was available in 26.10 for anyone who wanted it, but it was not the default, and Phoronix found no public explanation for the decision.

With 27.04, Ubuntu is catching up. The compiler will be about a year old by the time the release ships, and at version 16.2 it will have received bug fixes since the first stable release.

## What GCC 16 brings

GCC 16.1 was released in April 2026. Its additions include targeting for AMD's Zen 6 processors through the znver6 option, support for the Arm AGI CPU, improved error messages and newer C and C++ language features. For Ubuntu users, the benefit is mainly that packages in the archive are built with the newer compiler's optimisations and that developers get current language support from the default toolchain without installing extra versions.

Newer GCC releases also tend to be stricter about older code, which is why distributions usually see a wave of build failures after a default compiler switch. Those fixes often get sent back to the upstream projects, which helps other distributions as well.

## What comes next

GCC 17 is expected around April 2027, close to the Ubuntu 27.04 release, so it will not make it into that version. Phoronix speculates that GCC 17 could become the default in Ubuntu 27.10, or that Canonical could wait until Ubuntu 28.04, the next long-term support release. Canonical has not announced a decision.

## Why it matters for your business

Companies that build software on Ubuntu, or ship binaries for it, should start testing their code with GCC 16 now, either on 27.04 daily builds or with the gcc-16 package on current releases. Warnings that become errors in a new compiler version are the most common issue. Teams on long-term support releases are not affected until they upgrade, but knowing which compiler the next releases use helps plan when to move build pipelines and container images.

Source: [Phoronix](https://www.phoronix.com/news/Ubuntu-27.04-Default-GCC-16), [Phoronix (Ubuntu 26.10)](https://phoronix.com/news/Ubuntu-26.10-GCC-15-Default)
