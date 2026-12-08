---
title: "Canonical tests a Steam snap for ARM64 Ubuntu"
description: "It runs x86 games through FEX emulation."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, gaming, linux, arm]
date: 2026-01-09 06:15
---

Canonical has released an ARM64 build of its Steam snap for testing. OMG! Ubuntu reported on 9 January 2026 that the package lets Ubuntu users on ARM computers install Steam, even though Valve does not offer an official ARM version of its client.

## How it works

The snap bundles the regular x86-64 (amd64) Steam client together with FEX, an emulator that translates x86 code to run on ARM processors. Valve is funding FEX development for its upcoming Steam Frame VR headset, which uses a Snapdragon chip.

Alongside the Steam snap, Canonical is testing an ARM64 build of gaming-graphics-core24, a bundle that provides a matching Mesa graphics stack. Canonical distro engineer Mitchell Augustin posted the call for testing on the Ubuntu Discourse forum.

The snap is described as "experimental, comes without warranty or official support, and is provided on a best-effort basis". Problems should be reported to Canonical, not to Valve.

## Early results

Testing was done on an NVIDIA DGX Spark, a compact AI workstation whose base model costs about $3,000. On that machine, Cyberpunk 2077 ran at more than 200 frames per second with DLSS enabled through Proton. Counter-Strike 2 handled multi-hour sessions smoothly, and Portal 2 and DOTA 2 ran without major issues. OMG! Ubuntu noted that results on more modest ARM hardware will be lower.

## How to try it

Users who set up Steam earlier with the fex_autoinstall method should first remove it with `sudo apt remove steam-launcher`. The snap is installed with `sudo snap install --candidate steam`. It does not work on Apple Silicon Macs running Asahi Linux, because of their 16K memory page size.

## The bigger picture

Ubuntu has been investing in support for consumer ARM laptops and desktops. Valve, for its part, told The Verge in an interview that it hopes to bring SteamOS to ARM handhelds over time.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/steam-snap-arm64-ubuntu-gaming-performance), 9 January 2026
