---
title: "Linux Mint 23 will fully support Wayland"
description: "Wayland is no longer experimental, and X11 stays supported alongside it."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros, desktop]
date: 2026-07-08 19:15
---

Linux Mint 23 will fully support Wayland. Clement Lefebvre, the project lead, announced in the Linux Mint blog's monthly news on 8 July 2026 that Wayland will no longer be considered "experimental" in the next version of the Cinnamon desktop. OMG! Ubuntu reported the news the same day.

## Both display systems stay

The key sentence in the blog post is: "In the next version of Cinnamon, both X11 and Wayland will be fully supported." Mint is not dropping X11, the older display system that most of its users still run. Instead, Wayland becomes an equal option.

Which session will be the default has not been decided. According to OMG! Ubuntu, Lefebvre wants Wayland to be considered for that role, but no timeline was set. Mint 23 is due around Christmas 2026.

## What was fixed

Cinnamon has offered an experimental Wayland session since 2023, but it had many rough edges. The blog post lists the work done since then:

- Correct placement of windows, applet popups and context menus.
- Focus-stealing prevention, so new windows do not grab the keyboard unexpectedly.
- Many crash fixes in Cinnamon, the Muffin window manager, cinnamon-session and Xwayland.
- Better support for multiple monitors and KVM switches.
- Hardware acceleration and full HiDPI support.
- "Window Progress", which shows progress such as a file copy in Nemo directly on the panel button.
- Apps launched as root through pkexec now run as native Wayland clients.

Other Cinnamon changes include a new cinnamon-list-windows command and support for systemd's graphical session target.

## Other news in the update

The same blog post reported a severe security flaw in Mint's update manager, tracked as CVE-2026-59159. Fixes were released three weeks earlier for all supported and end-of-life releases of Mint and LMDE. The project also improved system-wide SSH keyring support and fingerprint login in its Slick Greeter login screen, where touching the reader is now enough to sign in.

## Why it matters

Wayland is now the default on Ubuntu, Fedora and most major desktops, and X11 receives less and less development. Mint has been one of the last big distributions to keep X11 as its only fully supported session. Making Wayland a first-class choice gives Mint users access to features such as better HiDPI scaling and smoother multi-monitor setups, without forcing anyone to switch before they are ready.

Also reported by [Linux Mint Blog](https://blog.linuxmint.com/?p=5046).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/linux-mint-wayland-fully-supported), 8 July 2026
