---
title: "Ubuntu Touch 24.04-2.0 adds printing and notch support"
description: "The browser engine jumps from Chromium 87 to 131."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, mobile, open-source]
date: 2026-07-28 18:15
---

UBports has released Ubuntu Touch 24.04-2.0, a new version of the community-run mobile operating system based on Ubuntu. OMG! Ubuntu covered the release on 28 July 2026. The update adds support for screen notches, printing, a much newer web browser engine and a screenshot editor.

## Main changes

- Notch support: Phones with a camera cutout at the top of the screen, such as models from Fairphone and Volla, are now handled properly. The indicators in the top panel move around the notch.
- Printing: Printers can be set up under System Settings, Printing. A new Print app prints to wireless printers. Setup needs a few extra downloads, so an internet connection is required.
- Browser: The default Morph Browser moves from a Chromium 87 engine to Chromium 131. That should make modern websites and web apps load and work much better. Morph still has no hardware acceleration, so HD streaming from services like Netflix may not run well.
- Widevine: Installing the Widevine DRM module, needed by many streaming services, is easier. The module is not licensed or approved for Ubuntu Touch.
- Screenshots: The Lomiri shell has a new built-in editor for cropping, rotating and adjusting the colours of screenshots.
- OpenStore: Better support for older X11 apps.
- Keyboard: Many new emojis and variants.
- Network indicator: Wired connections now show up, which helps when a phone is docked to a monitor and keyboard.

## Why the browser was so old

UBports explained in a blog post the previous year that moving from Qt 5 to Qt 6 was difficult. A newer Chromium engine also needs more storage. The browser upgrade is one of the reasons for the higher system storage requirement in this release.

## Not every phone can update right away

Because the new version needs more system storage, not every device that runs 24.04-1.3 can upgrade at once. Fairphone 4 and 5, Volla phones and the Xiaomi Poco X can update. UBports says it is working to bring the update to as many devices as possible. Before installing 24.04-2.0, users should first install 24.04-1.4, a small bridge update that allows the root system partition to be resized.

## What comes next

UBports is working on rebasing Ubuntu Touch on Ubuntu 26.04 LTS. Ubuntu Touch began as Canonical's own phone project. After Canonical dropped it in 2017, UBports took it over and has kept it alive as a community project, mainly for users who want a Linux phone that is not based on Android.

Also reported by [CNX Software](https://www.cnx-software.com/2026/07/28/ubuntu-touch-24-04-2-0-updates-morph-browser-adds-notch-and-printing-support-and-more/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-touch-2404-2-update), 28 July 2026
