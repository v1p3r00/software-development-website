---
title: "Galagone tabletop arcade cabinet rotates its screen for vertical shooters and runs on an ESP32"
description: "Two makers built a 3D printed mini arcade whose 7-inch screen turns 90 degrees for games like vertical shoot'em ups, using a cheap stepper motor."
cover: "/images/library/lib-gaming-arcade/cover.webp"
coverAlt: "A row of arcade machines in a games hall"
coverCredit: "Photo: Arcade Perfect / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Retrovolt_Arcade_2017_-_Arcade_Machines_1.jpg"
tags: [it-news, maker, gaming, esp32]
date: 2026-12-08 07:01
---

Two makers have built a tabletop arcade cabinet that physically rotates its screen whenever a game needs a vertical display. The project, called Galagone, was created by Davide Gatti and Marco Prunca of Survival Hacking and featured by Hackaday on 7 December. It runs on an off-the-shelf 7-inch display module with an ESP32-P4 microcontroller and is published as an open project on GitHub.

Many classic arcade games, including most vertical shoot'em ups, were designed for monitors mounted in portrait orientation. Home recreations usually solve this by shrinking the image or adding black bars. Galagone turns the whole screen instead.

## How the rotation works

The screen sits on a motorised panel that turns 90 degrees. Horizontal games stay horizontal, but when a vertical shooter starts, the motor turns the screen into portrait mode. According to the project's GitHub page, the motor is a 28BYJ-48 stepper driven by a ULN2003 board, a combination Hackaday described as a "cheap stepper motor". Two microswitches act as end stops, and the exact horizontal and vertical positions can be fine-tuned from a calibration menu.

All wires between the base and the screen run through the central hole of the rotating gear, using flexible silicone wire.

## The hardware

At the heart of the cabinet is a Guition JC1060P470C board, which combines an ESP32-P4, an ESP32-C6 and a 7-inch display with a resolution of 1024 by 600 pixels. The ESP32-C6 handles Bluetooth and Wi-Fi, which allows an optional Bluetooth gamepad.

The controls include a joystick, Sanwa 24 mm buttons, coin and start buttons, and an EC11 rotary encoder that works as a spinner for games like Arkanoid. Power comes in through a USB-C socket at the back.

Most of the case is printed in PLA. The gears and other parts under mechanical stress are printed in ABS, and the rubber feet in TPU. As Hackaday summed it up, building one means "buying the parts, printing out the plastic, and putting it all together".

## What it plays

The software goes well beyond a single game. According to the GitHub page, Galagone supports PC Engine and TurboGrafx-16 games, Neo Geo titles such as Metal Slug, NES games through the nofrendo engine, classic horizontal and vertical arcade games, spinner games and even laserdisc games like Dragon's Lair and Space Ace. ROMs and other data are loaded from a microSD card.

A desktop tool called Galagone Maker, available for Windows, Mac and Linux, converts game files into the formats the firmware needs. The cabinet also has a "fair mode" that starts a random game after 30 seconds of inactivity in the menus.

Hackaday noted that the code is written for Arduino and partly in Italian. Version 1.0 of the software is dated 17 November 2026.

## Built on earlier projects

Galagone is the successor of two earlier Survival Hacking builds, the Galagino and the Spinnerino. The project is released under a Creative Commons BY-NC 4.0 license, which allows sharing and modification with attribution, but not commercial use.

The makers have published a long video about the build, in Italian:

[Galagone project video](https://www.youtube.com/watch?v=mdvo5AykCnc)

In the comments under the Hackaday article, one reader pointed out that the display module uses an early revision of the ESP32-P4 chip. the maker replied that it is hard to find 4:3 displays, so black bars on some games are a compromise.

## What it means for you

For anyone who wants a small retro arcade on the desk, Galagone shows how far a cheap microcontroller board has come: the ESP32-P4 can now run emulators for several consoles and arcade systems. Building one takes a 3D printer, some soldering and the patience to follow the documentation, and the license rules out selling finished units.

Source: [Hackaday](https://hackaday.com/2026/12/07/tabletop-arcade-flips-for-vertical-shooters/), [GitHub: Galagone](https://github.com/SurvivalHacking/Galagone)
