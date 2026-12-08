---
title: "KeePassXC 2.8 moves to Qt6 and auto-types on Wayland"
description: "The password manager also adds fingerprint unlock."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, security, open-source]
date: 2026-10-22 20:45
---

KeePassXC 2.8.0, a major update of the open-source password manager, was released on 21 October 2026. The interface now uses Qt6, auto-type finally works on Wayland, and a new Quick Unlock option allows fingerprint login on Linux. OMG! Ubuntu covered the release a day later and called the features "long-awaited."

## Auto-type on Wayland

Auto-type fills in usernames and passwords by simulating key presses in another application. It has been one of KeePassXC's most used features, but on Linux it only worked under X11. Wayland, the display system now used by default on most distributions, isolates applications from each other for security, so one program cannot simply send keystrokes to another. According to OMG! Ubuntu, that meant auto-type "wasn't an easy-add."

KeePassXC 2.8 solves this through XDG Desktop Portals, the standard way for Wayland applications to ask the system for extra permissions. The AppImage version uses `systemd-run` where available so that Wayland auto-type works on both GNOME and KDE.

## Qt6 and fingerprint unlock

The main interface has been ported from Qt5 to Qt6. OMG! Ubuntu says there is "no dramatic change to the way that KeePassXC looks and behaves," though text may look sharper on high-resolution screens.

Quick Unlock lets users unlock a database with a fingerprint through PolKit, so the master password does not have to be typed again in every session.

## Other changes

- databases can be opened from remote locations such as WebDAV
- an experimental AppImage for Arm64 (Aarch64) systems
- configurable keyboard shortcuts
- generation of RSA, ECDSA and Ed25519 SSH keys
- the Proton Pass importer now handles Wi-Fi entries and SSH keys
- fixes for freezes on systems with fewer than two CPU cores

The release also contains further bug fixes and security patches, listed in the [release announcement](https://keepassxc.org/blog/2026-10-21-2.8.0-released/).

## How to install

KeePassXC is available from the official download page, the project's PPA for Ubuntu and Flathub, and the team says the PPA and Flathub builds are fully supported. The team also maintains a Snap package but does not fully support it and recommends the Flatpak because of its sandboxing.

For Linux users who switched to Wayland, auto-type was often the main reason to keep an X11 session around. With 2.8 that reason is gone.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/keepassxc-2-8-auto-type-wayland), 22 October 2026
