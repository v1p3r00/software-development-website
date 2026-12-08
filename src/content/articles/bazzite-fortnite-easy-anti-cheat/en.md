---
title: "Bazzite ships a quick update for Fortnite and Easy Anti-Cheat v2"
description: "The gaming distribution improved support for the Fortnite Linux beta."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, gaming, distros]
date: 2026-12-04 15:45
---

Bazzite, the gaming-focused Linux distribution from the Universal Blue project, shipped a quick update on 3 December 2026 so that more players can run Fortnite. The release, called "The Fortnite Update", prepares systems for the Linux beta of Easy Anti-Cheat version 2. Liam Squires-Hand reported on it for GamingOnLinux on 4 December.

## Background

Fortnite has arrived on Linux as a beta, as GamingOnLinux reported earlier, though not yet on SteamOS. The game uses Epic's Easy Anti-Cheat, and its new Linux version has stricter requirements for the system it runs on. A commenter under the article notes that it is opt-in and needs TPM and Secure Boot.

## What the update changes

The main change is to the `ujust check-anticheat` command. It now checks the final requirements of the Easy Anti-Cheat Linux v2 beta, and it can add or remove the kernel arguments the anti-cheat needs with the `--set-kargs` and `--unset-kargs` options. The same check is available in the Bazzite Portal.

The release also fixes maximum screen brightness on the Legion Go 2 and the ASUS Ally X20 with kernel 7.3.x, updates the Nvidia driver to the latest version, and brings small AMD HDMI fixes in kernel 7.3.6, along with general package updates.

For now, the Bazzite team writes: "We recommend using the Epic Games Launcher AppImage at this time." GamingOnLinux notes that some handhelds may still have problems, because of kernel lockdown mode, while a fix is being worked on. Another release with Mesa 26.3.2 is expected to follow.

## What is and is not installed

Bazzite developer KyleGospo addressed a common worry in the comments: "EAC is not installed in any capacity." According to KyleGospo, Fortnite installs the anti-cheat itself on first launch and asks for a password. The Bazzite kernel did not need changes, because the distribution has supported Secure Boot since its first release.

The update shows how much work Linux distributions now put into matching the requirements of big multiplayer games. Anti-cheat software has long been the main reason popular competitive titles did not run on Linux.

Also reported by [Universal Blue forum](https://universal-blue.discourse.group/t/the-fortnite-update-bazzite-december-3rd-update/12831).

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/bazzite-linux-gets-a-quick-fortnite-update-release-to-support-easy-anti-cheat-v2/), 4 December 2026
