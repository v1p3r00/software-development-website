---
title: "Omarchy 4.6 adds more local AI and gaming tweaks"
description: "The Arch Linux based distribution also brings new apps."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros]
date: 2026-12-05 20:15
---

Omarchy 4.6 is out, and the Arch Linux based system adds more tools for running AI models locally, its own file manager and a set of gaming changes. Phoronix's Michael Larabel reported the release on 5 December 2026. Phoronix describes Omarchy as a distribution focused on local AI and a fast, modern desktop that covers everything from AI development to gaming. Its code lives in the omacom/omarchy repository on GitHub.

## Local AI in a box

The biggest theme of 4.6 is local AI. According to a preview by StarryHope, the command `omarchy models use best text` sets up a local language model, and `omarchy models use best image` does the same for a picture model. The models run in a Podman container without network access and open in Pi, a coding agent that now ships with Omarchy. Tailscale can share the models with other machines. New apps include Fantasi, which makes pictures, short videos and songs, and Flowtunes, which plays endless music.

Running these models needs capable hardware. StarryHope lists AMD Strix Halo or Strix Point, NVIDIA GB10 or Intel Arc B390 chips. When an AMD graphics card is detected, Omarchy now installs some ROCm libraries out of the box. Phoronix adds that the release supports NVIDIA RTX Spark and DGX Spark hardware, with the ASUS ProArt P14 and the Dell XPS 16 Creator Edition as the first laptops.

## Gaming and new apps

Omarchy 4.6 makes it easier to install the Epic Games Launcher with Easy Anti-Cheat v2, which Fortnite needs. Anti-cheat support of this kind requires Secure Boot, which stays optional. StarryHope's own tests were mixed: Fortnite crashed on an Intel N100 machine and, on a Dell XPS 13, within a minute or two of a match.

There is also Game Vibes, which Phoronix describes as a "little arcade" of games made with AI coding. It ships with four games, including Klondike solitaire. The new file manager, Folio, replaces Nautilus on every install. Google Chrome replaces Chromium as the default browser on new installs, while updated machines keep their current browser.

## Boot, security and hardware

The release adds its own boot splash and faster boot times. All new installs are now encrypted by default, with the disk password entered right under the splash screen. Laptop support improves for newer Intel and AMD models, Apple Silicon and Qualcomm Snapdragon X machines. The desktop moves to Hyprland 0.57. There is also a China edition with local customisations.

Omarchy can be downloaded from omarchy.org.

Also reported by [StarryHope](https://www.starryhope.com/linux/omarchy-4-6-whats-new/).

Source: [Phoronix](https://www.phoronix.com/news/Omarchy-4.6), 5 December 2026
