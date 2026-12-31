---
title: "Niri 26.12 brings app shortcuts and animated workspace moves to scrolling Linux desktops"
description: "The window manager now supports system-wide app shortcuts, turns on 10-bit color automatically and fixes several graphics memory leaks."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-31 07:10
image: /articles/niri-26-12-released/share.jpg
---

Niri 26.12, a new version of the scrolling window manager for Linux, was released on December 29, 2026. It lets applications register shortcuts that work across the whole system, animates windows as they move between workspaces and repairs several leaks in graphics memory. Phoronix covered the release the next day.

Niri is a Wayland compositor, the program that draws windows on the screen and passes on keyboard and mouse input. Its trademark is the layout. Windows sit in columns on an endless strip that you scroll sideways, so opening a new window never shrinks the others.

## Shortcuts for apps and single keys

Applications can now ask for global shortcuts through the standard Linux portal. A voice chat program, for example, can offer a talk button that works while a different window is active. The user has to confirm the request in a dialog, which needs GNOME's settings program or version 2.2 of the DMS shell.

The release also separates pressing a key from letting it go. A single modifier such as the Super key can open the overview of all windows. Shortcuts are recognized better on keyboards with layouts other than US English, which helps users in Central Europe.

## Picture, recording and memory

- **Smoother moves:** windows that go to another workspace are animated
- **10-bit color:** switched on automatically if the screen and graphics card support it
- **Variable refresh rate:** can be limited to fullscreen windows, which suits games
- **Screen sharing:** a window that is recorded while out of view now runs at full speed. Earlier, niri slowed such windows to one frame per second
- **Privacy:** chosen windows can be hidden completely from a shared screen
- **Graphics memory:** several leaks have been fixed

Graphics tablets can now move and resize windows, and an active area can follow the window in use. Screenshot selections can be moved before they are saved.

## Remote access is only half done

Input from remote programs now passes through niri's shortcuts, so tools such as wayvnc can control the desktop properly. The official Remote Desktop portal, which many remote support programs use, is still not supported, Phoronix writes. Remote access works with tools built on the protocols of the wlroots library.

## What to check before updating

There is one change that can break a configuration. The entries `Super+Super_L` and `Super_L` now count as the same shortcut, so a file that contains both causes an error. The developers looked through 1,225 configurations published online and found none affected.

New accessibility shortcuts for switching between panels are not added to existing configurations. Anyone who wants them has to enter `Ctrl+Alt+Tab` and `Ctrl+Alt+Shift+Tab` by hand. Those who build niri themselves need at least Rust 1.88.

## What it means for you

If you already use niri, the update is worthwhile, above all if you share your screen or work on a tablet. Save a copy of your configuration file first. If you are new to it, install niri next to your current desktop and choose it on the login screen, so that you can return at any time. Expect to edit a text file, because niri is set up that way. If you depend on remote support software, test it before you switch.

Source: [Phoronix](https://www.phoronix.com/news/Niri-26.12-Released), [niri on GitHub](https://github.com/niri-wm/niri/releases/tag/v26.12)
