---
title: "Fortnite is playable on Linux in beta"
description: "The Windows version runs through Proton, made possible by Easy Anti-Cheat for Linux v2. SteamOS is not supported yet."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Classic 16-bit video game console with controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-news, gaming, linux]
date: 2026-12-02 18:45
---

Fortnite can now be played on Linux in a beta, running the Windows version through the Proton compatibility layer. Epic Games made it possible with version 2 of Easy Anti-Cheat for Linux. Joey Sneddon reported on the beta for OMG! Ubuntu on 2 December 2026.

## How it works

Epic's announcement is direct: "Starting today, the Windows version of Fortnite is available on Linux through the Proton compatibility layer." There is no native Linux build. Players install the game through the Epic Games Launcher.

For years, Fortnite did not run on Linux at all, mainly because Epic did not enable its anti-cheat for Proton. The new Easy Anti-Cheat for Linux v2, which Epic announced in October, changes that, but it comes with strict requirements.

## Requirements

Secure Boot, TPM 2.0 and IOMMU must all be enabled. The Secure Boot keys have to be signed by the Linux distribution, not self-signed by the user. Players also need to run a couple of commands that create a GRUB settings file so the kernel starts with the options Easy Anti-Cheat v2 expects. Epic's support pages explain the setup.

These requirements are meant to make cheating harder by ensuring the system has booted in a known, trusted state. They also mean that many custom or older Linux setups will not qualify.

## Which systems

Maintainers of Bazzite, CachyOS, Fedora, Nobara, Omarchy and Ubuntu gave Epic feedback on the new anti-cheat. Ubuntu 26.04 LTS and newer should work. Bazzite released a quick update the next day to help its users meet the requirements.

SteamOS is the notable exception. It does not support Easy Anti-Cheat v2, so the beta will not run on the Steam Deck or Steam Machine until Valve adds support or works out an arrangement with Epic.

## Why it matters

Fortnite is one of the most played games in the world, and it was one of the biggest holdouts for Linux gaming. Its arrival, even in beta and with tight requirements, removes a common reason players gave for staying on Windows. It may also encourage other games that use Easy Anti-Cheat to enable it on Linux.

Also reported by [Epic Online Services](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/fortnite-for-linux-is-now-in-beta), 2 December 2026
