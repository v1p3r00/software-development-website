---
title: "Sublime Text 4213 switches plugins to Python 3.14"
description: "The build also adds a rewritten C# highlighter and file icon themes."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, dev, apps]
date: 2026-09-21 20:15
---

Sublime HQ has released Sublime Text build 4213, the first major update to the code editor since May 2025. The biggest change is under the hood: plugins now run on Python 3.14 by default instead of Python 3.8. OMG! Ubuntu covered the release on 21 September 2026.

## Python 3.14 for plugins

Sublime Text's plugin system is built on an embedded Python runtime. Python 3.8 reached end of life in 2024, so the move to 3.14 gives plugin authors a current language and standard library. The old Python 3.3 host is still shipped but is disabled by default, and the developers say it will be removed in a future build. Plugins that still depend on it will need updates.

## Editor features

Build 4213 includes a rewritten C# syntax definition, which should give more accurate highlighting for modern C# code. File icon themes can now be defined in JSON, so packages can change the icons shown in the sidebar and tabs. A new `open_terminal` command opens a terminal in the current folder. Scope selectors gain a `>` operator to match only direct child scopes, which helps theme and syntax authors.

Undo history is no longer restored for a file after it has been changed outside the editor, which avoids confusing undo steps. The build also supports Git repositories that use reftables, and adds an `io_workers` setting to control background file input and output.

## Linux fixes

Linux users get a long list of fixes. They cover modal dialogs, dragging from Chrome into the editor, the primary selection clipboard, modifier keys that got stuck, alternate characters on KDE, dragging tabs under Wayland, and the PATH used when saving through pkexec or gksudo.

## How to get it

On Ubuntu and other Debian-based systems, Sublime Text can be installed from a DEB package or from the official APT repository, which delivers updates automatically. There is also an unofficial Snap maintained by the Snapcrafters community, installed with `sudo snap install sublime-text --classic`. Sublime Text is free to evaluate, and a licence is needed for continued use.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/sublime-text-python-3-14-update), 21 September 2026
