---
title: "Hedgewars 1.1.0 arrives after years with a new map generator, Monarchy mode and Rust server"
description: "The free Worms style artillery game gets HiDPI graphics, a Qt6 interface, better computer opponents and a game server that lets players reconnect."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gaming PC setup with monitor, keyboard and speakers"
coverCredit: "Photo: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-news, gaming, open-source, strategy]
date: 2026-12-22 07:07
image: /articles/hedgewars-1-1-0/share.jpg
---

Hedgewars, the free and open source artillery game about fighting hedgehogs, has a new version after many years. GamingOnLinux reported the release of version 1.1.0 on December 21. It brings a new map generator, a new way to play against others and one experimental weapon, along with technical changes that make the game fit for current screens and systems.

## What kind of game it is

Hedgewars began as a clone of Worms. Teams take turns on a two-dimensional map and try to knock out the opposing hedgehogs with weapons that range from the ordinary to the absurd. The game's own description promises "pink hedgehogs with attitude" and battles "from the depths of hell to the depths of space". GamingOnLinux dates the game to November 2006, which makes it 20 years old.

## New content

- **Map generator:** a new option builds maps with the Wavefront Collapse method. It assembles the terrain from small pieces according to rules about which pieces may be next to each other.
- **Monarchy:** this is a new style of multiplayer game. The article does not explain its rules.
- **Sentry Bot:** a new weapon, still marked as experimental.
- **Computer opponents:** the AI handles more than ten weapons and game modifiers much better than before.
- **Extras:** there is a new hat, along with new graves and flags, and the game is available in Norwegian Bokmål.

## Sharper picture, new server

Both the game and its menus now fully support high resolution (HiDPI) screens, so text and buttons are no longer tiny on a 4K monitor. The menu program has been moved to Qt6, the current generation of that toolkit. The size of the in-game chat can be adjusted, and the on-screen displays have been improved.

The game server has been rewritten in Rust. It supports IPv6, stores replays and uses reconnection tokens, which are meant to let a player return to a game after the connection drops.

Version 1.1.0 can also join rooms created with version 1.0.0. That matters in a small community, because not everyone updates on the same day and Linux distributions often deliver new packages later.

## What it means for you

Hedgewars costs nothing and has a native Linux version. GamingOnLinux lists it as Playable on the Steam Deck. Because turns are taken one after another, it suits an evening with friends of very different skill levels, and the improved computer opponents help if you play alone.

Check the version number before you install it. The package in your distribution may still be 1.0.0, in which case the project's website is the place to look for the new release. If you have a 4K screen or a small high resolution laptop, the scaling support alone is a good reason to update. Treat the Sentry Bot as a test feature, and leave it out of games where the result matters to you.

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/classic-free-and-open-source-worms-clone-hedgewars-1-1-0-brings-major-new-features/)
