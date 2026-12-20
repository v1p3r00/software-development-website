---
title: "Linux Mint 27 'Adrien' is out with Ubuntu 26.04 base and full Wayland support"
description: "The new Mint release moves to Ubuntu 26.04 LTS and Linux 7.0, ships Cinnamon 6.8 with full Wayland support and will be maintained until 2031."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source, linux-mint]
date: 2026-12-20 07:45
image: /articles/linux-mint-27-released/share.jpg
---

The Linux Mint project released Linux Mint 27, codenamed "Adrien", on December 18, 2026. The new major version of the popular desktop distribution moves to an Ubuntu 26.04 LTS base, runs on the Linux 7.0 kernel and ships the Cinnamon 6.8 desktop with full Wayland support. Thanks to the long-term support base, the release will be maintained until 2031.

This is the final release, following a public beta earlier in the cycle. Downloads and the full release notes are available from the official Linux Mint blog.

## A new base after two years

Linux Mint builds its main editions on top of Ubuntu LTS packages. Phoronix notes that version 27 replaces the "aging Ubuntu 24.04 LTS base" that earlier Mint 22.x releases used. Moving to Ubuntu 26.04 LTS brings newer drivers, libraries and toolchains, and the Linux 7.0 kernel gives better support for recent hardware.

GamingOnLinux puts it simply: the release is "Supported until 2031 thanks to the Ubuntu LTS (long-term support) base." For users and organisations that deploy Mint on many machines, that means about five years of updates without a major upgrade.

## Wayland is now the real thing

The biggest change for the Cinnamon desktop is Wayland. According to GamingOnLinux, "Wayland is now fully supported on the Cinnamon desktop environment." Cinnamon 6.8 adds 3D acceleration, HiDPI and fractional scaling under Wayland. Hardware acceleration covers both native Wayland and XWayland apps, including on NVIDIA graphics. Multi-monitor setups and KVM switches also work better.

The screensaver and lock screen were rewritten so that they work on both Wayland and X11. Touchpad and touchscreen gestures were improved and now come with animations. Commenters under the GamingOnLinux article point out that HDR is not supported yet.

## New apps and tools

Mint 27 comes with a set of new in-house applications:

- Superlight, a system monitor that tracks GPU, CPU, memory, temperature and fan speed, and shows disk usage of Steam games and Flatpaks.
- Clockenstein, a calendar and alarm app with Google Calendar and CalDAV support, and a separate Clocks tool for alarms.
- A new terminal emulator with customisable tabs and bookmarks.
- Unfold, an archive manager, Xepub, an ebook reader, and a redesigned Thingy document library.
- A new screenshot tool with per-monitor support and cropping.

The release also adds kernel management with selectable kernel series, automatic cleanup and per-kernel protection, plus graphical settings for system-wide environment variables. Hibernation, hybrid sleep and suspend-then-hibernate are supported. The Nemo file manager gets faster folder navigation, media previews, better search and tab restoration, and file transfers to removable drives show more accurate progress.

Other changes include WPA3, OWE and ambient light sensor support, better fingerprint login, automatic Timeshift snapshots that can be paused, per-monitor wallpapers and per-app notification controls. A new Live Installer replaces Ubiquity, which Mint used for many years.

## Why it matters for your business

Companies that use Linux Mint on office desktops or developer laptops get a supported platform until 2031 with a current kernel and driver stack. Full Wayland support in Cinnamon removes one of the last reasons to stay on X11, and better HiDPI and fractional scaling help on modern laptops and monitors. IT teams should test critical applications, remote desktop tools and screen sharing under Wayland before a wide rollout, since behaviour there can differ from X11. For existing installations, it is worth waiting for the official upgrade path from the Mint team rather than upgrading by hand.

Source: [Phoronix](https://www.phoronix.com/news/Linux-Mint-27-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/linux-mint-27-adrien-released-with-full-wayland-support/)
