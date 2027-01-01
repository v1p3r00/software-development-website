---
title: "Maker builds Tetris on an FPGA with no processor, no software and no frame buffer"
description: "Dilshan Jayakody's open project creates the game, the HDMI picture and the music directly in logic circuits on a small Sipeed development board."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, maker]
date: 2027-01-01 07:07
image: /articles/fpga-tetris-without-cpu/share.jpg
---

Maker Dilshan R Jayakody has built a version of Tetris that runs without a processor. The game logic, the picture and the sound are all created by digital circuits inside an FPGA chip. Hackaday presented the project on December 30, 2026, and the full source is on GitHub.

Hackaday sums it up as "no processor, no software, no program memory and no frame buffer."

## What an FPGA does

A normal computer game is a list of instructions that a processor reads one after another. An FPGA works differently. It is a chip full of small logic blocks, and the developer decides how they are connected. Once the design is loaded, the chip behaves like a circuit built for one task.

The design here is written in Verilog, a language for describing hardware. All parts work at the same time. One circuit checks whether a piece hits something, another counts points and a third sends the picture to the monitor.

Hackaday compares the idea to the original Pong, which was also made of fixed logic with no program code. The difference is that the FPGA can be given a new design later, while Pong's circuits were soldered in place.

## The picture is made on the fly

Graphics hardware usually keeps the whole image in memory, in what is called a frame buffer. At 640 by 480 pixels, that is more than 300,000 points. This design does without such a memory, so the circuit has to know the right color at the moment the monitor needs it.

The technical data from the project page:

- **Board:** Sipeed Tang Primer 20K with a Gowin GW2A chip
- **Picture:** HDMI, 640 by 480 pixels at 60 Hz
- **Sound:** music and effects generated in hardware, sent to a 3.5 mm jack
- **Controls:** buttons on the board or a connected joystick
- **License:** MIT, so others may use and change the code

## The rules are complete

The field is 10 blocks wide and 20 high. The level goes up after every ten cleared lines. At the start, a piece drops one row every 48 frames, which is 0.8 seconds. At level 15 it takes only three frames, or a twentieth of a second.

Points follow a familiar system. One cleared line is worth 40 points at the starting level, and four lines at once are worth 1,200. The value grows with the level.

Small lights on the board show that the game is running, that a line was cleared or that the game is over. Music and effects can be muted separately from the joystick.

The project states that it is independent and not affiliated with The Tetris Company, which manages the rights to the game.

## What it means for you

If you want to learn about FPGAs, a game like this is a good thing to study. It is small enough to understand, and mistakes are visible on the screen right away. The parts can also be reused, for example the HDMI output or the sound generator.

You need the same board or the patience to adapt the design to another one. The project was built with the Gowin EDA development tool, version 1.9.12 or newer. It uses no ready-made blocks from other suppliers, so every part can be read in the source.

The same approach has practical uses. Circuits without a processor react in a predictable time, which is why FPGAs are used in measuring devices, video equipment and industrial control.

Source: [Hackaday](https://hackaday.com/2026/12/30/fpga-tetris-does-it-all-without-a-cpu/), [fpga-tetris on GitHub](https://github.com/dilshan/fpga-tetris)
