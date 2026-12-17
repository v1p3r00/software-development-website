---
title: "PureDarwin 2026.12 ships as the project's first release in eight years"
description: "The community OS built on Apple's open-source Darwin 25.5 returns with a Wayland desktop, Linux-ported GPU drivers and x86_64 and ARM images."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Laptop opened up for servicing"
coverCredit: "Photo: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-news, open-source, operating-systems]
date: 2026-12-17 07:18
image: /articles/puredarwin-2026-12-release/share.jpg
---

PureDarwin, a community operating system built from the open-source parts of Apple's macOS, has published its first release in eight years. Version 2026.12, nicknamed "A Fresh Start", was announced on Sunday, 13 December, on the project's website and comes with installable images for x86_64 PCs, virtual machines and a handful of ARM devices.

Darwin is the open-source core that Apple publishes beneath macOS: the XNU kernel plus a basic userland. On its own it has never been a usable desktop system. PureDarwin's aim is to turn that code into one.

## What is in the release

The new release is based on Darwin 25.5, the code behind macOS 26.5. According to the [release notes](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html), programs on the system still see macOS 26.5, while the project uses its own year-and-month version numbers so that hotfixes such as a planned 2026.12.1 do not depend on Apple's source drops.

Main changes listed by the project:

- No Apple SDK is needed to build the system any more. The build assembles its own SDK from open-source headers, so a Linux machine with Nix is enough.
- A Wayland desktop based on the neuswc compositor, with a Finder that gained context menus, background copying and desktop icons.
- GPU drivers ported from Linux: amdgpu, Intel i915 and Nouveau. NVIDIA's R580 driver runs on Maxwell, Pascal and Volta cards.
- Wi-Fi through FreeBSD drivers. Phoronix notes that this layer builds on Haiku's FreeBSD network compatibility code, while Linux driver support relies on FreeBSD's LinuxKPI.
- Some unmodified macOS programs, such as Firefox, run.

A separate mode called pdlinux runs PureDarwin on top of a Linux kernel. The project says Steam signs in there and Microsoft Word opens its window and menus, though Word's content drawing and Metal graphics are still in progress.

## Hardware support and limits

The release targets x86_64 PCs, QEMU virtual machines and the Lenovo ThinkPad X13s with its Snapdragon 8cx Gen 3. Work on the NVIDIA Jetson TX1 and Orange Pi Zero 3 and 4 boards is further behind. There is no Apple Silicon support in this release.

Early testing shows the rough edges. Phoronix's Michael Larabel tried the images on several AMD systems in his lab and none of them completed a UEFI boot. The project itself writes that hardware drivers still need to be sorted out across more machines, and lists laptop sleep and battery support as goals for a 2027.1 release.

## Background

PureDarwin had been dormant for years. A planned 20.5 release never shipped and remained a development image. The new post credits a small group of contributors for compatibility work, Qualcomm ports and Nix packaging, plus earlier maintainers of the project.

## What it means for you

- For most users this is a curiosity and a test bed, not a daily system. Treat it as such and use a virtual machine first.
- Developers interested in XNU internals now have a buildable Darwin environment that does not require a Mac or Apple's SDK.
- The driver work, which reuses code from Linux and FreeBSD, is the part to watch. It decides whether PureDarwin can run on ordinary PCs.

Source: [Phoronix](https://www.phoronix.com/news/PureDarwin-2026.12), [PureDarwin](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html)
