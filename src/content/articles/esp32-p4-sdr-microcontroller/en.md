---
title: "Software-defined radio runs on an ESP32-P4 board"
description: "The project pairs a Waveshare touchscreen board with an RTL-SDR and an ESP32-C5 for the radio input."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Home electronics workbench with tools and parts"
coverCredit: "Photo: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-news, maker, electronics]
date: 2026-12-07 10:45
---

A maker known as thefatmoop has built a software-defined radio (SDR) receiver around an ESP32-P4 microcontroller board. The project, called rf-scope-p4-c5, turns a Waveshare touchscreen panel into a small radio scanner with a waterfall display and demodulators. Jenny List covered it for Hackaday on 6 December.

https://www.youtube.com/watch?v=DcC7IONO_wA

## How it is put together

An SDR does most of its radio work in software. A simple radio front end converts radio signals into digital samples, and a computer filters and decodes them. Normally that computer is a PC or a single-board computer such as a Raspberry Pi. Here it is the ESP32-P4, a microcontroller from Espressif with enough processing power to drive a touchscreen.

As Hackaday notes, "The P4 isn't an SDR front end, so it requires an external radio to work." The project uses a Nooelec RTL-SDR dongle as the radio input. An ESP32-C5, a second Espressif chip with Wi-Fi, runs SDR firmware and handles the link between the radio and the display board. Hackaday says it is not clear whether other RTL-SDR boards would also work.

## What it can do

The touchscreen shows a waterfall display, the scrolling chart of signal strength over frequency and time that SDR users rely on to spot transmissions. Analogue demodulators let users listen to analogue broadcasts, and built-in decoders handle a range of digital signals. The project also includes an interface for AI agents and a 3D-printable case.

The design builds on several existing open-source projects. The code is published on GitHub, so others can build their own version or adapt it to different boards.

## Why it is interesting

Cheap RTL-SDR dongles, originally made for TV reception, have made radio experiments affordable for years. Running the software side on a microcontroller instead of a PC makes the setup smaller, cheaper and more portable. A handheld scanner built from a touchscreen board and a dongle can be taken outdoors without a laptop.

It also shows how capable microcontrollers have become. The ESP32-P4 is part of a newer generation of chips that can handle real-time graphics and signal processing that once needed a full computer.

See the [rf-scope-p4-c5 code on GitHub](https://github.com/thefatmoop/rf-scope-p4-c5).

Source: [Hackaday](https://hackaday.com/2026/12/06/sdr-software-running-on-a-microcontroller/), 7 December 2026
