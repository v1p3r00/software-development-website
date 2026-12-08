---
title: "AppManager makes AppImages easier to install on Ubuntu"
description: "The GTK4 app mounts AppImages through uruntime, so libfuse2t64 is no longer needed."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, apps, open-source]
date: 2026-07-15 02:15
---

AppManager is a new open-source tool that makes AppImage apps on Linux behave more like apps on a Mac. OMG! Ubuntu reviewed it on 14 July 2026 and described it as a simple way to install, update and remove AppImages on Ubuntu and most other desktop distributions. The project is developed by Arnis K and published on GitHub as kem-a/AppManager.

## The problem it solves

AppImage is a popular way to ship Linux software as a single file that runs without installation. That convenience has a cost. A downloaded AppImage does not appear in the app menu, has no icon, does not update itself and is easy to lose in the Downloads folder. Recent Ubuntu releases also no longer ship FUSE 2, which many AppImages need to start, so users often have to install the libfuse2t64 package by hand.

## How AppManager works

AppManager is a GTK4 and libadwaita app. When a user double-clicks an .AppImage file, it opens a window in the style of macOS: drag the app icon onto an Applications folder and the installation is done. The file is moved to ~/Applications or another chosen folder, and a launcher and menu entry are created.

According to OMG! Ubuntu, the tool also offers:

- Starting AppImages without FUSE 2, through uruntime, a replacement AppImage runtime.
- Support for both SquashFS and DwarFS AppImages.
- Importing existing AppImages one by one or from a whole folder.
- Per-app settings for command-line arguments, portable home and config folders, $PATH, environment variables, icons and launcher keywords.
- Update checks against GitHub or GitLab releases, on a schedule if wanted, with zsync delta updates where an app supports them.
- An option to extract an app's contents for possibly faster start-up, at the cost of disk space. OMG! Ubuntu notes this step cannot easily be undone.
- A bundled command-line tool for installing and updating.

Uninstalling means selecting the app in AppManager and clicking "remove."

## Where it fits

OMG! Ubuntu tested AppManager on Ubuntu 26.04 LTS. The developer says it should work on almost any desktop Linux distribution, including older ones. It competes with tools such as Gear Lever and AppImageLauncher. The main difference, according to the review, is that AppManager does not require FUSE at all.

## Why it matters

Linux has three competing formats for distributing desktop apps outside the distribution's own packages: Flatpak, Snap and AppImage. Flatpak and Snap come with stores, updates and desktop integration built in. AppImage has relied on separate helpers for that. A polished tool that handles installation, updates and removal closes much of that gap for users who prefer single-file apps.

AppManager is available as a download from the project's GitHub releases page.

Also reported by [AppManager on GitHub](https://github.com/kem-a/AppManager).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/appmanager-appimage-installer-linux), 15 July 2026
