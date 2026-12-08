---
title: "Pine64 launches a $50 RISC-V smart speaker for Home Assistant"
description: "PineVoice uses a Bouffalo Lab BL606P chip with Wi-Fi, Bluetooth 5.0 and Zigbee."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Laptop opened up for servicing"
coverCredit: "Photo: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-news, hardware, open-source, gadgets]
date: 2026-06-24 17:45
---

Pine64 has launched PineVoice, a $49.99 smart speaker built around a RISC-V chip and designed to work with self-hosted Home Assistant setups. OMG! Ubuntu reported on 24 June 2026 that the device, previously known as PineVox, is now on sale in the Pine64 store.

## Hardware

PineVoice runs on a Bouffalo Lab BL606P RISC-V system-on-chip with built-in Wi-Fi, Bluetooth 5.0 and Zigbee. It has 32 MiB of pSRAM, 16 MiB of flash storage and 128 KiB of ROM. Audio comes from a dual microphone array and a speaker, with support for local wake word detection.

Buttons on top handle mute, with an LED that shows when the microphones are off, plus start and stop and volume. The box includes a USB cable and a quick start guide, and the device has a 30-day warranty.

## Software

The factory firmware is built on YoC, an open-source platform from Alibaba, and runs the Wyoming Satellite protocol. That turns the speaker into a local microphone and speaker for a Home Assistant server on the same network. Voice commands go to the user's own system, not to a cloud service run by a big tech company. OMG! Ubuntu notes that Home Assistant can be installed as a Snap and run on Ubuntu Core.

There is a catch. According to OMG! Ubuntu, Wyoming is now deprecated by its own project, and the developer recommends Linux Voice Assistant, which uses the ESPHome protocol, instead. PineVoice users may therefore need new firmware to stay on the recommended path.

## Early days

OMG! Ubuntu describes PineVoice as an early-stage product and warns that buyers should expect quirks and performance issues. Future firmware updates are expected to fix problems over time. That fits Pine64's usual approach of shipping hardware early and relying on its community to help improve the software.

## Price and competition

At around $50, PineVoice costs about the same as mainstream speakers such as Amazon's fifth-generation Echo Dot. Google's Nest Mini, another budget rival, has been discontinued. The difference is that PineVoice is aimed at people who want to run their own voice assistant locally, without sending recordings to an outside company.

Specifications and setup notes are on the [PineVoice documentation page](https://pine64.org/documentation/PineVoice/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/pine64-pinevoice-riscv-smart-speaker-launch), 24 June 2026
