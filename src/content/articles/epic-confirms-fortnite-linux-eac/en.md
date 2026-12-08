---
title: "Epic confirms Fortnite is coming to Linux"
description: "Its rebuilt Easy Anti-Cheat v2 needs a signed kernel and TPM 2.0."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Black wireless game controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-news, gaming, linux]
date: 2026-10-23 02:15
---

Epic Games has confirmed that Fortnite is coming to Linux. The company made the announcement in a [news post](https://store.epicgames.com/news/epic-games-launcher-preview) about a preview of its new Epic Games Launcher, which now runs on Linux. Epic has not given a release date. OMG! Ubuntu reported the news on 22 October 2026.

## Anti-cheat was the blocker

Fortnite has long been one of the most requested games for Linux and the Steam Deck. The main obstacle was anti-cheat. Epic's own Easy Anti-Cheat has supported Linux and Proton for years, but Epic never enabled it for Fortnite, arguing that Linux made cheating too easy to control.

Alongside the launcher, Epic announced [Easy Anti-Cheat v2 for Linux](https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2), which Fortnite will require. It sets strict conditions on the system:

- a kernel signed with a well-known key, which Ubuntu's kernel meets
- kernel modules, such as Nvidia drivers, signed by a reputable party
- Secure Boot turned on
- IOMMU enabled in the BIOS
- a TPM 2.0 chip
- BPF LSM kernel security modules loaded
- kexec disabled

Epic suggests that players keep a separate boot entry with these settings and start it only to play protected games. The company says it is contacting Linux distributions about supporting the requirements.

## Native or Proton?

Epic has not said whether Fortnite will run natively or through Proton, the compatibility layer that runs Windows games on Linux. Kotaku suggested Proton, but Epic has not confirmed it.

## Not on the Steam Deck yet

The Steam Deck does not currently support the required security features. According to OMG! Ubuntu, Epic is working with Valve on that, but there is no timeline.

## The launcher preview

The new launcher is available as an AppImage for Ubuntu 22.04 LTS or later. It is light on features, though it includes a shopping cart. Some Linux users have reported problems, such as being unable to download Unreal Engine from inside the launcher, and the launcher drew sharp criticism from sites such as Techdirt and Kotaku.

## What it means

The requirements go far beyond what most Linux gamers use today. Many users disable Secure Boot to install Nvidia drivers or custom kernels. Fortnite on Linux will therefore work best on mainstream distributions with signed kernels and drivers, and a dual-boot style setup may be the price for it.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/epic-confirm-fortnite-linux), 23 October 2026
