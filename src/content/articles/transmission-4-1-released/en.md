---
title: "Transmission 4.1 adds sequential downloading and IPv6 trackers"
description: "The BitTorrent client also improves µTP performance."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source]
date: 2026-01-28 19:45
---

Transmission 4.1.0, a new version of the popular open source BitTorrent client, is out. OMG! Ubuntu reported the release on 28 January 2026. It is the first feature release since the 4.0 series and brings IPv6 improvements, sequential downloading, faster µTP transfers and updates to every one of its desktop, web and daemon interfaces.

## Networking and performance

Transmission 4.1 adds broader IPv6 support, including local peer discovery over IPv6, and dual-stack UDP trackers. µTP, the protocol many BitTorrent clients use to avoid clogging a home connection, is faster than in the 4.0.x series. The core library, libtransmission, uses less CPU and memory, and messages to peers are sent with lower latency. Web connections can now go through a proxy server, and a new `preferred_transport` option in the JSON settings file lets users choose between protocols.

## Sequential downloading

Users can now download a torrent's pieces in order, which helps when someone wants to start watching a video before the download finishes. For now the option is only available in the command-line tools and the daemon, for example with `transmission-remote --sequential-download`. There is no switch in the graphical apps yet. OMG! Ubuntu noted that sequential downloading can slow things down for everyone in a swarm when many peers request the same early pieces.

## Changes in the apps

The RPC interface that remote tools use to control Transmission now follows the JSON-RPC 2.0 standard. Transmission can verify a torrent after the download finishes and checks whether files exist after a torrent's location is changed. The compact view now shows the estimated time remaining.

The Qt client uses native system icons and follows Linux interface guidelines more closely. The GTK client uses native file chooser dialogs and works better with screen readers. On macOS, dark mode is improved and the app keeps the system from going to sleep during transfers. The web interface accepts torrents by drag and drop and supports long-press menus on touchscreens. The release notes also list many fixes for Windows, macOS and Linux.

## Getting it

Ubuntu includes an older version of Transmission when the "extended" selection is chosen in the installer. Version 4.1 is available as source code and installers from the project website. An unofficial Snap has 4.1.0 in its edge channel, while the unverified Flathub package had not yet been updated at the time of the report.

Also reported by: [Transmission 4.1.0 release notes](https://github.com/transmission/transmission/releases/tag/4.1.0)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/transmission-4-1-0-released), 28 January 2026
