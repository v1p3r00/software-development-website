---
title: "An ESP32 runs a clock with its numbers in alphabetical order"
description: "The modified IKEA clock uses stepper motors, Hall sensors for homing and NTP for the time."
cover: "/images/library/lib-maker-arduino/cover.webp"
coverAlt: "Several shields stacked on an Arduino board"
coverCredit: "Photo: Kushagra Keshari / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Multiple_shields_stacked_on_an_Arduino_board.jpg"
tags: [it-news, maker, electronics]
date: 2026-12-07 03:15
---

Torsten Martinsen, a member of the Hal9k hackerspace in Aalborg, Denmark, has built a wall clock whose numbers are sorted alphabetically instead of from 1 to 12. The idea came from an internet meme, and Hackaday wrote about the build on 6 December. "It was only a matter of time until one made it out of the digital and into the physical," the Hackaday article said.

## Danish alphabet, not English

The numbers follow the Danish spelling of one to twelve. That means the order looks random to anyone who does not speak Danish. The hour hand moves through this alphabetical order, while the minute and second hands still go round the dial in the usual way.

## From IKEA case to ESP32

The base is an IKEA PLUTTIS clock, which is no longer sold. Martinsen suggests the TALLSPARV as a similar model. Only the case and the hands of the original were kept. The analogue movement was replaced by a digital one controlled by an ESP32 microcontroller.

Each hand has its own stepper motor. The first 10 mm motors were too weak, so he switched to 20 mm ones. Rubber belts with 3D printed pulleys slipped too much, so the final design uses bought plastic gear wheels and worm gears. Each gear is fixed to a 3D printed wheel that turns in a ball bearing, and so-called crush ribs give a tight fit between the bearing and the hand. A magnet in each disc triggers an SS49E Hall sensor, which the clock uses to find the home position of the hands. The hour drive uses a second gear so that the clock does not get too deep.

## Software

The clock gets the time over WiFi from an SNTP server. A small web page allows manual control, and an OLED display shows the clock's IP address. Martinsen designed the parts in build123d, a Python CAD library.

The project page on the [Hal9k website](https://www.hal9k.dk/alphaclock/) has short videos of the homing sequence and of an hour change. The code and CAD files are on [GitHub](https://github.com/bullestock/alphaclock/), so anyone can build their own version, also with the numbers sorted for another language.

Source: [Hackaday](https://hackaday.com/2026/12/06/running-a-clock-alphabetically/), 6 December 2026
