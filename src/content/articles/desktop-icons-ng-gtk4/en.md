---
title: "Ubuntu's desktop icons extension finishes its GTK4 port"
description: "DING 51.0.0 also adds early support for GNOME 51."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, desktop]
date: 2026-07-20 01:15
---

Desktop Icons NG (DING), the GNOME Shell extension that Ubuntu uses to show icons on the desktop, has been ported to GTK4. OMG! Ubuntu reported on 19 July 2026 that the port landed in DING version 51.0.0, released in July 2026, along with early support for GNOME 51. Earlier releases in June had already fixed memory leaks and several usability problems.

## Why DING matters to Ubuntu

GNOME itself removed desktop icons years ago, arguing that the desktop should stay clean. Ubuntu wanted to keep them, so it ships DING as one of its default extensions. For many Ubuntu users, files and folders on the desktop are part of the everyday experience. Moving from GTK3 to GTK4 keeps the extension in step with the rest of GNOME, whose apps have used GTK4 for several years.

## What changed

- The right-click menu now has a "call out" shape, and the active desktop arrangement is marked with radio buttons.
- The dialog that appears when typing on the desktop to find a file has been redesigned.
- The "Open with" dialog no longer has a "Find new apps" button. On Ubuntu it opened GNOME Software, which is not installed by default.
- Clipboard checks now run in the background, so the right-click menu appears at once and the Paste option becomes available as soon as the check finishes. James Railton contributed to this change.
- Stacks, which group files of the same type, can now be opened and closed with the keyboard.
- Extracting archives on the desktop without the file-roller app works better. The .zst extension is now recognised as part of a double extension, so .tar.zst files extract cleanly.

## Memory fixes

The fixed memory leaks may be the most important change for some users. On computers with little RAM, some users switched DING off to save memory. OMG! Ubuntu suggests that this may no longer be necessary, although the author added that "time will tell." No measurements were published.

## When users will get it

GNOME 51 will ship in Ubuntu 26.10, which is due on 15 October 2026. Ubuntu 26.04 LTS users will not get the GTK4 port, because DING is shipped in the gnome-shell-ubuntu-extensions package and the port will not be backported. The newest version is available on the GNOME Extensions website, and it can be built from source, but system updates will overwrite a manually installed version.

## Context

Ubuntu's desktop team has spent the past few releases cleaning up long-standing issues in its default extensions, including the Ubuntu Dock and the tiling assistant. The DING update fits that effort: few new features, but a modern base and fewer resource problems.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-desktop-icons-extension-gtk4-port), 20 July 2026
