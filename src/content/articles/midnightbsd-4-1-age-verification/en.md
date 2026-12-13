---
title: "MidnightBSD 4.1 adds built-in age verification and moves to OpenSSL 3.5"
description: "The desktop BSD release adds an age daemon and age prompts at user creation, upgrades OpenSSL from 1.1.1 to 3.5 and offers a new default desktop."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, open-source, bsd, age-verification]
date: 2026-12-13 07:20
image: /articles/midnightbsd-4-1-age-verification/share.jpg
---

MidnightBSD, a desktop-focused BSD operating system, released version 4.1 on Saturday. Alongside a large batch of security fixes and software upgrades, the release builds age verification into the base system, asking for a user's age when a new account is created. The project says the feature is meant to meet requirements in California, Colorado and Illinois.

The release notes are dated 12 December 2026. Binaries are available for amd64 and i386.

## How the age verification works

According to the release notes, two new tools handle the feature: the aged daemon and the agectl utility. The aged daemon runs by default and answers age bracket queries over a Unix domain socket, as Phoronix describes it. The adduser command now prompts for an age when a new user is created, and the installer asks for it during user setup in the 4.1 installation process.

The mport package manager also supports age restrictions through package annotations. New agev_* functions in the libutil library give other programs a way to use the system's age information.

Phoronix notes that the work responds to various state laws, but adds that some of those laws ended up excluding open-source software. MidnightBSD has implemented the feature anyway. The documentation available so far does not explain in detail which age brackets are used or what applications do with the answers.

## Security fixes and upgrades

Much of the release consists of security fixes collected since MidnightBSD 4.0, including many fixes to the kernel. The largest component update is OpenSSL, which jumps from the 1.1.1 series to 3.5.10. OpenSSH moves to 10.6p2, and the mport package manager to 2.8.8. Other updates include libarchive 3.8.11, OpenNTPD 7.9p1, tzdata 2026f and NSS 3.131.1 root certificates.

The release also introduces an optional init system called prowld. Support for the MIPS, PowerPC and sparc64 architectures has been removed.

The release notes list one notable known issue. A security advisory for unbound was not patched in time, so the project recommends installing unbound from mports instead of using the version in the base system. Some DVD installs on i386 also do not install all selected packages.

## A new default desktop

At first boot, users choose a desktop environment. The new default is MidnightBSD Workspace, which uses its own X11 window manager. The other options are Xfce, Cinnamon, MATE, GNOME, KDE Plasma and GNUstep with Window Maker. Choosing GNOME switches the display manager to gdm instead of mlogind.

## Why it matters for your business

Age verification laws are starting to reach the operating system layer, and MidnightBSD now ships a working implementation in its base system. Even if you do not use MidnightBSD, the pattern is worth watching.

- If you build software or devices for the US market, check whether state age verification rules could apply to your product and how operating system level signals might be used.
- If you run MidnightBSD on servers or desktops, plan the move to 4.1 for the security fixes, and test applications that link against OpenSSL, since the jump from 1.1.1 to 3.5 can break older code.
- Follow the release notes advice on unbound until a patched base version is available.

Source: [Phoronix](https://www.phoronix.com/news/MidnightBSD-4.1), [MidnightBSD 4.1 release notes](https://www.midnightbsd.org/notes/4.1/index.html)
