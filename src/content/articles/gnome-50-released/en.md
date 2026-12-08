---
title: "GNOME 50 is out with VRR and fractional scaling on by default"
description: "It also adds wider parental controls and GPU-accelerated remote desktop."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, gnome]
date: 2026-03-18 18:45
---

GNOME 50, codenamed "Tokyo", has been released. OMG! Ubuntu covered the release on 18 March 2026. The new version turns on variable refresh rate and fractional scaling by default, expands parental controls and brings GPU accelerated remote desktop sessions. It is also the first GNOME release without an X11 session.

## Named after GNOME Asia

The codename comes from Tokyo, the host city of the GNOME Asia Summit 2025. GNOME names each major release after the location of a community event.

## Wayland only

GNOME 50 removes the X11 session entirely. Users can no longer log into GNOME on X.org, even if they install it manually. Applications written for X11 still run through XWayland, which is included. The X11 session had already been disabled by default in GNOME 49, so this release completes a long transition.

## Display and remote desktop

Variable refresh rate, which matches the screen's refresh rate to the frame rate of games and video, is now on by default. So is fractional scaling, which lets users pick sizes such as 125% or 150% on high resolution screens instead of only whole steps. Remote desktop now supports GPU accelerated sessions, which should make remote work smoother.

## Parental controls and accessibility

Parental controls gain daily screen time limits and bedtime schedules that lock the session at a set time. For accessibility, a new Reduced Motion setting cuts down on animations, and the Orca screen reader has been revamped.

## App updates

- Document Viewer, now called Papers, gets ink and free text annotation tools
- Files, the file manager formerly known as Nautilus, generates thumbnails faster
- Calendar shows event attendees
- a power profile indicator appears in the top bar

GNOME 50 also ships with GTK 4.22.

## Where it will appear

GNOME 50 is the desktop of Ubuntu 26.04 LTS, due in April 2026, so many Ubuntu users will run it for years. Fedora 44, then in beta, also uses GNOME 50. Rolling release distributions such as Arch Linux can start packaging it now.

## Why it matters

Dropping X11 is the most significant change in this release. Most users will not notice, because Wayland has been the default for a long time and XWayland keeps old apps working. Users who depend on X11 only tools, such as some screen sharing or automation utilities, will need to check them before upgrading, especially when moving to a long term support release like Ubuntu 26.04.
Also reported by: [GNOME release notes](https://release.gnome.org/50/)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/gnome-50-released), 18 March 2026
