---
title: "GNOME Settings gets an option to choose the default terminal app"
description: "GNOME Settings has merged support for the Terminal Intent specification, so users can pick which terminal opens when apps launch one."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, linux, open-source, gnome]
date: 2026-12-20 07:04
image: /articles/gnome-settings-default-terminal/share.jpg
---

GNOME Settings, the control panel of the GNOME desktop, has merged support for the Terminal Intent specification. The change lets users choose which terminal emulator the system uses when it launches terminal applications, Phoronix reported on December 19, pointing to issue 278 of the This Week in GNOME newsletter. It closes a long-standing gap in the desktop's default apps settings.

## A setting that was missing for years

GNOME has long let users pick a default web browser, email client or image viewer under Settings, Apps, Default Apps. Terminals were not on that list. As OMG! Ubuntu explained in September, desktops currently find candidates for default apps through MIME types and URI scheme handlers declared in each app's .desktop file. A web browser declares that it handles web links, an image viewer declares that it opens image files. Terminal emulators handle neither, so there was nothing for the settings panel to list.

The result was that users who installed an alternative terminal, such as one of the many third-party terminal apps available on Linux, had no simple graphical way to make it the default. Launching a command-line program from the app grid or from a file manager would still open whatever terminal the desktop expected. Users have asked for a fix for years in GNOME's issue trackers and forums.

## How intents work

The new approach is built on application intents, a proposed freedesktop specification. As OMG! Ubuntu put it, "Where MIMEs describe data, the proposed intents will declare capabilities." Instead of saying which file types it opens, an app can declare that it is able to act as a terminal. The settings panel can then list all apps with that capability and let the user pick one.

According to Phoronix, the Terminal Intent specification is connected to Flatpak and is being respected by both GNOME and KDE developers. That matters because a shared specification means a terminal app only needs to declare the capability once to be recognized on different desktops. The same mechanism is also proposed for other kinds of apps, including file managers and calculators.

The feature was first teased in September by GNOME developer Ignacy Kuchciński on Mastodon. At the time OMG! Ubuntu wrote that the option would not be part of GNOME 51 but that "GNOME 52, out next year, might." The site also listed the remaining steps: the specification had to be published, GLib had to learn to read the declarations, and app developers had to add them to their apps. "Previous attempts at solving this have stalled out or required a rethink," the site noted.

## What comes next

With the Settings change merged, the option is expected to reach users with a future GNOME release, though Phoronix did not name a version. For the choice to be useful, terminal apps will also need to declare the new intent, so the list of available terminals will depend on how quickly app developers adopt it. Distributions will pick up the feature as they move to the GNOME release that includes it.

## What it means for you

If you use GNOME and prefer a terminal other than the one your distribution ships, you will be able to set it as the default in Settings, the same way you choose a browser. Until the new release reaches your distribution, the old workarounds still apply. Developers of terminal emulators should look at adding the Terminal Intent declaration so their apps appear in the new list on both GNOME and KDE.

Source: [Phoronix](https://www.phoronix.com/news/GNOME-Settings-Default-Terminal), [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/default-terminal-gnome-settings)
