---
title: "Kagi's Orion browser reaches public beta on Linux"
description: "The privacy-focused browser was previously limited to Apple platforms."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, browsers, privacy]
date: 2026-03-16 05:15
---

Kagi's Orion browser has reached public beta on Linux. OMG! Ubuntu reported the release on 16 March 2026. Until then, Linux builds had only been available as alphas to paying Orion+ subscribers since January. The beta is now open to "(almost) anyone", in Kagi's words, and is free to download.

## A native WebKit browser

Orion is built on WebKit, the engine behind Safari, rather than on Chromium or Firefox. The Linux version is a native app made with GTK4, libadwaita and WebKitGTK, so it fits in with the GNOME desktop. OMG! Ubuntu compared it to GNOME Web, also known as Epiphany, which uses the same engine, but noted that Orion has a broader feature set in mind.

"We know many of you have been eagerly waiting for a chance to try Orion Browser on Linux," Kagi wrote in its newsletter.

## How to get it

The beta ships as a Flatpak built on the GNOME 49 runtime. The download link is in Kagi's Orion for Linux newsletter and in a pinned message in the #orion-linux channel on Kagi's Discord server. On Ubuntu, users install Flatpak support with sudo apt install flatpak and then install the downloaded file. The first install pulls in about 700 MB of runtimes, which other Flatpak apps can share.

The beta does not update itself, so each new build has to be downloaded and installed by hand.

## What works and what does not

In OMG! Ubuntu's tests on Ubuntu 24.04 LTS, most websites loaded, and basic tab management, bookmarks and saved passwords worked. Users can choose vertical, standard or compact tab layouts, and Focus Mode works, although leaving it turns vertical tabs back on.

Several parts are still unfinished:

- the address bar has no autocomplete or history suggestions
- Page Tweaks, which force colour schemes or remove elements on specific sites, are present but do not work yet
- the toolbar is crowded with icons and cannot be customised directly
- the Settings page was cut off on a Full HD laptop screen at 125% scaling

OMG! Ubuntu called it an "early beta" meant for testing and bug reports rather than daily use. Feedback goes to orionfeedback.org.

## Business model

Orion is free to use. An optional Orion+ subscription helps fund development, unlocks test builds and gives subscribers more say in the browser's direction. The browser is not fully open source, although Kagi has published some components on GitHub and says more will follow.

## Why it matters

Almost all Linux browsers are based on Chromium or Firefox. A second serious WebKit option, from a company known for its paid, ad free search engine, adds real choice for users who want an alternative to the two main engines.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/orion-for-linux-beta-release), 16 March 2026
