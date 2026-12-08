---
title: "Arduino's Ventuno Q AI board runs Ubuntu"
description: "It offers 40 TOPS and 16GB of RAM, with price and date still unconfirmed."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, hardware, maker, ai]
date: 2026-03-11 01:45
---

Arduino has unveiled the VENTUNO Q, a single board computer for AI at the edge that comes with Ubuntu preinstalled. OMG! Ubuntu reported the board on 10 March 2026, the opening day of the Embedded World trade fair in Nuremberg, Germany, where Arduino showed it from 10 to 12 March. Price and availability have not been confirmed.

## The hardware

The VENTUNO Q is built around Qualcomm's Dragonwing IQ-8275 processor, which combines CPU, GPU and an NPU for AI tasks. Arduino became part of Qualcomm after the chipmaker agreed to acquire it in 2025.

Key specifications:

- up to 40 TOPS of AI performance, for running large language models, vision language models and computer vision on the device
- 16 GB of LPDDR5 RAM, double the amount in NVIDIA's comparable Jetson Orin Nano Super
- 64 GB of eMMC storage and an M.2 slot for an NVMe drive
- Wi-Fi 6, Bluetooth 5.3 and 2.5 Gb Ethernet
- a 40-pin GPIO header that works with Arduino UNO shields, Raspberry Pi HATs and Arduino's Modulino nodes

## Software

Ubuntu comes preinstalled. Arduino App Lab is the main environment for writing sketches and Python code and for adding prebuilt AI models, but it is optional. Standard Linux tools such as VS Code and Docker also run on the board.

Canonical's Cindy Goldberg, VP of Silicon Alliances, said the aim is that a successful prototype can scale into "a securely-designed industrial solution with 10 years of security maintenance." Ubuntu's long term support model is a key part of that offer for companies that deploy devices for many years.

Fabio Violante, VP and general manager at Arduino, said the combination of hardware and Ubuntu allows "AI-driven decisions to be translated into physical action instantly."

## Who it is for

The VENTUNO Q targets robotics, industrial automation and computer vision. Unlike many Arduino boards, it is aimed less at hobbyists and more at developers and companies building AI products that run locally instead of in the cloud. Running models on the device cuts latency, which matters for machines that have to react quickly, such as robots.

## In context

The board puts Arduino into direct competition with NVIDIA's Jetson boards, which dominate edge AI development, and with higher end Raspberry Pi setups.

Interested buyers can sign up for availability alerts on Arduino's website.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/arduino-ventuno-q-ubuntu-edge-ai-board), 11 March 2026
