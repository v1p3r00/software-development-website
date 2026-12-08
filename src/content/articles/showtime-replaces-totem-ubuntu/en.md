---
title: "Showtime video player set to replace Totem in Ubuntu 26.04"
description: "A package fix cleared the way for the GNOME player."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros, gnome]
date: 2026-02-26 01:45
---

Showtime, GNOME's new video player, is on track to replace the long-serving Totem as the default video app in Ubuntu 26.04 LTS. OMG! Ubuntu reported on 25 February 2026 that a package change has cleared the main obstacle that kept Showtime out of the release's daily builds. Ubuntu 26.04 is due on 23 April 2026.

## Why it was missing

The Ubuntu Desktop team announced in November 2025 that Showtime would replace Totem and that Resources would replace GNOME System Monitor. Resources has been on the installation image for some time, but Showtime was still missing from the "extended selection" of apps in daily builds and snapshots.

The reason was a dependency. Showtime depended on gstreamer1.0-plugins-bad, a set of multimedia plugins that includes potentially patent-encumbered code. A new package upload to the resolute archive switched the dependency to gstreamer1.0-plugins-extra. The changelog says: "Depend on gstreamer1.0-plugins-extra instead of gstreamer1.0-plugins-bad." According to OMG! Ubuntu, this keeps potentially encumbered packages out of the hard dependencies that would otherwise block Showtime from the ISO.

## Remaining steps

Two more steps remain. A main inclusion request (MIR) has to move Showtime into Ubuntu's officially supported main repository, and the seed, the list of packages that goes on the ISO, has to be updated to remove Totem and add Showtime.

## What Showtime offers

Showtime has been GNOME's core video player since GNOME 49 and is already the default in Fedora 43, Debian Forky and Arch Linux with vanilla GNOME, according to UbuntuHandbook. Its controls fade away during playback for a clean view. It supports volume and playback speed control, video rotation, screenshots and multiple audio and subtitle tracks. OMG! Ubuntu called it a "solid replacement" for the "aged Totem."

## What it means for users

Users on Ubuntu 25.10 or the 26.04 development release can install Showtime now with the command sudo apt install showtime. Older releases can get it from Flathub. Totem stays available in the resolute repositories, and it will not be removed from Ubuntu 24.04 systems that upgrade to 26.04, so people who prefer it can keep using it.

The switch continues a series of new default apps in Ubuntu, after the Ptyxis terminal, the Papers document viewer and the Loupe image viewer.
Also reported by: [UbuntuHandbook](https://ubuntuhandbook.org/index.php/2025/11/ubuntu-26-04-showtime-resources/)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/showtime-video-player-ubuntu-2604-coming-soon), 26 February 2026
