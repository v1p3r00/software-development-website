---
title: "OpenWare is open firmware for Miniware soldering gear"
description: "It runs on the TS1C soldering iron and MHP50 hot plate and adds custom heating profiles and Web Bluetooth control."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering, maker]
date: 2026-12-07 00:15
---

OpenWare is a new open-source firmware for soldering tools from the Chinese maker Miniware. It was written from scratch by Vladislav Zaytsev and currently runs on the TS1C cordless soldering iron and the MHP50 mini hot plate, Hackaday reported on 6 December. The project site puts its aim plainly: "Rewriting the bad firmware of Miniware's excellent hardware."

## Good hardware, limiting software

Hackaday agrees that Miniware's devices are solid, but says their abilities are "arbitrarily limited by the software they ship with." OpenWare is released under the MIT licence and tries to remove those limits.

On the TS1C, the iron can charge its built-in supercapacitor from any 5 V charger and heat up from a 9 to 12 V USB PD cable. The station works with any USB-C power source, has seven home screens and can be controlled from a phone app in the browser over Bluetooth.

On the MHP50, which the project still marks as early, the hot plate runs reflow heating profiles written as G-code text files. Up to sixteen profiles can be stored on the plate's USB disk, and the plate logs its temperature to a text file every second. Both devices can be fully controlled over USB with SCPI commands, the same command language used by lab instruments.

## Try it in the browser first

Before flashing, users can try the real firmware in a web emulator. It runs the firmware compiled to WebAssembly inside a drawing of the device. The phone apps use Web Bluetooth and work in Chrome on Android and desktop. On iPhone the project recommends the Bluefy browser, because Safari lacks Web Bluetooth.

Both devices can be flashed over USB without pressing any buttons, and the stock firmware can be restored with Miniware's own updater. The TS1C port matches the stock firmware's features. The MHP50 port is "almost" there: for example, it limits USB PD to 20 V instead of the stock 28 V, and Miniware's own app cannot connect to it.

## More devices planned

A list of further Miniware devices, such as the TS1M, TS21 and several MDP power supplies, waits for ports, and users can vote for them on GitHub. Donations go towards buying new devices to write firmware for. Another open firmware, IronOS, also runs on some Miniware irons, but the two projects do not seem to overlap in supported hardware.

The project site is at [openware-project.github.io](https://openware-project.github.io/), and the code is on [GitHub](https://github.com/openware-project).

Source: [Hackaday](https://hackaday.com/2026/12/06/open-firmware-for-miniware-soldering-gear/), 6 December 2026
