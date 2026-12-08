---
title: "Ceiling light remote cloned without an SDR"
description: "Henrik used nRF24 and CC2500 radios with an ESP32 to copy a 2.4 GHz remote and bring the lamp into Home Assistant."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering]
date: 2026-11-24 17:15
---

A maker known as HenrikBiscuit has reverse engineered the 2.4 GHz remote of a ceiling light and connected the lamp to Home Assistant, using cheap radio modules instead of a software-defined radio (SDR). Tom Nardi covered the project for Hackaday on 24 November 2026.

## The goal

The light is a Lindby Velua ceiling lamp that comes with its own 2.4 GHz remote. The aim was to control it from Home Assistant, the open-source home automation platform, alongside other smart devices. Tools like Universal Radio Hacker with an SDR are the usual way to analyse unknown radio signals, but none was at hand.

## The hardware

The project uses three inexpensive parts. An nRF24L01+ radio module, put into a so-called promiscuous mode, listens for packets. A CC2500 module transmits them, and an ESP32 microcontroller ties everything together. All three are widely available hobby parts that cost a few euros each.

## Finding the problem

Capturing packets with the nRF24L01+ revealed the sync word B9 A1 99. With the CC2500 set to match, replaying the captured packets worked, but only now and then. The light accepted only about 30 percent of the commands, which first suggested a rolling code, a security feature that changes the code with every press. After analysing a few dozen packets, the conclusion was that there was "no intentional cryptographic security being used."

A fix to one of the CC2500's transmission settings helped only a little. The breakthrough came when it turned out the replayed packets had no preamble, the short pattern at the start of a transmission that the receiver uses to lock on to the signal. With the preamble added, every command was accepted. A bit more code then linked the light to Home Assistant.

## Why it matters

Hackaday notes that the documented method may be more useful than the specific result, since many cheap smart lights and gadgets use similar 2.4 GHz chips. The code is on GitHub. In the comments, one reader asked whether the newer ESP32-C5, which covers both 2.4 and 5 GHz, could do the same job with SDR-style firmware.

Also reported by [HenrikBiscuit on GitHub](https://github.com/HenrikBiscuit/lindby-velua-rf-bridge).

Source: [Hackaday](https://hackaday.com/2026/11/24/rf-remote-cloning-without-the-benefit-of-an-sdr/), 24 November 2026
