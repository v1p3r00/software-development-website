---
title: "IntelliJ 2026.1 uses native Wayland by default"
description: "JetBrains switches its IDEs away from XWayland on Linux."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, developer-tools, wayland]
date: 2026-02-04 18:45
---

JetBrains will run its IntelliJ-based IDEs natively on Wayland by default starting with version 2026.1. OMG! Ubuntu reported the change on 4 February 2026. It affects IntelliJ IDEA, PyCharm, WebStorm and the other IDEs built on the IntelliJ platform when they run on a Linux desktop that uses Wayland.

## What changes

Until now, the IDEs have run on Wayland desktops through XWayland, a compatibility layer that lets older X11 applications work under Wayland. From 2026.1 the JetBrains Runtime uses a new "auto" setting for its window toolkit. According to the JetBrains platform blog, the launcher passes `-Dawt.toolkit.name=auto`, which uses the native Wayland toolkit if a connection to the Wayland display succeeds and falls back to the X11 toolkit otherwise. On desktops without Wayland nothing changes. The switch arrives first in the 2026.1 Early Access Program builds.

JetBrains first previewed native Wayland support in 2024. Since then the company has worked on stability, drag and drop and input method support. Making it the default is meant to get more Linux users to try the mode and report problems.

## Known limitations

"Wayland differs profoundly from X11 in several technical ways," JetBrains wrote. Under Wayland the desktop, not the application, decides where windows appear. As a result, some windows and dialogs such as Project Structure may not be centred or may not reopen in their previous position. The startup splash screen is gone because it cannot be reliably centred. Some popups, such as Search Everywhere, cannot move outside the main window, and window decorations may not fully match the desktop theme. Remote Development mode does not switch to native Wayland automatically yet.

## How to switch back

Users who run into problems can return to the X11 backend. In the IDE, open Help, then Edit Custom VM Options, add `-Dawt.toolkit.name=XToolkit` and restart.

Also reported by: [JetBrains Platform Blog](https://blog.jetbrains.com/platform/2026/02/wayland-by-default-in-2026-1-eap/)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/intellij-native-wayland-support-2026-1), 4 February 2026
