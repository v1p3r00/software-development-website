---
title: "EarA controls Nothing and CMF earbuds on Linux"
description: "The open-source GTK4 app and CLI manage noise cancelling on Nothing Ear (a) and CMF Buds 2."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, audio]
date: 2026-10-30 05:15
---

A new open-source app called EarA lets Linux users control Nothing and CMF earbuds from the desktop, without reaching for the phone app. Joey Sneddon covered the app for OMG! Ubuntu on 30 October 2026.

## What it does

Nothing and its budget brand CMF sell wireless earbuds whose settings are normally changed through the Nothing X app on Android or iOS. EarA brings many of those controls to Linux. According to OMG! Ubuntu and the project page, it can:

- switch between noise control and active noise cancellation (ANC) levels
- turn personalised ANC, in-ear detection and low-latency mode on or off
- set gesture actions on supported models
- show the battery level of each earbud and the case
- use the Find My Earbuds function
- adjust sound with an 8-band equaliser, EQ presets and bass enhancement

There is also a command-line tool for people who prefer the terminal, which makes it possible to script changes, for example switching ANC mode from a keyboard shortcut.

## Supported earbuds

The developer, who publishes the project on GitHub as oneydef, has tested the Nothing Ear (a) and CMF Buds 2. A list of tested devices is kept in the project's repository. Other models that use the same Bluetooth protocol family should also work, but some settings depend on what each model's hardware supports.

## How to install

EarA is built with GTK4, the toolkit used by GNOME apps, so it fits in well on GNOME desktops such as Ubuntu's. It is available as a Flatpak on Flathub, as a DEB package for Ubuntu and as an AppImage. The AppImage is for 64-bit x86 computers only.

## Alternatives

EarA is not the only option. OMG! Ubuntu points to Budslink, also on Flathub, which supports Nothing and CMF earbuds as well as models from Apple, Samsung, Google, Redmi, OnePlus and others. EarA focuses on one family of earbuds and aims to cover its settings in more depth.

## Why it matters

Wireless earbuds increasingly rely on phone apps for basic settings, which leaves Linux desktop users with fewer options. Bluetooth audio itself works on Linux, but features such as noise cancelling modes and equaliser presets usually need the vendor's app. Community projects like EarA, which work out how the earbuds talk to their app, fill that gap. For people who use Nothing or CMF earbuds with a Linux laptop, it means they can change modes and check the battery without picking up the phone.

Also reported by [EarA on Flathub](https://flathub.org/en/apps/io.github.oneydef.eara).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/cmf-nothing-earbuds-linux-companion-app), 30 October 2026
