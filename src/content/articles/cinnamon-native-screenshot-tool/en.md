---
title: "Cinnamon desktop gets its own screenshot tool"
description: "Linux Mint is replacing gnome-screenshot, which does not render window shadows on Cinnamon."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, desktop]
date: 2026-05-25 02:45
---

Linux Mint developers are building a native screenshot tool for the Cinnamon desktop. OMG! Ubuntu reported on 24 May 2026 that the new tool will replace gnome-screenshot, which Cinnamon currently uses. The code has already appeared in Cinnamon's GitHub repository.

## Why a new tool

gnome-screenshot comes from the GNOME project and does not fully fit Cinnamon. According to OMG! Ubuntu, it does not render the shadows of application windows when taking a screenshot of a single window on Cinnamon, and it can leave artefacts in the corners. The new tool is designed to "accommodate the differences between CSD (Client Side Decoration) and SSD (Server Side Decoration) windows," as Linux Mint put it. CSD windows draw their own title bars and borders, while SSD windows leave this to the window manager, and screenshot tools need to handle both correctly.

## Features

The Cinnamon tool can capture application windows with or without shadows. When shadows are off, it cleans up the corner pixels so that rounded windows do not show stray artefacts. It can also capture the full desktop, a specific monitor or a selected area, and it supports multiple monitors at once.

A built-in cropping tool with undo lets users trim a screenshot before saving it. The option to include the mouse pointer and the delay timer carry over from the old tool. A new setting opens the file manager after saving, with the new screenshot already selected. For scripts and keyboard shortcuts, the command line works "largely the same" as gnome-screenshot, so existing setups should keep working.

## When it arrives

The tool is expected to ship with the next major Cinnamon release, timed close to the next major Linux Mint version. That release is earmarked for the end of 2026 and will be based on Ubuntu 26.04 LTS. Linux Mint 22.3 came out in January 2026.

## Part of a broader trend

Linux Mint has been gradually replacing GNOME components with its own versions to give Cinnamon more consistent behaviour and to reduce dependence on decisions made upstream. The screenshot tool is a small piece, but it is something many users touch daily. For people who share screenshots of apps, the clean handling of window shadows and corners will be the most visible improvement.

Also reported by: [Cinnamon on GitHub](https://github.com/linuxmint/cinnamon)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/linux-mint-new-cinnamon-screenshot-tool), 25 May 2026
