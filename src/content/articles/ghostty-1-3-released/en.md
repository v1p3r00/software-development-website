---
title: "Ghostty 1.3 adds scrollback search and scrollbars"
description: "The terminal can also notify you when a long process finishes."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, developer-tools]
date: 2026-03-10 23:15
---

Ghostty 1.3.0, a new version of the open source terminal emulator written in Zig, has been released. OMG! Ubuntu reported the release on 10 March 2026. It is the result of six months of work, with more than 2,800 commits from 180 contributors, and its headline features are scrollback search and native scrollbars.

## Search and scrollbars

Two of the most requested features have arrived. Users can now search the terminal's output with Ctrl+Shift+F on Linux or Cmd+F on macOS, and the shortcuts can be changed. In this release the search only matches text in the current viewport, not the full scroll history.

The project says search runs in "a dedicated search thread that operates concurrently with terminal I/O," so it does not slow down output. The thread stops when search is closed.

Ghostty also gains native system scrollbars, now enabled for all users. On Ubuntu they appear as overlay scrollbars that show only when the mouse is near.

## Other new features

- notifications when a command finishes, with options for sound, notification, delay and focus behaviour in the config file
- click-events, which let users move the cursor in a shell prompt by clicking, in Fish, Nushell, Zsh and other shells
- a more complete implementation of OSC 133, the escape sequences that mark prompts and command output
- reordering splits by drag and drop, on macOS for now, with GTK support planned

## Changes for Linux

The Linux version gets two finger swipe to switch tabs, new -e and --working-directory command line options, correct window centring with a custom size, support for GNOME's middle click paste setting and working XKB key mapping.

## Faster rendering

Beyond features, the release includes hundreds of performance fixes. Better I/O handling and a re-architected renderer cut the time the terminal is locked by two to five times, which helps keep output smooth under heavy load.

## How to install it

Ghostty runs on macOS, Linux and FreeBSD, but not Windows. On macOS there are official binaries with built in updates, also available through Homebrew. On Linux there are no official packages yet. Work is under way to add Ghostty to the Ubuntu archive, but it is unlikely to make it into Ubuntu 26.04 LTS. Until then, users can choose a community DEB, an AppImage, an unofficial snap, a community PPA (ppa:mkasberg/ghostty-ubuntu) for Ubuntu 24.04 and 25.10, or build from source.

## Background

Ghostty was created by HashiCorp co-founder Mitchell Hashimoto and reached version 1.0 in December 2024. It aims to be fast and feature rich while using each platform's native interface, GTK on Linux and SwiftUI on macOS.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ghostty-1-3-terminal-brings-big-new-features), 10 March 2026
