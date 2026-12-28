---
title: "Kevin Noki is rebuilding the Portable 64 laptop around a real Commodore 64 board"
description: "The first Portable 64 ran an emulator on a Raspberry Pi. The new version uses a restored C64 mainboard and keyboard, and battery power is the hard part."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum home computer with its peripherals"
coverCredit: "Photo: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-news, maker, retro]
date: 2026-12-28 07:00
image: /articles/portable-64-real-hardware/share.jpg
---

Kevin Noki, the maker behind the laptop-style Commodore 64 known as the Portable 64, is building a new version around original hardware. Hackaday reported on the project on December 26, 2026. The first machine only imitated a C64 in software. The second one gets a restored C64 mainboard and an original keyboard.

https://www.youtube.com/watch?v=aD8qVpBIjtw

## What the first version was

The original Portable 64 appeared about a year ago. It asked what a portable Commodore from the 1980s might have looked like, and borrowed its general shape from the Macintosh Portable, with styling closer to the familiar "breadbin" C64.

Inside, it was a modern computer. A Raspberry Pi 5 ran VICE, a widely used C64 emulator. The case was 3D printed in several parts, which were glued together and reinforced with metal dowels. The keyboard was custom as well, with its own circuit board, 3D-printed keycaps and a Raspberry Pi Pico to read the keys.

That approach had a price. Original C64 accessories could not simply be plugged in, and cartridge support was dropped. The finished machine is now on display at the Computer Museum Cologne.

## What changes now

The rebuild starts from the other end. Noki has restored a C64 mainboard and a matching keyboard, and the portable case will have to be designed around them. Using the real keyboard also removes one of the more laborious jobs of the first build, because no keys have to be made from scratch.

With an original board, games and programs run on the chips they were written for. An emulator recreates the behaviour of those chips in software.

## Power is the difficult part

A Raspberry Pi suits battery operation well, because it runs from a single low voltage. The C64 was designed for a mains power supply and needs several different voltages. Hackaday describes getting all of them from a portable power bank as the main challenge, and mentions that smoke was involved along the way.

This is a common obstacle in portable conversions of old computers. Each voltage has to be generated separately and kept stable, and a mistake can destroy chips that are no longer made.

## What comes next

The project is still in progress. Noki hints that the result will be something other people can build themselves. The article gives no completion date, parts list or price, so it is too early to order components.

## What it means for you

If you mainly want to play C64 games on the move, the route of the first version is still the simpler one. A Raspberry Pi with VICE needs no vintage parts and runs from an ordinary USB power source.

If you have an original C64 in a drawer, this project is worth following for its power supply. Treat old boards carefully in the meantime. Check the output of any power supply with a multimeter before you connect it, and do not test a home-made battery circuit on a working mainboard first.

Sources: [Hackaday](https://hackaday.com/2026/12/26/portable-64-is-getting-real-hardware/), [Hackaday, first version, 2025](https://hackaday.com/2025/12/15/building-a-commodore-64-laptop/)
