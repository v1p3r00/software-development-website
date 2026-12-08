---
title: "Kali Linux 2026.2 boots faster in virtual machines"
description: "Dropping broad graphics firmware cut early startup time."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, linux, distros]
date: 2026-06-30 11:45
---

The Kali Linux team has released Kali Linux 2026.2, the second update of the year for the Debian-based distribution used for penetration testing and security research. Help Net Security reported on 30 June 2026 that the release brings faster virtual machine boot times, newer desktops, nine new tools and improvements to the mobile NetHunter platform.

## Faster virtual machines

The most practical change is in the virtual machine images. Kali removed graphics firmware from them, which virtual machines do not need. That cut the size of the initial RAM disk, the small system loaded at boot, from about 200 MB to 60 MB. According to the release notes, boot time in QEMU dropped to roughly a third. Many people run Kali in a VM rather than on bare hardware, so this affects a large share of users.

## Kernel and desktops

Kali 2026.2 ships with Linux kernel 6.19. Kernel 7.0 is available in the kali-experimental branch, but it is not yet the default because it was incompatible with Debian's NVIDIA DKMS drivers.

The GNOME and KDE Plasma editions were updated to GNOME 50 and KDE Plasma 6.6. Xfce remains the default desktop.

## New tools

Nine tools were added to the network repositories. Help Net Security named several of them:

- arsenal-ng, a quick inventory and launcher for pentest commands.
- legba, a fast multi-protocol credential brute-forcer.
- oletools, for analysing Microsoft Office files for malicious macros.
- shell-gpt, a command-line interface to large language models.
- tailscale, the mesh VPN client.

The graphical front end for the password-cracking tool Hydra, hydra-gtk, also returns.

## NetHunter

Kali NetHunter, the mobile penetration testing platform for Android, starts faster and gains an EvilTwin tab for setting up a fake Wi-Fi access point, a common technique in wireless security tests. Packet injection support for Qualcomm's qcacld-3.0 Wi-Fi driver begins with the OnePlus 7, POCO X3 Pro and Xiaomi Mi A3.

## Other changes

- APT moves to the newer deb822 format, with sources in /etc/apt/sources.list.d/kali.sources. Existing systems keep the old file for now.
- A reboot is needed after the polkitd and xrdp updates.
- Service helper scripts now behave the same way across packages.
- Kali opened its first mirror in Africa, in South Africa.

## How to get it

New images are available from the Kali website. Existing installations can be upgraded with the usual apt update and full-upgrade commands. As with every Kali release, the tools are meant for authorised security testing on systems the user owns or has permission to test.

Also reported by [Linuxiac](https://linuxiac.com/kali-linux-2026-2-released-with-gnome-50-kde-plasma-6-6-kernel-6-19/).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/kali-linux-2026-2-release/), 30 June 2026
