---
title: "Experimental project runs a full Debian desktop on Google's Fuchsia system"
description: "An independent developer project starts unmodified Debian programs on Fuchsia, including Firefox and Chromium. It runs in an emulator and can be tried on a PC."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source]
date: 2027-01-02 07:13
image: /articles/debian-on-google-fuchsia/share.jpg
---

An open-source project called Debian-On-Fuchsia can run ordinary Debian programs with a graphical desktop on Fuchsia, the operating system developed by Google. Phoronix reported on it on December 31, 2026. The project is experimental and is not connected to Google or to the official Debian project.

Fuchsia does not use the Linux kernel. It is built on Google's own kernel, called Zircon, so Linux programs cannot normally start on it directly.

## The layer that makes it possible

The key part is Starnix, a component of Fuchsia that lets unmodified Linux programs run. When a program asks the Linux kernel for something, for example to open a file, Starnix receives the request and handles it with Fuchsia's own tools.

The project puts a whole Debian system in a container on top of this layer. The README on GitHub sums up the goal: "Run an unmodified Debian userspace graphically on Fuchsia." User space means everything above the kernel: commands, libraries, the desktop and applications.

## What works

According to the project page, these things already work:

- Debian starts with its usual systemd service manager
- a graphical desktop with the Xorg server, a window manager and a terminal
- installing packages with `apt install`
- browsing the web with Firefox or Chromium
- sound through Fuchsia's audio driver
- remote login over SSH

Phoronix also shows a screenshot of a game. There are builds for common 64-bit PCs and for Arm processors. The README does not list detailed performance figures, and it refers to a separate development document for known issues.

## How to try it

You do not need a device with Fuchsia. The project provides a ready package for the QEMU emulator. On a Debian or Ubuntu computer you install QEMU, download the archive from the latest release, unpack it and start the included script. The code is published under the MIT licence.

Keep it on your own machine. The container has a public user name and password, and the private SSH key is stored in the repository. The author warns that this is "only safe on localhost." Do not open its port to a network and do not put personal data in it.

## Debian without Linux is an old idea

Debian is best known as a Linux distribution, but there have been versions with other kernels. Debian GNU/kFreeBSD used the FreeBSD kernel, and Debian GNU/Hurd runs on the GNU project's Hurd. Those projects rebuilt packages for a different system. Debian-On-Fuchsia takes another route, because it uses the same packages as an ordinary Linux computer and leaves the translation to Starnix.

Fuchsia itself is best known from Google's Nest Hub smart displays. Google has not presented it as a desktop system for the public, and this project does not change that.

## What it means for you

For everyday work, ordinary Debian on Linux remains the sensible choice. An emulator with a compatibility layer adds overhead and possible errors, and nobody promises long-term support here.

The project is useful for developers who want to learn about Fuchsia. It shows how many real programs Starnix can already handle, and a web browser is a demanding test because it uses many kernel functions.

It is also interesting for anyone who works with containers and compatibility layers. A similar principle was used by the first version of Windows Subsystem for Linux, which translated Linux requests for the Windows kernel. If you want to experiment, try it in an evening on a spare machine and report errors on GitHub.

Source: [Phoronix](https://www.phoronix.com/news/Debian-On-Fuchsia), [GitHub](https://github.com/flamecoals/debian-on-fuchsia)
