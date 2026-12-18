---
title: "X.Org Server 26.1 ships as the first major xorg-server release in five years, a day after XWayland 26.1"
description: "The new X server drops Autotools for Meson, removes byte-swapped client support and adds hardening, while XWayland 26.1 drops EGLStream."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source, x11, wayland]
date: 2026-12-18 07:32
image: /articles/xorg-server-26-1-released/share.jpg
---

X.Org Server 26.1 was released on December 16, the first major release of the classic X11 display server in five years, Phoronix reports. Alan Coopersmith of Oracle, who looks after the X11 stack on Solaris among other things, led the release effort. It landed on the same day as XWayland 26.1, the compatibility layer that runs X11 applications on Wayland desktops, which is its first feature release in two years.

## A long gap

Development of the X server has slowed as Linux desktops shift toward Wayland, and a new major version had not appeared for five years. Release candidates for 26.1 began in August, and the final version followed in mid-December.

## What changes in X.Org Server 26.1

According to Phoronix, the main changes are:

- The build system moves fully to Meson, and the old Autoconf and Automake support is retired.
- Some older functionality is dropped, including support for byte-swapped clients, which are clients running on a machine with a different byte order from the server.
- Additional security hardening.
- Support for the DPMSInfoNotify event from the DPMS 1.2 specification, used for display power management.
- A DRM platform for BSD systems.
- Log files for non-root users move by default to $XDG_STATE_HOME/xorg.
- Xvfb, the virtual framebuffer server used for headless testing, now supports multiple CRTCs and up to 13 mouse buttons.
- Better test coverage.

The release was announced on the xorg-announce mailing list.

## XWayland 26.1

XWayland 26.1 was announced by Olivier Fourdan and is the first feature release since XWayland 24.1, two years ago. Its main changes include:

- A clipboard and primary selection bridge, so copy and paste works between rootful XWayland and the rest of the Wayland desktop.
- Changes to RandR handling, which now prefers native modes up to the physical resolution and takes emulated modes into account.
- Multi-seat support through XI2, which mirrors Wayland seats and their devices into the X Input 2 hierarchy.
- Support for the Wayland wl_fixes and xdg-system-bell protocols.
- Removal of EGLStream support. Phoronix comments that this comes "now that thankfully NVIDIA is off that train."

XWayland also changes its security policy. Plain server crashes, denial-of-service bugs and bugs involving non-compliant hardware are no longer treated as security issues.

## What it means for you

- Most desktop users will get these releases through their distribution's normal updates.
- The EGLStream removal should not hurt current NVIDIA setups, since, as Phoronix notes, NVIDIA no longer relies on it.
- Developers and CI systems that rely on Xvfb gain multi-CRTC support, which helps with tests involving multiple monitors.
- Packagers who still built xorg-server with Autotools must switch to Meson.
- Anyone who depended on byte-swapped X clients, for example in mixed-architecture setups, should test before upgrading.

## What comes next

Distributions will now pick up both releases in their next update cycles. The X11 server remains in maintenance-focused development, while most new desktop work continues on the Wayland side.

Source: [Phoronix: X.Org Server 26.1](https://www.phoronix.com/news/X.Org-Server-26.1), [Phoronix: XWayland 26.1](https://www.phoronix.com/news/XWayland-26.1-Released), [xorg-announce](https://lists.x.org/archives/xorg-announce/2026-December/003775.html)
