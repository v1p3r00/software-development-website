---
title: "mpv 0.42 plays DVD and Blu-ray menus"
description: "The player adds DVD menu navigation, HDMV and BD-J Blu-ray menus, DVD-Audio and HDR on Wayland."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, video-production]
date: 2026-11-05 18:45
---

The open-source media player mpv has released version 0.42 with support for DVD and Blu-ray menus, DVD-Audio and direct playback of disc images. Joey Sneddon covered the release for OMG! Ubuntu on 5 November 2026, noting that "mpv v0.42 is now able to navigate DVD menus".

## Disc menus at last

Menu support has long been one of the few things mpv users had to turn to other players for. Version 0.42 adds navigation of DVD menus and of both Blu-ray menu systems: the simpler HDMV menus and BD-J, the Java-based system used on many commercial discs. BD-J menus need Java installed.

The player also adds support for DVD-Audio, a higher-resolution audio disc format, and can now play `.iso` backups of DVDs and Blu-ray discs directly. As Sneddon put it, there is "no need to mount them first, which is neat."

## Faster streaming and Wayland work

A new network backend based on libcurl brings HTTP/2, HTTP/3 and connection reuse. Depending on the source, streams may start faster or play more smoothly. The `--tls-verify` option is now on by default, so certificate checks happen without extra configuration.

On Linux desktops, mpv adds Wayland session management. A window can be given a name with `--wayland-session=`, and a later window with the same name can take its place. Colour management on Wayland now works without Vulkan, and HDR colour-space signalling has been improved for direct DRM output.

## Other changes

The release notes list many more additions:

- support for YouTube's SRV3 subtitle format through the subrandr library
- Dolby Vision Profile 7 enhancement layer support in the gpu-next renderer
- MPEG-TS programs and HLS quality variants selectable as editions
- a floating on-screen controller layout using Microsoft's Fluent icons
- a right-click context menu, configured in a new `menu.conf`
- reworked terminal video outputs for sixel, kitty and tct
- a D3D11 render API backend for libmpv and an AMD Frame Rate Conversion filter
- rewritten audio drift compensation for display-sync mode

## How to get it

Linux distribution packagers need FFmpeg 6.1 and libplacebo 7.387.0 or newer to build it. Ubuntu 26.10 users can get a DEB package from the third-party Fruit APT repository, according to OMG! Ubuntu. Builds for other systems are linked from the project's GitHub release page.

For people who still keep a shelf of discs, or rip them to ISO files, the update removes a reason to keep a second player installed. mpv is widely used both on its own and as the playback engine inside other applications, so the new features will spread further as those projects update.

Also reported by [mpv on GitHub](https://github.com/mpv-player/mpv/releases/tag/v0.42.0).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/mpv-4-20-released), 5 November 2026
