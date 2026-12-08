---
title: "Modder builds a PS2 handheld on a custom mainboard after three years of work"
description: "A modder called tschicki moved six original PS2 chips onto his own mainboard, built a 3D-printed handheld around them and tested it for 1,000 hours."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Classic 16-bit video game console with controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-news, modding, hardware, retro-gaming]
date: 2026-12-08 07:03
---

A hobbyist known as tschicki has finished a handheld PlayStation 2 that runs on original Sony silicon mounted on a mainboard he designed himself. GamesRadar+ reported on the project on 7 December 2026, describing about three years of engineering and "thousands of hours of real-world testing" behind it.

The builder, who is named only as Patrick, sums it up in one line: "This is a PlayStation 2 portable designed from scratch."

## Background

Portable PS2 builds have been a long-running challenge in the console modding scene. Most handhelds that play PS2 games today run them in software emulation on ARM or x86 chips. This project takes the opposite route. It uses the chips from a real console, so games run on the same hardware they were written for.

According to Tom's Hardware, which covered an earlier stage of the build in May 2026, work started in 2022 and the project was made public later. The design files are published on GitHub, including the STL files for 3D printing, PCB schematics, FPGA code, firmware and a bill of materials.

GamesRadar+ notes that the reverse-engineered mainboard is presumably the first PS2 mainboard not made by Sony.

## How it is built

Six chips are taken from an original PS2, including the Emotion Engine CPU. Tom's Hardware lists them as the Emotion Engine, the Graphics Synthesizer, the BIOS chip, two RAM chips and the I/O processor, plus the audio processor, harvested from late slim models (SCPH-7900x or SCPH-9000x). To move the chips, Patrick built a homemade reflow oven.

The case was first modelled in clay and then 3D printed. The hardest part, per GamesRadar+, was a custom FPGA video processor that takes the picture from the Graphics Synthesizer and drives a five-inch IPS screen. Tom's Hardware gives the panel as 480x800 pixels at 60 Hz.

Other parts come from newer consoles:

- buttons from a PlayStation Vita
- speakers from a Nintendo Switch OLED
- a Switch Lite fan in a custom heatsink (per Tom's Hardware)

Controls run through a DualShock 2 emulator built on a Raspberry Pi Pico. Tom's Hardware reported two 5000 mAh batteries in the grips for up to 4.5 hours of play, and USB-C charging with USB Power Delivery.

On the software side the device boots into an interface based on the PS2BBL homebrew bootloader, with a custom on-screen menu for brightness, volume and graphics settings. It plays both PS1 and PS2 games from an SD card and stores saves using the open-source SD2PSX memory card emulator. A removable Wi-Fi adapter lets it go online: Patrick has used it to play EverQuest.

## Tested on the daily commute

The "thousands of hours" claim comes from real use. Patrick estimates that he has played 50 to 60 games on the device for a combined 1,000 hours, and that it has travelled over 40,000 km with him on his commute in the past year.

He is not done yet. GamesRadar+ reports that future versions might replace some of the original chips with FPGA equivalents, and swap the 16:9 screen for a 4:3 one that matches the aspect ratio of most PS2 games.

The build also reached a wider audience through a video by Tito Perez of the Macho Nacho Productions YouTube channel, titled "Custom PS2 Motherboard, NO EMULATION | PS2 Portable Pro".

## A warning to would-be copycats

Despite publishing everything, Patrick does not encourage others to follow. "I would highly recommend not to build one," he warns, "even if you know what you are getting yourself into." Tom's Hardware likewise described the build as suitable only for people with expert soldering and programming skills.

## What it means for you

For most players, cheaper routes to portable PS2 gaming remain emulation handhelds or a PC. The value of this project lies elsewhere. It documents the PS2 hardware in a way Sony never did publicly, and the open files give other modders a reference design. Anyone who owns a broken slim PS2 now has a published, tested path for turning its chips into a handheld, as long as they accept the soldering risk and the author's own warning.

Source: [GamesRadar+](https://www.gamesradar.com/hardware/modder-builds-the-worlds-greatest-ps2-handheld-after-3-years-of-engineering-and-thousands-of-hours-of-testing-i-would-highly-recommend-not-to-build-one/), [Tom's Hardware](https://www.tomshardware.com/video-games/handheld-gaming/enthusiast-crams-reversed-engineered-ps2-into-a-handheld-designs-custom-motherboard-bespoke-playstation-2-portable-pairs-modern-features-with-original-silicon), [GitHub: tschicki/PS2-Portable](https://github.com/tschicki/PS2-Portable)
