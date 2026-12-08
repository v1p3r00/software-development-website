---
title: "Maker builds a wristwatch that shows the time with spinning Nipkow drums and four LEDs"
description: "Sebastian Kraus shrank a 19th century television scanning principle to wrist size. The atompunk watch uses an ESP32 and a tiny drone motor."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Home electronics workbench with tools and parts"
coverCredit: "Photo: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-news, maker, wearables, diy]
date: 2026-12-08 07:00
---

A maker named Sebastian Kraus has built a wristwatch that displays the time using spinning Nipkow drums, a mechanical scanning technique that dates back to the earliest experiments with television. The project, documented on Hackaday.io and featured by Hackaday on 7 December, uses just four LEDs to draw all four digits of the time.

Kraus calls it the Atompunk Nipkow-Display Wristwatch. He admits that "nobody *needs* moving parts inside a digital watch", but argues that "an ordinary smartwatch with an OLED screen is missing soul".

## From 1884 to the wrist

The Nipkow disk dates from 1884. It is a spinning disk with a spiral of holes that scans an image line by line, and it was used in early mechanical television. Kraus wanted to find out whether the principle could be shrunk to wrist size, and according to his project page, "the answer is a clear YES".

Instead of a flat disk, the watch uses drums. Hackaday described the design as "a lot like a Nipkow disk, just wrapped around at 90°". According to the project page, there are two drums, one for the hours and one for the minutes, each sitting inside a transparent glass tube and separated by a polished stainless steel bridge.

## How the display works

Inside the drums, one LED per digit fires microsecond-timed pulses through moving holes in the drum wall. Each digit has five apertures arranged in a spiral, which scan a 5 by 7 pixel matrix column by column. Thanks to persistence of vision, the eye sees the digits floating on the surface of the cylinders. Each digit gets about 72 degrees of the drum's circumference, minus a few degrees to avoid ghost images.

Hackaday singled out the four-LED setup as "especially sweet".

The first version, Mark-I, runs on a cheap ESP32-S3 breakout board. The board handles battery charging and can drive the LEDs directly through resistors. A 10 mm drone motor, controlled by a low-cost micro drone speed controller, spins the drums through tiny 0.5 mm O-rings used as belts. The watch wakes up with a double tap on the side of the case, and the touch button is a strip of copper tape connected to a capacitive input on the ESP32.

## Keeping time without a crystal

The ESP32 board has no external 32.768 kHz clock crystal, and its internal oscillator drifted by minutes per hour during sleep. Kraus solved this in software: the chip wakes every four seconds, measures the internal oscillator against the main crystal, and compensates for the drift. He reports an error of a few seconds per day.

## Power and the next version

Spinning drums are expensive in energy terms. Standby lasts several days, but with the display active the Mark-I prototype "manages just under an hour", Kraus wrote. Hackaday's write-up gave a figure of a couple of hours of active time.

Kraus is already working on Mark-II. It will replace the drone motor and rubber belts with a custom 12 mm axial flux motor built into a printed circuit board, which drives the drums directly. The new version will also get a custom low-power mainboard, a temperature-compensated clock, and a nylon case made with industrial Multi Jet Fusion printing. The goal is a watch about 20 percent smaller with roughly half a day of display time.

The look borrows from 1970s wedge-shaped "driver's watches" and 1950s Atomic Age design, and the glass cylinders give the watch the appearance of a vacuum tube. Kraus credits Carl Bugeja's work on PCB motors as an influence on the Mark-II motor.

Source: [Hackaday](https://hackaday.com/2026/12/07/our-favorite-atompunk-nipkow-drum-wristwatch/), [Hackaday.io project page](https://hackaday.io/project/207451-atompunk-nipkow-display-wristwatch)
