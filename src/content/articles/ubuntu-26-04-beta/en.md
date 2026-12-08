---
title: "Ubuntu 26.04 LTS beta is out"
description: "The stable release is planned for 23 April 2026."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-03-27 01:45
---

Canonical has released the beta of Ubuntu 26.04 LTS, codenamed Resolute Raccoon. OMG! Ubuntu reported the beta on 26 March 2026. The final release is planned for 23 April 2026, about four weeks later. As a long term support release, 26.04 will be the version many companies and home users run for years.

## Kernel, desktop and drivers

The beta ships Linux 7.0, which was still a release candidate at the time, and GNOME 50. Graphics support comes from the NVIDIA 590 driver and Mesa 26.0.2.

Because GNOME 50 has dropped its X11 session, the default Ubuntu desktop no longer offers an X11 login. Older X11 applications still run through Xwayland. Lubuntu is the exception among the flavours and still uses X11.

## New apps and a fresh look

Two GNOME apps become defaults. Resources replaces the old system monitor, and Showtime is the new video player, although Showtime is only installed when users pick the "extended selection" in the installer.

The look gets several updates: new folder icons, an opaque Ubuntu Dock, a new default wallpaper and a new boot spinner.

## Changes under the hood

- Kernel firmware is split into 17 vendor specific packages, so systems can install only what they need.
- AMD ROCm and NVIDIA CUDA packages are now in the archive.
- OpenJDK 25 is the default Java.
- sudo shows asterisks while a password is typed.
- apt gains wider bash completion and the why and why-not commands.
- With TPM based full disk encryption, the system prompts for a firmware update if a recovery key would be needed after reboot.
- Time sync moves to Chrony 4.8.
- Software & Updates is no longer preinstalled, and parental controls need the malcontent-gui package.

## Known issues

OMG! Ubuntu listed some beta bugs: odd icon spacing in app folders, crashes in the Papers document viewer when ink tools are used, and unreliable Snap app results in the Overview search. "Beta builds are not intended for daily use, or to be relied upon," the site noted.

## Downloads and flavours

The beta is available from releases.ubuntu.com for 64-bit Intel and AMD PCs, with a generic ARM image and a Raspberry Pi image. Flavour betas include Kubuntu with KDE Plasma 6.6, Xubuntu with Xfce 4.20.1 and Lubuntu with LXQt 2.3.0.

## Why it matters

LTS releases get five years of standard support, so the choices made now, such as a Wayland only GNOME session and split firmware packages, will shape Ubuntu installs for a long time. The beta is the last big chance for testers to report problems before the April release.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-26-04-beta-is-now-available-to-download), 27 March 2026
