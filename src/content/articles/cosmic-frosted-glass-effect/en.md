---
title: "COSMIC desktop previews a frosted glass effect"
description: "System76 shared images of the blur coming to its desktop."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, cosmic]
date: 2026-01-28 03:45
---

COSMIC, the desktop environment System76 develops for its Pop!_OS Linux distribution, is getting an optional frosted glass blur effect. OMG! Ubuntu reported on 28 January 2026 that the feature is planned for Epoch 2, the next major COSMIC release. The current release is Epoch 1, which shipped with Pop!_OS 24.04 LTS in December 2025.

## What it looks like

The effect blurs what sits behind semi-transparent windows, panels and other desktop elements, similar to the translucent surfaces on macOS, Windows 11 and some Linux desktops such as KDE Plasma. System76 founder and chief executive Carl Richell shared the first images on X. Michael Aaron Murphy from System76 later posted a closer screenshot in the comments of the OMG! Ubuntu article.

The images are design mockups that show the goal, not screenshots of a working build. OMG! Ubuntu wrote that it will be "a while longer" before the feature is finished.

## How it works

According to the report, System76's engineers chose the Dual Kawase blur, a technique commonly used in games. It is described as a "close approximation" of a Gaussian blur that is "more performant", meaning it uses fewer resources for a similar look. That matters because blur effects have to be recalculated whenever the content behind a window changes.

The work covers both the COSMIC desktop itself and its toolkit, which is based on Iced, a GUI library written in Rust. Code for the feature is already being written.

## Optional and adjustable

The frosted glass effect will be fully optional. Users will be able to adjust settings such as the strength of the blur and the level of transparency, or turn it off.

COSMIC is written in Rust and was built from scratch by System76 to replace the GNOME-based desktop Pop!_OS used before. Besides Pop!_OS, it is available in other distributions, and Ubuntu users can install it from a PPA. System76 has not given a date for Epoch 2.

Also reported by: [Carl Richell on X](https://x.com/carlrichell/status/2014754933170467129)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/cosmic-desktop-frosted-glass-effect), 28 January 2026
