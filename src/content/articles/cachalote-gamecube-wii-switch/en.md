---
title: "Free Cachalote app runs GameCube and Wii games as native code on modified Switch consoles"
description: "The unofficial program converts each game before it starts instead of emulating it. It contains no games, and its developer warns users to expect faults."
cover: "/images/library/lib-gaming-wii/cover.webp"
coverAlt: "Nintendo Wii console with its controllers"
coverCredit: "Photo: Matthew Paul Argall / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Wii_Video_Game_Console_Pal.JPG"
tags: [it-news, modding, gaming]
date: 2027-01-01 07:11
image: /articles/cachalote-gamecube-wii-switch/share.jpg
---

A free program called Cachalote runs GameCube and Wii games on modified Nintendo Switch consoles, many of them at full speed. Version 0.1.2 came out on December 29, 2026, Notebookcheck reported. The developer, known as Olmectron, describes it as young software in which faults are to be expected.

Cachalote is unofficial and has no connection with Nintendo. It includes no games, no keys and no Nintendo files. The project says it may be used only with copies of games that the user owns.

## Translation instead of emulation

Most programs that run old console games are emulators. They imitate the old processor and translate its instructions while you play. That costs a lot of computing power, and the Switch uses a mobile chip from 2017.

Cachalote uses static recompilation. It reads the whole game first and translates it into code that the Switch processor understands. The game starts only after that. The work is done once, in advance, so more power is left for the game itself.

According to the developer, this takes one or two seconds for most titles and four to six seconds for Wii U games.

## What runs and how fast

Screenshots published by the developer show these results on the first Switch:

- **Metroid Prime:** 60 fps
- **F-Zero GX:** 60 fps
- **Resident Evil 4:** 30 fps

The developer says that nearly all GameCube and Wii games reach 60 fps in handheld mode, although some need the console to be overclocked. This is the developer's own claim. Users have already reported exceptions. Tony Hawk 4 ran slowly for one of them, and Ultimate Spider-Man did not load for others.

Support for the Wii U is only beginning, and just a few games work. On the Switch 2 the program is marked as experimental. Save states, cheats and online multiplayer are missing.

## Open code

The source code is public under the EUPL 1.2 license, an open-source license created by the European Commission. Anyone can read the code, check it and build on it. Notebookcheck also noticed that the project history names the AI model Claude as a co-author.

Static recompilation has become popular among fans of older games in recent years. Earlier projects usually dealt with a single game, and volunteers spent months adapting it. Cachalote tries to do the conversion automatically for a whole library, which explains why results differ from game to game.

## The risks

The program works only on a console with modified system software. That step has consequences, no matter what you run on it afterward.

- **Warranty and account:** Nintendo does not allow such changes. It can block a modified console from its online services.
- **Data:** the developer advises backing up the memory card and saved games first, and gives no warranty.
- **Law:** rules on copying games you own differ from country to country. Downloading games from the internet without permission is illegal.

## What it means for you

If you only want to play the classics, the simplest way is the official one. Nintendo offers a selection of GameCube games to subscribers on the Switch 2, and Metroid Prime has an official remastered version for the Switch.

Cachalote is mainly interesting as a technical project. It shows that a weak mobile chip can handle games from stronger home consoles when the translation is done beforehand. At version 0.1.2, it is still a test and not a finished product.

Source: [Notebookcheck](https://www.notebookcheck.net/Free-app-runs-GameCube-and-Wii-games-on-a-hacked-Nintendo-Switch-many-of-them-at-full-speed.1492218.0.html), [Cachalote on GitHub](https://github.com/Olmectron/cachalote)
