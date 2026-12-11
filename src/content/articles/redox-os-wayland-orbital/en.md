---
title: "Redox OS adds initial Wayland support to its Orbital desktop, plus out-of-memory handling and system recovery"
description: "The Rust-written operating system's November report lists Wayland apps running next to Orbital windows, basic OOM handling, a recovery path from Linux and faster poll."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, open-source]
date: 2026-12-11 07:01
image: /articles/redox-os-wayland-orbital/share.jpg
---

Redox OS, the microkernel operating system written in Rust, can now run Wayland applications on its own Orbital desktop. The project's monthly report for November, summarised by Phoronix on Wednesday, 9 December, lists initial Wayland support for Orbital, basic out-of-memory handling in the kernel and a first version of system recovery, alongside performance work and a series of fixes.

Redox has been in development for more than ten years as a Unix-like system built from scratch, with a microkernel, its own C library (relibc), its own file system (RedoxFS) and its own display server and window manager, Orbital. The project publishes a "This Month in Redox" post on its website, and Phoronix summarises the highlights each month.

## Wayland next to Orbital

The headline item is what the report calls initial Wayland support. According to Phoronix, Orbital windows and Wayland windows can now share a single display server, using software rendering, and GTK3 and other Wayland applications can run on it.

This builds on work from earlier in the year. In June the project developed a GTK3 backend for Orbital to improve performance, reduce bugs and remove the overhead of going through X11, and it added fractional scaling for HiDPI displays. Phoronix reported on that release in July. With Wayland clients now able to run directly, Redox can in principle draw on the large catalogue of Linux desktop software that targets Wayland, though rendering is still done in software, so graphics-heavy programs will not run quickly.

## Memory and recovery

The second notable change is basic out-of-memory (OOM) handling in the kernel. Phoronix notes that the new handling still has limitations, so it is a first step rather than a finished feature.

The third is initial support for system recovery. If a Redox installation no longer boots, you can mount its RedoxFS partition on a Linux machine and run the Redox package manager and similar tools against it from there. That gives users a way to repair a broken system without reinstalling, a basic requirement for an operating system that wants to run on real hardware.

## Other changes in November

The report also lists much better performance for the POSIX poll call, which many network and event-driven programs rely on. Kernel deadlocks were fixed, the uutils core utilities, a Rust rewrite of the GNU coreutils, were updated to version 0.13, and the system gained an initial DNS cache and support for crash dumps. Phoronix's summary does not include benchmark figures for the poll improvements.

Redox has had a busy 2026. Earlier monthly reports brought Go programs running on the system, a port of the GIMP image editor, an io_uring-like API, NUMA support and improvements for running on real hardware. In June the project also received a grant from the NGI Zero Commons fund and NLnet to support running Redox in virtual machines, with the aim of using it as a web server and microservices runtime in Rust-VMM or QEMU containers.

## What it means for you

Redox is still an experimental system and not a replacement for Linux on a work machine. For developers interested in Rust systems programming and alternative operating systems, though, Wayland support is a practical milestone: it opens the door to existing graphical applications without each one needing a custom Orbital port. The project's own blog post on redox-os.org has the full list of changes and contributors.

Source: [Phoronix](https://www.phoronix.com/news/Redox-OS-November-2026), [Phoronix, June report](https://www.phoronix.com/news/Redox-OS-June-2026), [Redox OS](https://www.redox-os.org/news/this-month-261130/)
