---
title: "GeForce NOW's Linux app leaves beta"
description: "After seven months, Nvidia officially supports Ubuntu 24.04 LTS and later and offers a Flatpak repository."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, linux, gaming, apps]
date: 2026-08-13 18:45
---

Nvidia's native GeForce NOW app for Linux has left beta. After seven months of public testing, the cloud gaming client is now a stable release with official support for Ubuntu 24.04 LTS and later, OMG! Ubuntu reported on 13 August 2026. Nvidia has also started distributing the app through its own Flatpak repository.

## What GeForce NOW does

GeForce NOW streams PC games from Nvidia's data centres, so players get the performance of GeForce RTX graphics cards, including ray tracing and DLSS, without owning the hardware. The library covers more than 4,500 PC titles that users already own on stores such as Steam. Until this app arrived, Linux users had to play through a web browser, with fewer features.

## From .bin file to Flatpak

During the beta, Nvidia offered the app only as a .bin installer. Now there is a dedicated Flatpak remote, and the app can be installed per user as com.nvidia.geforcenow with the flatpak command. Flatpak packaging makes installation and updates easier on many distributions, even though Nvidia officially names only Ubuntu.

Nvidia says feedback from the community during the beta led to improvements in "performance, stability and polish". Some changes on the server side apply to every platform. Nvidia says optimisations to DLSS Frame Generation make streamed games feel more responsive, even at 60 and 120 frames per second.

## Limits of the free tier

The free, ad-supported tier comes with restrictions. It offers only around 2,000 games, no ray tracing, sessions of up to one hour and a maximum resolution of 1080p. Paid tiers unlock more games, longer sessions and higher resolution and frame rates.

## One catch for Nvidia GPU owners

Nvidia advises users with Nvidia graphics cards to run the app in an Xorg session. That creates a problem on the newest Ubuntu release. Ubuntu 26.04 LTS with its standard GNOME desktop no longer offers an Xorg session, so these users cannot follow Nvidia's advice there without extra setup.

## Why it matters

Linux gaming has grown fast thanks to Valve's Proton and the Steam Deck, but some popular online games still do not run because of anti-cheat systems. Cloud streaming avoids that problem, because the game runs on Nvidia's Windows servers. A stable, officially supported client makes GeForce NOW a more serious option for Linux players who want to play those games or who have older hardware.

Also reported by [Linuxiac](https://linuxiac.com/geforce-now-linux-app-exits-beta-adds-flatpak-repository/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/nvidia-geforce-now-linux-stable), 13 August 2026
