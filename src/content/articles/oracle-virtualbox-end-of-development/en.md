---
title: "Oracle VirtualBox development appears to be winding down"
description: "Key VirtualBox developers have left Oracle, commits have slowed to maintenance work since September, and a longtime developer says the team lost repository access."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, virtualization]
date: 2026-12-17 07:41
image: /articles/oracle-virtualbox-end-of-development/share.jpg
---

Oracle VirtualBox, one of the best known free desktop virtualization tools, may be nearing the end of active development. Phoronix reported on Monday, 14 December, that key developers have left Oracle, that code activity has dropped sharply since the end of September, and that a longtime team member says the people who maintained the project can no longer update its official repository. Oracle has made no formal announcement about the product's future.

VirtualBox runs virtual machines on Windows, macOS and Linux hosts and is widely used by developers, students and small IT teams. Version 7.2 is currently at its 7.2.22 point release.

## What the evidence shows

The clearest signal came in a [Flathub pull request](https://github.com/flathub/flathub/pull/6985) about packaging VirtualBox for Linux. Longtime developer Klaus Espenlaub wrote there that "none of the people you pinged are able to update the official VirtualBox repository any more."

A newly created GitHub account added in the same thread that "Oracle laid of the entire development team and abandoned the project." That claim comes from an anonymous user, and neither Phoronix nor Oracle has confirmed it.

The project's [public Git history](https://github.com/VirtualBox/virtualbox/commits/main) supports the picture of a slowdown. After the end of September, which is the end of Oracle's third quarter, commits dropped sharply. Since then most changes have been maintenance, such as updating bundled libraries, and mostly from one person.

## Key people have left

Phoronix also points to LinkedIn profiles. Knut St. Osmundsen, owner and architect of VirtualBox since 2002, back in the InnoTek days before Sun and Oracle bought the project, left Oracle in October after about 24 years and now works at a security company. Vadim G., who looked after the VirtualBox kernel modules with a focus on Linux, left in November after more than five years. Several other Oracle VirtualBox developers have marked themselves as "open to work."

## Losing ground for years

VirtualBox has been under pressure for some time. On Linux, KVM has become the main virtualization option, and better open-source GPU support has removed some of the advantages VirtualBox once had. Phoronix author Michael Larabel writes that the outlook "doesn't look bright." Larabel suggests Oracle could either discontinue the product or keep it in long-term maintenance for enterprise customers, as it has done with Solaris. That is a guess, not an Oracle statement.

The base package of VirtualBox is open source under the GPL, so the code itself will not disappear. Whether a community fork would pick it up is an open question.

## Why it matters for your business

- Make a list of where you use VirtualBox: developer laptops, training labs, Vagrant setups, test environments and legacy appliances.
- Do not panic. Existing installations keep working, but expect fewer fixes, slower support for new host operating systems and possible security gaps.
- Test alternatives now. On Linux, KVM with virt-manager or GNOME Boxes is the natural choice. On Windows, Hyper-V is built in. VMware Workstation and Parallels on Mac are other options.
- If you hold an Oracle support contract that covers VirtualBox, ask Oracle directly about its plans and support dates.

Source: [Phoronix](https://www.phoronix.com/news/Oracle-VirtualBox-Apparent-End), [Flathub on GitHub](https://github.com/flathub/flathub/pull/6985#issuecomment-7242161088)
