---
title: "Egg Boy Color squeezes original Game Boy Color chips into a case the size of a cartridge"
description: "The aluminum handheld uses the original processor and memory with a modern 1.54-inch display. Its maker plans to release the whole project as open source."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Home electronics workbench with tools and parts"
coverCredit: "Photo: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-news, maker, retro]
date: 2026-12-26 07:01
image: /articles/egg-boy-color-game-boy-clone/share.jpg
---

A maker has built a working Game Boy Color that is roughly the size of a Game Boy Advance cartridge. The Egg Boy Color runs on the processor and memory taken from an original Nintendo handheld, inside a purple aluminum case. Hackaday presented the project on December 25.

Its author is named Chris in the article and uses the name leggomyfroggo on the BitBuilt forum. The device was an entry in the forum's 2026 building contest, and the author's profile there carries a "2026 1st Place" badge.

## Old chips, new display

The main parts are original, so games do not run in an emulator. An RP2040 microcontroller, the chip known from the Raspberry Pi Pico, converts the video signal for the modern screen.

- **Display:** 1.54 inches, square, 320 x 320 pixels
- **Battery:** about 200 mAh, at least a couple of hours of play with the backlight on
- **Charging:** USB-C
- **Sound:** a small mono speaker, no headphone jack
- **Case:** milled aluminum, purple like the Grape version of the Game Boy Color

The picture is shown at twice the original size in each direction. One button on the side controls both brightness and volume through a menu on the screen.

## Games on an M.2 connector

A normal cartridge would be almost as big as the device itself. The maker therefore replaced the slot with an M.2 connector, the type used for SSDs in laptops. It takes the tiny cartridges designed for an earlier project, the Time Frog Color, which is a Game Boy Color worn on the wrist.

Tetris and Super Mario Land 2 were among the first games tested, and both start.

## What does not work perfectly

The author describes the weak points openly in the worklog. In some scrolling scenes the picture loses frames or looks blocky, for example on the map in Super Mario Land 2. The battery indicator has five levels, but the device does not show when charging is complete.

Two planned features did not make it in time, a magnetic charging dock and support for the cable that links two consoles. The original goal was a size that fits on a keychain. The size worked out, but there is nothing to attach it with yet.

## Four months of work

The worklog began in late May 2026. A circuit board mistake was found and fixed in September, and the case was milled and colored a few days before the contest entry was submitted on September 30.

A second version of the board is ready for assembly. The author says they "aim to have the entire project open sourced around the time that video drops," referring to a video about the build. No sale has been announced.

## What it means for you

You cannot buy the Egg Boy Color. Once the files are out, experienced makers will be able to build one, but it takes fine soldering, a custom board and access to a milling machine. It also needs the chips from a real Game Boy Color, so look for a console that is already broken instead of taking apart a good one.

The worklog is worth reading even if you never build it. It shows the mistakes and the changes of plan along with the finished device, which is useful for any electronics project.

Sources: [Hackaday](https://hackaday.com/2026/12/25/egg-boy-color-was-designed-to-crack-a-smile-no-matter-the-size/), [BitBuilt](https://bitbuilt.net/forums/posts/77426/)
