---
title: "EndeavourOS Triton adds COSMIC, drops MATE, LXDE and i3, and moves its live session to Wayland"
description: "The Arch-based distribution released Triton on December 30, 2026 with Linux 7.3, safer NVIDIA booting and Sway in place of i3. Existing systems are unaffected."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source]
date: 2027-01-01 07:20
image: /articles/endeavouros-triton/share.jpg
---

EndeavourOS, a Linux distribution based on Arch Linux, released a new installation image named Triton on December 30, 2026. Its live session now runs KDE Plasma on Wayland, the COSMIC desktop joins the installer, and three older choices are gone.

People who already run EndeavourOS do not have to reinstall. The project says "Running systems don’t have to “upgrade” to Triton." Regular package updates are enough, because the changes concern the image and new installations.

## New desktop choices

- **COSMIC is in.** The desktop developed by System76 can be selected during installation and comes with its own login screen.
- **Sway replaces i3.** Both are tiling window managers controlled mostly from the keyboard. Sway follows i3's ideas but is built for Wayland.
- **MATE and LXDE are gone.** The announcement gives no reason.
- **Budgie is still missing.** It now arrives from Arch as a Wayland session, which the team does not consider mature enough.

Plasma is installed with Wayland only, and its own login manager takes over from SDDM. Xfce, Cinnamon and LXQt still use the older X11 system by default. Each of them now brings its own X11 packages.

## Safer start on NVIDIA machines

The default boot entry is meant to work with every graphics card. On NVIDIA hardware it uses the open-source nouveau and NVK drivers, and the installed system receives the same ones. The team says this fixes boot problems that occurred on computers with NVIDIA cards.

A separate boot entry uses NVIDIA's own driver package for both the live session and the installed system. It is for the Turing generation and newer, which includes the RTX series. Owners of older cards should choose the default entry.

The image contains Linux 7.3.11, Mesa 26.3.3, NVIDIA driver 620.85.02 and Firefox 162.0.2.

## Installer fixes and known problems

Manual partitioning now aligns partitions correctly on disks with 4K sectors. NVMe and MMC storage is recognized as solid state. A bug that left the wrong keyboard layout on installed systems has been fixed as well.

The live session scales automatically on high resolution screens and in virtual machines. Copying between a virtual machine and its host has limits under Wayland. VirtualBox offers no shared clipboard and no drag and drop. In VMware the clipboard is unreliable, and in QEMU with SPICE copying from the guest to the host does not work.

The keyboard layout of the live session does not change by itself. A switcher sits on the right side of the panel, and the Welcome app has a button for it.

## What it means for you

Wayland is the newer system that draws windows on a Linux screen, and X11 is the one it replaces. Triton follows a wider move among distributions, yet users of Xfce, Cinnamon or LXQt can stay with X11 here.

If you plan a new installation, download the new image and test your graphics card, sound and keyboard in the live session first. If you use MATE, LXDE or i3 on an existing system, the change in the installer does not remove them. Arch is a rolling distribution, so read its news page and back up your files before large updates.

Source: [EndeavourOS](https://endeavouros.com/news/new-de-and-wm-options-and-live-environment-running-wayland-this-is-triton/), [Phoronix](https://www.phoronix.com/news/EndeavourOS-Triton)
