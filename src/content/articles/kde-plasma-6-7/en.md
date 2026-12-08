---
title: "KDE Plasma 6.7 adds per-monitor virtual desktops"
description: "The release also brings back the classic Oxygen theme, dedicated to Eric Laffoon."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, desktop, open-source]
date: 2026-06-16 16:45
---

KDE released Plasma 6.7 on 16 June 2026, and it finally delivers one of the desktop's oldest feature requests: each monitor can now show its own virtual desktop. OMG! Ubuntu reported that the release also revives the classic Oxygen theme and cuts compositor CPU use on Intel laptops.

## Per-monitor virtual desktops

Until now, switching virtual desktops in Plasma moved every screen at once. In 6.7, each connected monitor can switch independently, so one screen can stay on a reference document while another cycles through workspaces. OMG! Ubuntu describes it as one of KDE's "longest-standing" feature requests. The original bug report, number 107302, dates back to the KDE 3 era.

## Lower power use on Intel

KWin now enables hardware overlay planes by default on integrated Intel GPUs that use the i915 and Xe drivers. Full-screen direct scan-out is used only when it saves power. For CPU-rendered apps on high-resolution displays, compositor CPU use drops by up to 70 percent, which should help laptop battery life.

## Oxygen returns

The Oxygen theme from the KDE 4 era is back, updated for Plasma 6, along with the Air, KDE 4 Air and Horos wallpapers. Global themes now come in light, dark and twilight variants.

Plasma 6.7 also includes the first public release of Union, a theming layer meant to unify styling across Plasma, QtQuick and QtWidgets apps. For now it covers only QtQuick, looks like Breeze and is off by default.

## Other changes

- A microphone test button in the tray audio controls, with sensitivity adjustment and a short recording
- Flatpak apps running in the background appear in the system tray
- ICC colour profiles and HDR now work together, and AMD laptops can limit the red shift at low brightness
- Notifications slide in from the nearest screen edge
- A light and dark mode toggle in the Brightness and Colour applet
- Type-ahead file search on the desktop
- "Hide from Screencast" now also hides windows from screenshots
- Overview can switch desktops with the scroll wheel, touchpad or Page Up and Page Down
- Discover has redesigned app cards, a more visible Install button and an Installed page grouped by package type

## Dedication and availability

The release is dedicated to Eric Laffoon, a longtime KDE supporter who died in May 2026. KDE neon and rolling distributions such as Arch Linux should get Plasma 6.7 in the coming days. Kubuntu 26.04 LTS users can watch the Kubuntu Backports PPA in the coming weeks. The [full changelog](https://kde.org/announcements/changelogs/plasma/6/6.6.5-6.7.0/) is on KDE's site.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/kde-plasma-6-7-released), 16 June 2026
