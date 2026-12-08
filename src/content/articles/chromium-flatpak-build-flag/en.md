---
title: "Chromium adds a build flag for Flatpak packages"
description: "Google's Tom Anderson added enable_flatpak, which is off by default."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-08-28 02:15
---

Chromium, the open-source base of Google Chrome, has gained an option to build Flatpak packages. A new build flag, enable_flatpak, produces a .flatpak file instead of the usual .deb or .rpm packages. OMG! Ubuntu reported the change on 28 August 2026, crediting Phoronix.

## What the change does

The commit, written by Google's Tom Anderson, adds packaging scripts and the enable_flatpak flag, which is off by default. When it is turned on, the build also skips files that Flatpak handles itself, such as symlinks and desktop files. The resulting packages get the app IDs org.chromium.Chromium for Chromium and com.google.Chrome for Chrome builds. The change is in [Chromium's code review system](https://chromium-review.googlesource.com/c/chromium/src/+/8274810).

## Not a promise of official Flatpaks

The commit message is clear that this is "not a commitment to officially support Flatpak packages." Its stated goals are to "facilitate testing restricted sandboxing configurations" and to improve support for XDG portals. Flatpak apps run in a sandbox and use these portals to reach files, the camera, screen sharing and other system features through user-approved dialogs. Chrome has its own sandbox, and the two have not always fit together well, so being able to build and test Flatpak packages inside the project helps developers find and fix those problems.

## The situation today

Unofficial Chromium and Chrome Flatpaks already exist on Flathub. They are maintained independently by volunteers and built from source or repackaged, not by Google's infrastructure. OMG! Ubuntu considers it unlikely that Google will publish Chrome on Flathub itself, for the same reason it is not on the Snap Store: Google does not want a third party's infrastructure to slow down its updates, which matter for a browser's security.

## Why it matters

Flatpak has become the most common way to distribute desktop apps across Linux distributions. Better portal support in Chromium would benefit every Chromium-based browser shipped as a Flatpak, including Brave, Microsoft Edge and the existing community packages. It would also make sandboxed browsers work better with file pickers, screen sharing on Wayland and other features that often cause trouble today. Even without official packages, upstream testing of Flatpak builds is a step toward fewer Linux-specific browser bugs.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/chromium-adds-flatpak-packaging-support), 28 August 2026
