---
title: "BleachBit 5.1 beta adds a cookie manager and expert mode"
description: "The cleaner also supports more browsers."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, privacy]
date: 2026-02-20 01:45
---

BleachBit, the open source tool for freeing disk space and removing traces of use, has released a beta of version 5.1.0 with a cookie manager and a new expert mode. OMG! Ubuntu reported the beta on 19 February 2026. Builds are available for Windows and Linux, with official packages for Ubuntu 25.10 and Fedora 43.

## Cookie manager

The new cookie manager lets users choose which cookies to keep before BleachBit cleans Chromium-based and Firefox-based browsers. That way a user can stay logged in to a few chosen sites while clearing the rest. It works with HTTP and HTTPS cookies. Data in localStorage is not handled the same way yet, but those files can be protected with the keeplist.

## Expert mode

Expert mode is a new switch in Preferences. When it is off, some cleaning options can only be previewed, not run, and custom deletion paths are blocked. The release announcement describes the change as part of "broader safety improvements and stronger guardrails".

## More cleaners and renames

BleachBit 5.1 can now clean the Zen browser and Chromium Flatpak builds, including ungoogled Chromium. It can also clear LibreOffice's list of recent documents without touching the documents. For Chromium it adds the Network Persistent State, DawnCache, GrShaderCache, GraphiteDawnCache and Code Cache data types. Cleaning the Sync option now warns that web apps will be deleted.

"Overwrite free space" is renamed to "wipe empty space", and "whitelist" becomes "allowlist". The old command line flags and cleaner IDs still work. Info bars replace some modal dialogs, and after an interrupted wipe BleachBit offers to remove leftover temporary files at the next start.

On Linux the beta adds fstrim support when wiping partitions, fixes the pacman cache cleaner, hides the pacman and Snap cleaners on systems that do not use them, and fixes cleaning of KDE 6 staterc files. It also fixes a bug where shredding a file could destroy data that was still reachable through hard links to the same content.

## A beta warning

The project is clear that this is test software. "It will be buggy (and could wipe something you didn't tell it to, or fail to wipe something you did, etc)," the announcement says. Users who rely on BleachBit for routine cleaning may want to wait for the stable 5.1 release.
Also reported by: [BleachBit](https://www.bleachbit.org/news/bleachbit-510-beta)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/bleachbit-beta-cookie-manager-expert-mode), 20 February 2026
