---
title: "M5Stack CoreP4X is a 59-dollar dev kit with a touchscreen"
description: "The board is aimed at smart home and IoT projects."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Electronics workbench with a soldering station"
coverCredit: "Photo: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-news, maker, electronics]
date: 2026-12-07 08:45
---

M5Stack, a Chinese maker of modular development boards, has launched the CoreP4X, a compact dev kit with a 2.64-inch touchscreen for 59 dollars. The kit is aimed at smart home and IoT projects, for example as a small control panel on a wall, Notebookcheck reported on 7 December.

## What is inside

The CoreP4X is built around Espressif's ESP32-P4 chip, in the ESP32-P4NRW32X version. According to M5Stack's shop page, it has two 32-bit RISC-V cores running at 400 MHz plus a low-power core at 40 MHz. The board carries 16 MB of flash and 32 MB of PSRAM.

The square 2.64-inch LCD has a resolution of 480 x 480 pixels and is connected over MIPI-DSI. Its touch layer recognises up to five points at once. The display sits in a CNC-machined aluminium frame. The whole unit measures 54 x 54 x 23.5 mm and weighs 51.7 g.

## Connections

The ESP32-P4 has no built-in wireless radio, so Wi-Fi comes from an optional add-on module with an ESP32-C6, sold separately. Wired 10/100 Mbps Ethernet works out of the box. There are three USB ports, two USB-C and one USB-A, a microSD slot, a Grove-style port and M5Stack's M5-Bus for expansion boards. A two-lane MIPI-CSI connector allows a camera to be added, though none is included.

The kit is well equipped for a voice or control panel. It has an audio codec, a 1 W speaker and two microphones with echo cancellation. A 6-axis motion sensor, a real-time clock and an infrared transmitter and receiver, which can control TVs or air conditioners, are also built in.

## Power and software

The CoreP4X runs from USB, from a 3.7 V battery or from an expansion board on the M5-Bus. M5Stack provides documentation for Arduino, Espressif's ESP-IDF framework and its own UiFlow tools. Notebookcheck stresses that the board "is not a ready-to-use system on the software side," so users must install and configure the software themselves.

For makers who build their own Home Assistant panels or IoT gadgets, the CoreP4X packs a screen, sound, sensors and wired networking into one small case. It is available now from the M5Stack shop.

See the [M5Stack shop page](https://shop.m5stack.com/products/m5stack-corep4x-dev-kit-with-2-64-inch-display-esp32-p4).

Source: [Notebookcheck](https://www.notebookcheck.net/CoreP4X-Compact-59-Dev-Kit-with-Touchscreen-launches-for-Smart-Home-and-IoT-Projects.1470415.0.html), 7 December 2026
