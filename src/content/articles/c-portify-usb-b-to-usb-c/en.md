---
title: "C-Portify is an open kit that swaps an old square USB-B port for USB-C"
description: "Pasi Lassila's small circuit board fits where a USB-B connector used to be. The files are free to use, but the job takes a soldering iron and some patience."
cover: "/images/library/lib-maker-arduino/cover.webp"
coverAlt: "Several shields stacked on an Arduino board"
coverCredit: "Photo: Kushagra Keshari / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Multiple_shields_stacked_on_an_Arduino_board.jpg"
tags: [it-news, maker, usb-c, open-hardware]
date: 2026-12-27 07:06
image: /articles/c-portify-usb-b-to-usb-c/share.jpg
---

Many older devices still use USB-B, the nearly square port found on printers, audio interfaces and development boards. C-Portify, an open project by Pasi Lassila from Finland, replaces that port with USB-C. The design files are on GitHub, where the project has collected about 400 stars, and the board was shared on the PCBWay community site in January 2026.

The kit is for USB-B connectors with pins that go through the circuit board. It takes the place of the original part, so nothing sticks out as it would with an adapter plug.

## What is in the kit

The design consists of two small circuit boards. The main board measures 15.3 x 16.3 mm and has the standard thickness of 1.6 mm. A 1.2 mm face plate covers the front, where the larger USB-B opening would otherwise leave a gap. The face plate is optional.

Only three parts are soldered to the main board:

- one USB-C connector
- two 5.1 kilohm resistors

The resistors have a clear job. In USB-C, they tell the charger or computer at the other end that a device is connected and wants power. Cheap gadgets that leave them out often fail to work with a cable that has USB-C on both ends.

## How the swap works

First you assemble the kit: connector and resistors, then the face plate, then the solder joints that hold the two boards together.

Next, the old USB-B connector has to come out, and its holes must be cleaned of solder. The instructions advise soldering just one side hole of the new board at first. You can then check the position and correct it before finishing the other joints. The board also has two arcs at the sides, which can stay or be cut off if space is tight.

Removing the old connector is usually the hardest step in this kind of repair, because its metal legs soak up a lot of heat. Too much force can tear copper off the circuit board.

## Where to get it

You can order the boards from PCBWay or send the production files to another manufacturer. Lassila also offers kits for self-assembly and finished units, but only within the EU and by email. The GitHub page gives no price.

The project uses a Creative Commons license (CC BY-SA 4.0 on GitHub). You may modify and even sell your own version if you credit the author and share it under the same terms.

## What it means for you

A new port does not make a device faster. It keeps the USB speed it had before, and the change is about using one type of cable for everything.

The documentation does not include electrical limits or a list of tested devices. Try it first on something inexpensive, check for short circuits with a multimeter before plugging it in, and remember that opening a device can void its warranty. If you do not solder, a USB-B to USB-C cable solves the same problem without opening anything.

Sources: [GitHub](https://github.com/1c3d1v3r/C-Portify), [PCBWay](https://www.pcbway.com/project/shareproject/C_Portify_USB_B_to_USB_C_conversion_kit_7428d869.html)
