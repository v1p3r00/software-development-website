---
title: "Steamgrator puts a Steam client on hacked Switch 2 consoles"
description: "The homebrew app signs in to Steam, downloads games and syncs saves. Windows games need a separate Wine port, and Nintendo may ban consoles that run it."
cover: "/images/library/lib-gaming-switch-2/cover.webp"
coverAlt: "Nintendo Switch 2 console"
coverCredit: "Photo: Kyu3a / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_-_1.jpg"
tags: [it-news, gaming, modding]
date: 2026-12-28 07:15
image: /articles/steamgrator-switch-2-steam/share.jpg
---

A homebrew program called Steamgrator brings a Steam client to modified Nintendo Switch 2 consoles. Its developer, Marcus André, known online as marcussacana, released it on GitHub on December 26, 2026, Notebookcheck reports. Windows games can run on the console itself with the help of Wine, although demanding titles will struggle.

## What the app does

You sign in by scanning a QR code, as in Steam's own mobile sign-in. After that the app shows your library, downloads games and syncs achievements and cloud saves.

Steamgrator does not run Windows games by itself. That job belongs to a separate port of Wine, a program that translates Windows software for other systems. If the Wine file is missing, the app can still sign in and download games, but it cannot start them.

## A helper program for the PC

The project also includes an optional program for a PC on the same network. It has three uses:

- It gives the console internet access when the console can only reach the local network.
- It copies games that are already installed on the PC, so they do not have to be downloaded again.
- It offers a "Play from PC" mode, in which the game runs on the console and reads its files from the computer.

According to the project page, the helper only reads games and never changes or deletes them. It has no password, however. Any device on the same network can use it, so the developer warns against running it on public networks.

## How well it runs

Do not expect the speed of a gaming PC. The developer says games that put a heavy load on the processor will have trouble, but reports Dark Souls 3 running at 30 frames per second. This figure comes from the developer, and we found no independent test of it.

There are early bugs too. One tester ran into Steam's limit on sign-in attempts, because the app signs in again every time it restarts. A fix is in progress.

## Not everything is open source

The app and the PC helper are published under the MIT licence, and Wine is under the LGPL. The precompiled Steam library that comes with the app is an exception, because its source code is not public. You have to trust that part without being able to check it, which matters for a program connected to your Steam account.

## The risks

Steamgrator needs a Switch 2 that can already run homebrew, which means software that Nintendo has not approved. The developer advises ordinary users to wait for proper setup guides, because a wrong setup could get the console flagged. Notebookcheck adds that homebrew may void the warranty and could lead to a ban from Nintendo's online services.

The app joins a growing list of Switch 2 experiments. Earlier in December a developer showed [the PS4 game inFAMOUS Second Son running on the console](/articles/infamous-second-son-switch-2-homebrew/).

## What it means for you

If your Switch 2 is unmodified, nothing changes. Valve and Nintendo have not announced a Steam app for the console, and this project will not work on it.

If you already use homebrew, wait for a few updates and for guides from people who have tested them. Keep the PC helper on your home network and close it when you are not using it. Anyone who mainly wants to play a Steam library on the move is better served by a handheld PC such as the Steam Deck, where it works without the risk of a ban for modifying the device.

Sources: [Notebookcheck](https://www.notebookcheck.net/Steamgrator-brings-a-native-Steam-client-to-hacked-Nintendo-Switch-2-consoles-with-Windows-games-running-through-Wine.1488886.0.html), [Steamgrator on GitHub](https://github.com/marcussacana/Steamgrator-Switch)
