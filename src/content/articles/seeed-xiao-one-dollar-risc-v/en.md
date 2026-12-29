---
title: "Seeed Studio launches the XIAO CH32X035, a RISC-V board for one dollar"
description: "The thumb-sized board has USB-C, 18 pins and Arduino support, but no wireless. The first 1,000 units sold out before launch and pre-orders are open."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi board seen from above"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-news, maker, risc-v, microcontroller]
date: 2026-12-29 07:03
image: /articles/seeed-xiao-one-dollar-risc-v/share.jpg
---

Seeed Studio has introduced the XIAO CH32X035, a small microcontroller board that costs $1. The company presented it on its blog on December 23, 2026. The first 1,000 units were gone before the official launch, and the shop is now taking pre-orders, with a limit of 20 boards per order.

## What you get for a dollar

A microcontroller is a small computer that runs one program, for example to read a sensor or switch a light. This one is the CH32X035 from the Chinese chip maker WCH. It has a single 32-bit RISC-V core that runs at up to 48 MHz. RISC-V is an open instruction set, so chip makers can use it without paying for a processor licence such as Arm's.

The main details from Seeed Studio and Notebookcheck:

- **Size:** 21 x 17.8 mm
- **Memory:** 20 KB of RAM and 62 KB of flash storage
- **Pins:** 18, of which 10 can read analog signals
- **Connections:** UART, I2C, SPI and USB-C
- **On the board:** a green LED, an RGB LED, a reset button and a boot button

The USB port carries both power and data. The chip also supports USB directly, so the board can act as a USB device when connected to a computer.

## How to program it

It works with the Arduino IDE and with PlatformIO, both free. Seeed Studio has a getting started guide and mentions sample projects such as a blinking light, sensor reading and USB devices.

Memory is the main thing to watch. With the default bootloader, 46 KB of the 62 KB flash is left for your own program. That is enough for sensors, buttons and simple control tasks. Large graphics libraries or long texts will not fit.

## No Wi-Fi or Bluetooth

The board has no wireless connection. If a project has to send data to a phone or a home network, you need a separate radio module or a different board. For such tasks an ESP32-based board is usually the simpler choice.

Notebookcheck compares the new board broadly with the Arduino MKR Zero. The blog post itself does not give the operating voltage or power consumption, so check the documentation and the circuit diagram before you connect sensors or a battery.

## Availability

Notebookcheck listed the board as sold out on December 27 and could not confirm stock in European or US warehouses. Seeed Studio announces new deliveries in its XIAO newsletter.

The price is for the board alone. The post does not mention shipping, tax or customs. With a single one-dollar board, delivery to Europe can cost far more than the product, so it makes sense to order several or add it to a larger purchase.

Schools, makerspaces and FabLabs can apply for free boards. Seeed Studio encourages them to write from an official address of the institution.

## What it means for you

At this price you can leave a board inside a finished project and not take it apart for the next one. It suits classes and workshops, where every participant can take one home. For a first purchase as a beginner, though, a board with more memory, Wi-Fi and a larger community will be easier to learn on.

Sources: [Seeed Studio](https://www.seeedstudio.com/blog/2026/12/23/meet-the-seeed-studio-xiao-ch32x035-a-risc-v-development-board-for-just-1/), [Notebookcheck](https://www.notebookcheck.net/Microcontroller-for-just-1-Seeed-Studio-launches-tiny-RISC-V-board-with-USB-Type-C.1489485.0.html)
