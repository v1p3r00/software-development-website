---
title: "Voice Cube is an open source smart speaker for Home Assistant you can print"
description: "The 120 mm cube listens for its wake word on the device and can control infrared and 433 MHz gadgets. Case files, circuit board and firmware are public."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Faders of an audio mixing console"
coverCredit: "Photo: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-news, maker, smart-home, esp32]
date: 2026-12-29 07:02
image: /articles/cube-collective-voice-speaker/share.jpg
---

Florian Rossmark has published Voice Cube, a smart speaker for Home Assistant that you can 3D print and assemble yourself. Hackaday presented it on December 28, 2026. The cube measures 120 mm, runs on an ESP32-S3 chip and is meant to sit in every room of a home, using one shared design.

## What it does

You speak a wake word, and the cube recognises it on its own chip. After that it sends your voice to Home Assistant, the free smart home software, which runs on a computer in your home. The cube itself handles listening and playback, while the server works out what you want. You can also wake it with a tap on the top.

A hardware switch mutes the microphone, and a red light shows that it is off.

Several other devices are packed into the same case:

- **Sensors:** temperature, humidity and light, with optional radar that detects whether someone is in the room.
- **Remote control:** an infrared transmitter and receiver, plus a CC1101 radio for 433 MHz devices. The project page gives a TV, fans and Christmas tree lights as examples.
- **Lights:** a ring of 12 LEDs behind a translucent inner box, which dims when the room is dark.
- **Bluetooth proxy:** it can pass signals from nearby Bluetooth devices to Home Assistant.

## What building it involves

This is a project for people who are comfortable with a soldering iron. It uses a custom circuit board, and Hackaday notes that the speaker and microphone cavities need careful work. Neoprene gaskets have to be cut by hand, and the documentation includes templates.

The printed parts are designed to need no supports. The dark shell can be PLA or PETG, and the glowing parts are clear PETG. The author advises printing a small fit test first, before the many light inserts.

The firmware is based on ESPHome. There is one shared package and a small settings file for each room, so a second or third cube should take less setup than the first.

## Licences and files

The firmware is under the MIT licence, the hardware under CERN-OHL-S 2.0 and the manual under CC BY-SA 4.0. The repository holds printable files, OpenSCAD sources, KiCad files and data for ordering the circuit board. The project's name and logo are not covered by the licences.

## Limits

There are two versions of the board. Version A, with an INMP441 microphone, is built and in daily use. Version B, with a ReSpeaker Lite from Seeed Studio, has been designed and manufactured but not yet tested. The quick start guide tells you to order version A.

The pages we read give no total price for the parts and no measurements of how well the cube hears from a distance or in noise. How private it is also depends on your Home Assistant setup. If you connect the voice pipeline to a cloud service, your speech leaves the house.

## What it means for you

If you already run Home Assistant and own a 3D printer, this is a well documented winter project. Build one cube first and use it for a few weeks before you order parts for the other rooms.

If you only want voice control without soldering, a finished device for Home Assistant will get you there faster. Check local rules as well before you use the 433 MHz transmitter, and control only devices that belong to you.

Sources: [Hackaday](https://hackaday.com/2026/12/28/the-cube-collective-is-listening/), [Voice Cube on GitHub](https://github.com/rossmarkflo/voice-cube)
