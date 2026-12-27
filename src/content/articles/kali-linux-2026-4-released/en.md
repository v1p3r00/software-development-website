---
title: "Kali Linux 2026.4 is out with five new tools, GNOME 51 and Linux kernel 7.2"
description: "The last Kali release of the year updates 148 packages and adds round smartwatch support. Existing users should also update Anacron."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, security, kali]
date: 2026-12-27 07:33
image: /articles/kali-linux-2026-4-released/share.jpg
---

Kali Linux 2026.4, the last release of the year, came out on December 24, 2026. It brings five new tools, the GNOME 51 desktop and a move from Linux kernel 7.1.5 to 7.2.15. The developers updated 148 packages in total.

Kali is a free Linux system for security testing. Professionals use it to look for weak points in networks and applications, with the owner's permission. It follows the testing branch of Debian and receives security fixes from there.

## The five new tools

- **cryptolyzer** checks which encryption protocols a server uses and how they are set up
- **koi** handles several remote command sessions at once during a test
- **rekono** automates the search for the parts of a system that can be attacked
- **scrappy** builds word lists from PDF documents, for use in password tests
- **zeditor** is a fast code editor that supports working together

## What changes on the desktop

GNOME 51 runs animations more smoothly under heavy load and records the screen more efficiently. You can now pick the area of a screenshot with the keyboard, and the file manager handles large folders better. The applications menu in Kali's top panel has been redesigned with category icons.

One old feature is gone. GNOME's network settings no longer support WEP, an early Wi-Fi protection that has long been considered unsafe. Testers who still meet old WEP equipment cannot connect to it from these settings.

## Phones, watches and Raspberry Pi

NetHunter, the mobile version of Kali, now fits round screens. Its apps can be installed on TicWatch Pro 3 watches. Wireless testing functions were added for the Nothing Phone 3 and the Samsung Galaxy A13, and there are new kernels for about ten devices.

On the Raspberry Pi the kernel moves from 6.12.34 to 6.12.119. The developers plan to switch to the 6.18 series next year.

## Update Anacron separately

There is one urgent item outside the release notes. After the release, Kali shipped a new version of Anacron, a small program that runs scheduled jobs, BleepingComputer reports. The previous package contained a backdoor that had been there for about a year and was discovered by Google. It could give someone who already has access to the computer full administrator rights.

If you already use Kali, these two commands install the corrected package:

```
sudo apt update
sudo apt install --only-upgrade anacron
```

## What it means for you

If you have Kali installed, you do not need to start over. A normal full system upgrade takes you to 2026.4, and new installation images are available on the project's website. Check the result with `grep VERSION /etc/os-release`.

Back up your notes and test results before the upgrade, because the kernel and the desktop both change. If you depend on a special wireless adapter, try it on a second machine or in a live session first.

Kali is not a good choice as a first Linux for everyday work. If you want to learn security testing, run it in a virtual machine and practice only on systems that you own or have written permission to test.

Sources: [Kali Linux](https://www.kali.org/blog/kali-linux-2026.4-release/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/kali-linux-20264-released-with-5-new-tools-gnome-51/)
