---
title: "GNOME 50 drops Google Drive access in Files"
description: "The toggle that mounted Google Drive in Nautilus is gone, while mail, calendar and contacts still sync."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, gnome]
date: 2026-03-31 02:15
---

GNOME 50 no longer lets users mount Google Drive in the Files app. The option to browse Drive from the Nautilus sidebar through GNOME Online Accounts is gone, and the reason is an unmaintained library. OMG! Ubuntu reported the change on 30 March 2026. It will affect everyone who upgrades to Ubuntu 26.04 LTS, which ships GNOME 50.

## What has changed

Users can still sign in to a Google account in GNOME Online Accounts for mail, contacts and calendar. The "Files" switch that added Google Drive to Nautilus has been removed. In the Ubuntu 26.04 beta the switch may still appear, but it does not work: opening Drive in Nautilus shows an "Unable to access" error. Updated packages that hide the switch are rolling out to Ubuntu's development builds.

Earlier GNOME versions, including the one in Ubuntu 24.04 LTS, still support Drive. Users who upgrade from 24.04 to 26.04 will lose the integration.

## The cause: libgdata

GNOME's Drive support relied on libgdata, a library that connects GNOME applications to Google's APIs. It has had no active maintainer for almost four years. In December 2022 GNOME developer Michael Catanzaro asked for volunteers and warned that integrations would stop working if nobody took it on. Nobody did.

In 2025 GVFS, the layer that gives Nautilus access to remote storage, dropped its dependency on libgdata. The GVFS developers wrote that libgdata was "unmaintained and the only thing keeping libsoup2 in GNOME." The old libsoup2 HTTP library is itself unmaintained and has known security vulnerabilities, according to the Debian security tracker. Removing it was a security decision.

## No easy way back

On the GNOME Discourse forum, GNOME developer Emmanuele Bassi confirmed that the feature is "no longer supported" and suggested that anyone who wants it back contact the GVFS maintainer. Catanzaro added: "It's been so long that libgdata is now archived, so you cannot contribute even if you want to. Oh well." Bringing the feature back would likely require a fork of libgdata. No official replacement is planned, and Google does not offer a native Drive client for Linux.

## What to use instead

The simplest alternative for now is rclone. The command-line tool is available in Ubuntu's repositories, can mount Google Drive as a local folder and needs a one-time setup outside GNOME Online Accounts. Graphical front ends for rclone exist for users who prefer not to use the terminal.

## Why it matters

Google Drive in the file manager was one of the conveniences that made GNOME feel integrated with everyday cloud services. Its removal shows the cost of relying on volunteer-maintained libraries: when nobody maintains a component, it eventually becomes a security risk and has to go.
Also reported by: [GNOME Discourse](https://discourse.gnome.org/t/google-drive-in-gnome-50/34417/2)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/google-drive-not-working-nautilus-ubuntu-26-04), 31 March 2026
